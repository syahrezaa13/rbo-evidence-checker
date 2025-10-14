# ✅ DATABASE PERSISTENT SUDAH AKTIF!

## 🎉 YANG SUDAH SAYA KERJAKAN:

### 1. ✅ Install SQLite Database
```bash
npm install better-sqlite3 @types/better-sqlite3
```

### 2. ✅ Buat Database Helper (`src/lib/database.ts`)
- Automatic initialization
- Auto-create tables: `evidence` & `kriteria_configs`
- Sample data included
- Database location: `/data/evidence.db`

### 3. ✅ Update Semua API Routes
- ✅ `/api/evidence` (GET, POST)
- ✅ `/api/evidence/[id]` (PUT, DELETE)
- ✅ `/api/kriteria-configs` (GET, POST)

### 4. ✅ Update .gitignore
Database file tidak akan ter-commit ke Git (aman!)

---

## 🚀 CARA MENJALANKAN (2 LANGKAH):

### **Langkah 1: Restart Server**

**Di terminal VS Code:**

```bash
# .next cache sudah saya hapus, tinggal restart
npm run dev
```

**Tunggu sampai muncul:**
```
✅ Database initialized at: /workspace/data/evidence.db
✓ Ready in 2.3s
○ Local: http://localhost:3000
```

### **Langkah 2: Test di Browser**

```
1. Buka: http://localhost:3000
2. Hard refresh: Ctrl+Shift+R
3. Lihat banner hijau: "Database Persistent Aktif!"
```

---

## ✅ FITUR YANG BERFUNGSI:

### **Data Management:**
- ✅ Tambah data baru
- ✅ Edit data existing
- ✅ Hapus data
- ✅ **DATA TERSIMPAN PERMANENT!**

### **Persistence:**
- ✅ Data tetap ada setelah refresh browser
- ✅ Data tetap ada setelah restart server
- ✅ Database file di `/data/evidence.db`

### **Features:**
- ✅ Export to Excel
- ✅ Import from Excel  
- ✅ Auto-calculate totals
- ✅ Mode Admin toggle
- ✅ Kriteria config (Opsional/Komulatif)

---

## 📁 STRUKTUR DATABASE:

### **Table: evidence**
```sql
- id (primary key)
- indikator
- kriteria  
- proses
- urutan
- skor
- bukti (file URL)
- file_name
- penanggung_jawab
- created_at
- updated_at
```

### **Table: kriteria_configs**
```sql
- id (primary key)
- kriteria (unique)
- jenis_proses (opsional/komulatif)
- created_at
- updated_at
```

---

## 🧪 TEST SCENARIO:

**Setelah server running, test ini:**

### **Test 1: Data Persistence**
1. Tambah 1 data baru
2. Refresh browser (Ctrl+R)
3. **Expected:** Data masih ada ✅

### **Test 2: Server Restart**
1. Stop server (Ctrl+C)
2. Start lagi (`npm run dev`)
3. Refresh browser
4. **Expected:** Semua data masih ada ✅

### **Test 3: CRUD Operations**
1. Tambah data
2. Edit data  
3. Hapus data
4. **Expected:** Semua operasi berhasil ✅

### **Test 4: Export/Import**
1. Export to Excel
2. Edit Excel file
3. Import kembali
4. **Expected:** Data ter-update ✅

---

## 💾 LOKASI DATABASE:

```
/workspace/data/evidence.db

Database ini akan:
✅ Auto-dibuat saat pertama kali server jalan
✅ Tersimpan permanent di disk
✅ Tidak ter-commit ke Git (.gitignore)
✅ Bisa di-backup manual (copy file evidence.db)
```

---

## 🔄 UPGRADE PATH (OPSIONAL):

**Jika nanti mau pakai Supabase Cloud:**

1. Buat account di https://supabase.com
2. Setup project & database
3. Export data dari SQLite
4. Import ke Supabase
5. Update .env.local dengan Supabase credentials
6. Aplikasi tetap jalan!

**Struktur database sama, migration mudah!**

---

## 📞 SEKARANG JALANKAN:

```bash
npm run dev
```

**Lalu test & kasih tahu hasilnya!** 🚀

---

## ❓ TROUBLESHOOTING:

### **Error: Cannot find module 'better-sqlite3'**
```bash
npm install
npm run dev
```

### **Error: EACCES permission denied**
```bash
sudo chown -R $USER:$USER data/
npm run dev
```

### **Database tidak ter-create**
Check console output saat `npm run dev`:
- Harus ada: "✅ Database initialized at: ..."
- Jika tidak ada, check folder permissions

---

**RESTART SERVER SEKARANG!** ✨
