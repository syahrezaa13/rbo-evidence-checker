import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

// Database path
const dbDir = path.join(process.cwd(), 'data');
const dbPath = path.join(dbDir, 'evidence.db');

// Ensure data directory exists
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

// Initialize database
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Initialize tables
function initDatabase() {
  // Create evidence table
  db.exec(`
    CREATE TABLE IF NOT EXISTS evidence (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      indikator TEXT NOT NULL,
      kriteria TEXT NOT NULL,
      proses TEXT NOT NULL,
      urutan INTEGER NOT NULL,
      skor INTEGER NOT NULL DEFAULT 0,
      bukti TEXT,
      file_name TEXT,
      penanggung_jawab TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create kriteria_configs table
  db.exec(`
    CREATE TABLE IF NOT EXISTS kriteria_configs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      kriteria TEXT NOT NULL UNIQUE,
      jenis_proses TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Insert default configs if empty
  const configCount = db.prepare('SELECT COUNT(*) as count FROM kriteria_configs').get() as { count: number };
  if (configCount.count === 0) {
    const insertConfig = db.prepare(`
      INSERT INTO kriteria_configs (kriteria, jenis_proses) VALUES (?, ?)
    `);
    
    insertConfig.run('Kriteria A', 'opsional');
    insertConfig.run('Kriteria B', 'komulatif');
  }

  // Insert sample data if empty
  const evidenceCount = db.prepare('SELECT COUNT(*) as count FROM evidence').get() as { count: number };
  if (evidenceCount.count === 0) {
    const insertEvidence = db.prepare(`
      INSERT INTO evidence (indikator, kriteria, proses, urutan, skor, penanggung_jawab)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    
    insertEvidence.run('Indikator 1', 'Kriteria A', 'Proses 1', 1, 10, 'PIC 1');
    insertEvidence.run('Indikator 1', 'Kriteria A', 'Proses 2', 2, 20, 'PIC 2');
    insertEvidence.run('Indikator 1', 'Kriteria B', 'Proses 1', 1, 15, 'PIC 3');
  }

  console.log('✅ Database initialized at:', dbPath);
}

// Initialize on import
initDatabase();

// Evidence operations
export const evidenceDb = {
  getAll() {
    return db.prepare('SELECT * FROM evidence ORDER BY id ASC').all();
  },

  getById(id: number) {
    return db.prepare('SELECT * FROM evidence WHERE id = ?').get(id);
  },

  create(data: {
    indikator: string;
    kriteria: string;
    proses: string;
    urutan: number;
    skor: number;
    bukti?: string | null;
    file_name?: string | null;
    penanggung_jawab?: string | null;
  }) {
    const stmt = db.prepare(`
      INSERT INTO evidence (indikator, kriteria, proses, urutan, skor, bukti, file_name, penanggung_jawab)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    
    const result = stmt.run(
      data.indikator,
      data.kriteria,
      data.proses,
      data.urutan,
      data.skor,
      data.bukti || null,
      data.file_name || null,
      data.penanggung_jawab || null
    );
    
    return db.prepare('SELECT * FROM evidence WHERE id = ?').get(result.lastInsertRowid);
  },

  update(id: number, data: Partial<{
    indikator: string;
    kriteria: string;
    proses: string;
    urutan: number;
    skor: number;
    bukti: string | null;
    file_name: string | null;
    penanggung_jawab: string | null;
  }>) {
    const updates: string[] = [];
    const values: any[] = [];

    Object.entries(data).forEach(([key, value]) => {
      updates.push(`${key} = ?`);
      values.push(value);
    });

    if (updates.length === 0) {
      return this.getById(id);
    }

    updates.push('updated_at = CURRENT_TIMESTAMP');
    values.push(id);

    const stmt = db.prepare(`
      UPDATE evidence SET ${updates.join(', ')} WHERE id = ?
    `);
    
    stmt.run(...values);
    return this.getById(id);
  },

  delete(id: number) {
    const stmt = db.prepare('DELETE FROM evidence WHERE id = ?');
    return stmt.run(id);
  }
};

// Kriteria config operations
export const kriteriaConfigDb = {
  getAll() {
    return db.prepare('SELECT * FROM kriteria_configs ORDER BY id ASC').all();
  },

  upsert(kriteria: string, jenis_proses: string) {
    const existing = db.prepare('SELECT * FROM kriteria_configs WHERE kriteria = ?').get(kriteria);
    
    if (existing) {
      const stmt = db.prepare(`
        UPDATE kriteria_configs 
        SET jenis_proses = ?, updated_at = CURRENT_TIMESTAMP 
        WHERE kriteria = ?
      `);
      stmt.run(jenis_proses, kriteria);
    } else {
      const stmt = db.prepare(`
        INSERT INTO kriteria_configs (kriteria, jenis_proses) VALUES (?, ?)
      `);
      stmt.run(kriteria, jenis_proses);
    }
    
    return db.prepare('SELECT * FROM kriteria_configs WHERE kriteria = ?').get(kriteria);
  }
};

export default db;
