# Setup Database dengan Supabase

Panduan lengkap untuk setup database multi-user menggunakan Supabase.

## 📋 Langkah 1: Buat Akun Supabase (GRATIS)

1. Buka [https://supabase.com](https://supabase.com)
2. Klik **"Start your project"**
3. Sign up dengan GitHub atau email
4. Klik **"New Project"**
   - Organization: Buat baru atau pilih existing
   - Name: `rbo-evidence-checker`
   - Database Password: **SIMPAN PASSWORD INI!**
   - Region: Pilih yang terdekat (Singapore untuk Indonesia)
   - Pricing Plan: **Free** (sudah cukup untuk ratusan user)
5. Tunggu 2-3 menit sampai project ready

## 🗄️ Langkah 2: Buat Database Tables

### 2.1 Buka SQL Editor
1. Di dashboard Supabase, klik **"SQL Editor"** di sidebar kiri
2. Klik **"New query"**

### 2.2 Jalankan SQL Script Ini

Copy-paste SQL di bawah ini ke SQL Editor, lalu klik **"Run"**:

\`\`\`sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Table: evidence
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

-- Table: kriteria_configs
CREATE TABLE IF NOT EXISTS public.kriteria_configs (
    id BIGSERIAL PRIMARY KEY,
    kriteria TEXT NOT NULL UNIQUE,
    jenis_proses TEXT NOT NULL CHECK (jenis_proses IN ('opsional', 'komulatif')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_evidence_kriteria ON public.evidence(kriteria);
CREATE INDEX IF NOT EXISTS idx_evidence_indikator ON public.evidence(indikator);
CREATE INDEX IF NOT EXISTS idx_kriteria_configs_kriteria ON public.kriteria_configs(kriteria);

-- Insert default data
INSERT INTO public.evidence (indikator, kriteria, proses, urutan, skor, penanggung_jawab)
VALUES 
    ('Indikator 1', 'Kriteria A', 'Proses 1', 1, 0, 'PIC 1'),
    ('Indikator 1', 'Kriteria A', 'Proses 2', 2, 0, 'PIC 2'),
    ('Indikator 1', 'Kriteria B', 'Proses 1', 1, 0, 'PIC 3');

INSERT INTO public.kriteria_configs (kriteria, jenis_proses)
VALUES 
    ('Kriteria A', 'opsional'),
    ('Kriteria B', 'komulatif');

-- Enable Row Level Security (RLS)
ALTER TABLE public.evidence ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.kriteria_configs ENABLE ROW LEVEL SECURITY;

-- Create policies (Allow all for now, you can add authentication later)
CREATE POLICY "Enable read access for all users" ON public.evidence
    FOR SELECT USING (true);

CREATE POLICY "Enable insert access for all users" ON public.evidence
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable update access for all users" ON public.evidence
    FOR UPDATE USING (true);

CREATE POLICY "Enable delete access for all users" ON public.evidence
    FOR DELETE USING (true);

CREATE POLICY "Enable read access for all users" ON public.kriteria_configs
    FOR SELECT USING (true);

CREATE POLICY "Enable insert access for all users" ON public.kriteria_configs
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable update access for all users" ON public.kriteria_configs
    FOR UPDATE USING (true);
\`\`\`

✅ **Jika berhasil, Anda akan lihat pesan "Success. No rows returned"**

### 2.3 Verifikasi Tables
1. Klik **"Table Editor"** di sidebar
2. Pastikan ada 2 tables:
   - `evidence` (dengan 3 rows data)
   - `kriteria_configs` (dengan 2 rows data)

## 📁 Langkah 3: Setup File Storage

1. Klik **"Storage"** di sidebar kiri
2. Klik **"Create a new bucket"**
   - Name: `evidence-files`
   - Public bucket: **✅ CENTANG** (agar file bisa diakses)
   - File size limit: `10 MB`
3. Klik **"Create bucket"**

### 3.1 Set Storage Policies
1. Klik bucket `evidence-files` yang baru dibuat
2. Klik **"Policies"** tab
3. Klik **"New Policy"**
4. Pilih template **"Allow public access"**
5. Atau buat custom policy dengan SQL ini:

\`\`\`sql
-- Allow public access to read files
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
USING ( bucket_id = 'evidence-files' );

-- Allow authenticated users to upload files
CREATE POLICY "Allow upload for all"
ON storage.objects FOR INSERT
WITH CHECK ( bucket_id = 'evidence-files' );
\`\`\`

## 🔑 Langkah 4: Get API Keys

1. Klik **"Settings"** (icon gear) di sidebar
2. Klik **"API"** di menu settings
3. Copy 2 values ini:

   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon public key**: `eyJhbGc...` (string panjang)

## ⚙️ Langkah 5: Setup Environment Variables

1. Di folder project Anda, buat file **`.env.local`**:

\`\`\`bash
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...isi-dengan-anon-key-anda
\`\`\`

2. **PENTING**: Jangan commit file `.env.local` ke git!
   - Sudah ada di `.gitignore` ✅

## 🚀 Langkah 6: Test Koneksi

1. Restart development server:
\`\`\`bash
npm run dev
\`\`\`

2. Buka [http://localhost:3000](http://localhost:3000)

3. Test fitur:
   - ✅ Data muncul dari database
   - ✅ Tambah data baru
   - ✅ Edit data
   - ✅ Hapus data
   - ✅ Upload file

## 📊 Langkah 7: Monitor & Manage Data

### Lihat Data Real-time
1. Buka Supabase Dashboard
2. Klik **"Table Editor"**
3. Pilih table `evidence` atau `kriteria_configs`
4. Anda bisa edit data langsung di sini!

### Lihat Uploaded Files
1. Klik **"Storage"**
2. Klik bucket `evidence-files`
3. Semua file yang diupload muncul di sini

### Monitoring
1. Klik **"Reports"** untuk lihat usage
2. Free tier limits:
   - Database: 500 MB
   - Storage: 1 GB
   - Bandwidth: 2 GB/month
   - API requests: Unlimited

## 🔒 BONUS: Tambah Authentication (Opsional)

Jika ingin tambah login/register:

\`\`\`sql
-- Update RLS policies untuk require authentication
DROP POLICY IF EXISTS "Enable insert access for all users" ON public.evidence;
DROP POLICY IF EXISTS "Enable update access for all users" ON public.evidence;
DROP POLICY IF EXISTS "Enable delete access for all users" ON public.evidence;

-- Only authenticated users can modify
CREATE POLICY "Authenticated users can insert" ON public.evidence
    FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Authenticated users can update" ON public.evidence
    FOR UPDATE TO authenticated USING (true);

CREATE POLICY "Authenticated users can delete" ON public.evidence
    FOR DELETE TO authenticated USING (true);
\`\`\`

Lalu tambahkan Supabase Auth di frontend (dokumentasi terpisah).

## 🐛 Troubleshooting

### Error: "Failed to fetch evidence"
- ✅ Cek `.env.local` ada dan correct
- ✅ Restart dev server setelah edit `.env.local`
- ✅ Cek Supabase URL tidak ada trailing slash

### Error: "Row Level Security"
- ✅ Pastikan RLS policies sudah dibuat
- ✅ Jalankan ulang SQL policies di atas

### File upload gagal
- ✅ Pastikan bucket `evidence-files` adalah **public**
- ✅ Cek storage policies sudah benar

### Data tidak muncul
- ✅ Buka Table Editor di Supabase
- ✅ Cek apakah ada data di table `evidence`
- ✅ Cek browser console untuk error

## 📞 Support

Jika stuck, cek:
- [Supabase Docs](https://supabase.com/docs)
- [Supabase Discord](https://discord.supabase.com)

---

**Selamat! Database multi-user Anda sudah ready!** 🎉
