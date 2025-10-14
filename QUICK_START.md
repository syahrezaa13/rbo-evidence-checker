# 🚀 Quick Start - Multi-User Setup

Panduan kilat untuk setup aplikasi multi-user dalam **15 menit**.

---

## ⚡ 3 Langkah Setup

### 1️⃣ **Setup Database Supabase** (5 menit)

\`\`\`bash
# 1. Buka https://supabase.com → Sign up → Create New Project
# 2. Di SQL Editor, paste & run SQL ini:
\`\`\`

<details>
<summary>📝 Click untuk lihat SQL (Copy semua)</summary>

\`\`\`sql
CREATE TABLE IF NOT EXISTS public.evidence (
    id BIGSERIAL PRIMARY KEY,
    indikator TEXT NOT NULL,
    kriteria TEXT NOT NULL,
    proses TEXT NOT NULL,
    urutan INTEGER NOT NULL DEFAULT 1,
    skor DECIMAL(10, 2) NOT NULL DEFAULT 0,
    bukti TEXT,
    file_name TEXT,
    penanggung_jawab TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.kriteria_configs (
    id BIGSERIAL PRIMARY KEY,
    kriteria TEXT NOT NULL UNIQUE,
    jenis_proses TEXT NOT NULL CHECK (jenis_proses IN ('opsional', 'komulatif')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_evidence_kriteria ON public.evidence(kriteria);
CREATE INDEX IF NOT EXISTS idx_evidence_indikator ON public.evidence(indikator);

INSERT INTO public.evidence (indikator, kriteria, proses, urutan, skor, penanggung_jawab)
VALUES 
    ('Indikator 1', 'Kriteria A', 'Proses 1', 1, 10, 'PIC 1'),
    ('Indikator 1', 'Kriteria A', 'Proses 2', 2, 20, 'PIC 2'),
    ('Indikator 1', 'Kriteria B', 'Proses 1', 1, 15, 'PIC 3');

INSERT INTO public.kriteria_configs (kriteria, jenis_proses)
VALUES 
    ('Kriteria A', 'opsional'),
    ('Kriteria B', 'komulatif');

ALTER TABLE public.evidence ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.kriteria_configs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Enable all for public" ON public.evidence FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Enable all for public" ON public.kriteria_configs FOR ALL USING (true) WITH CHECK (true);
\`\`\`

</details>

\`\`\`bash
# 3. Create Storage Bucket:
#    - Storage → Create bucket → Name: "evidence-files" → Public ✅
# 4. Copy API Keys:
#    - Settings → API → Copy "Project URL" & "anon public key"
\`\`\`

---

### 2️⃣ **Setup Project** (5 menit)

\`\`\`bash
# Clone atau gunakan project yang sudah ada
cd rbo-evidence-checker

# Install dependencies (jika belum)
npm install

# Buat file .env.local
cat > .env.local << 'EOF'
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...your-key-here
EOF

# Ganti xxxxx dengan nilai dari Supabase!
\`\`\`

**Manual (jika copy-paste tidak work):**
1. Buat file `.env.local` di root folder
2. Isi dengan:
   \`\`\`
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
   \`\`\`
3. Ganti dengan nilai dari Supabase → Settings → API

---

### 3️⃣ **Run & Test** (5 menit)

\`\`\`bash
# Jalankan development server
npm run dev

# Buka http://localhost:3000
\`\`\`

**Test Multi-User:**
1. Buka 2 browser (Chrome + Firefox)
2. Buka `http://localhost:3000` di kedua browser
3. Di Chrome: Switch ke mode Admin, tambah data
4. Di Firefox: Klik "🔄 Refresh" → Data muncul! ✅

---

## ✅ Checklist

Pastikan semua ini berhasil:

- [ ] Aplikasi buka tanpa error
- [ ] Ada data default (3 rows)
- [ ] Bisa tambah data baru (mode Admin)
- [ ] Bisa edit data
- [ ] Bisa delete data
- [ ] Bisa upload file (akan tersimpan di Supabase Storage)
- [ ] Data sama di 2 browser (test multi-user)

---

## 🌐 Deploy ke Internet (Bonus - 5 menit)

\`\`\`bash
# 1. Push ke GitHub
git add .
git commit -m "feat: multi-user ready"
git push

# 2. Deploy ke Vercel
# - Buka vercel.com → Import project from GitHub
# - Add environment variables (sama seperti .env.local)
# - Deploy!

# ✅ Aplikasi online dalam 3 menit!
\`\`\`

Lihat `DEPLOYMENT.md` untuk detail lengkap.

---

## 🐛 Troubleshooting Quick Fixes

### Error: "Failed to fetch evidence"
\`\`\`bash
# Fix: Cek .env.local
cat .env.local
# Pastikan URL & KEY benar, restart server:
npm run dev
\`\`\`

### Error: "Row Level Security"
\`\`\`sql
-- Run di Supabase SQL Editor:
CREATE POLICY "Enable all for public" ON public.evidence 
  FOR ALL USING (true) WITH CHECK (true);
\`\`\`

### Data tidak muncul
\`\`\`bash
# Cek Supabase Table Editor:
# 1. Buka Supabase Dashboard
# 2. Table Editor → evidence → Harus ada 3 rows
# 3. Jika kosong, run SQL INSERT lagi
\`\`\`

---

## 📚 Next Steps

Setelah basic setup jalan:

1. **Customize data**: Edit default data di Supabase Table Editor
2. **Add authentication**: Ikuti tutorial Supabase Auth
3. **Deploy**: Push ke Vercel untuk akses online
4. **Share**: Bagikan URL ke team Anda!

---

## 📞 Butuh Bantuan?

- 📖 **Database Detail**: Baca `DATABASE_SETUP.md`
- 🚀 **Deployment**: Baca `DEPLOYMENT.md`  
- 🔒 **Security**: Baca `SECURITY.md`
- 📘 **Full Docs**: Baca `README.md`

---

**Total waktu: ~15 menit**
**Status: Production-ready!** ✅

Selamat! Aplikasi multi-user Anda sudah jalan! 🎉
