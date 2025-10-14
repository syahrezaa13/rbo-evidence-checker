# 📅 HARI 1: Setup Lengkap dari NOL

**Target:** Aplikasi jalan di laptop Anda dalam 60-90 menit

**Yang Anda butuhkan:**
- Laptop dengan Windows/Mac/Linux
- Koneksi internet
- Akun Microsoft 365 (sudah punya!)

---

## 📦 **BAGIAN A: Install Software** (20-30 menit)

### **Software 1: Node.js** ⭐ (WAJIB)

**Apa itu Node.js?**
- Runtime untuk menjalankan aplikasi JavaScript
- Diperlukan untuk menjalankan Next.js

**Cara Install:**

#### **Untuk Windows:**

1. **Download Node.js:**
   ```
   🌐 Buka browser: https://nodejs.org
   ```

2. **Pilih versi:**
   ```
   ┌─────────────────────────────────────────┐
   │  20.xx.x LTS          21.xx.x Current   │
   │  Recommended          Latest             │
   │  [Download ▼]         [Download ▼]      │
   └─────────────────────────────────────────┘
   
   👉 KLIK: Download versi LTS (yang kiri)
   ```

3. **Install:**
   ```
   File download: node-v20.xx.x-x64.msi
   
   1. Double-click file
   2. Next → Next → Next
   3. Accept license
   4. Next → Install
   5. Tunggu... (2-3 menit)
   6. Finish
   ```

4. **Verify Install:**
   ```
   1. Tekan Windows + R
   2. Ketik: cmd
   3. Enter
   4. Di Command Prompt, ketik:
      
      node -v
      
   5. Harus muncul: v20.xx.x ✅
   ```

#### **Untuk Mac:**

1. **Download:** https://nodejs.org (LTS version)
2. **Install:** Double-click `.pkg` file → Next → Install
3. **Verify:** Buka Terminal → ketik `node -v`

#### **Untuk Linux (Ubuntu/Debian):**

```bash
# Di terminal
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verify
node -v
```

**✅ Check:** `node -v` harus muncul versi!

---

### **Software 2: Visual Studio Code** ⭐ (WAJIB)

**Apa itu VS Code?**
- Code editor untuk edit file
- Gratis dan powerful

**Cara Install:**

1. **Download:**
   ```
   🌐 https://code.visualstudio.com
   
   Klik: Download for Windows/Mac/Linux
   ```

2. **Install:**
   ```
   Windows: VSCodeUserSetup-x64-x.xx.x.exe
   - Next → Accept → Next → Install
   
   Mac: VSCode-darwin-universal.zip
   - Drag ke Applications folder
   
   Linux: .deb atau .rpm
   - sudo dpkg -i code_xxx.deb
   ```

3. **Buka VS Code:**
   ```
   Windows: Start Menu → Visual Studio Code
   Mac: Applications → Visual Studio Code
   Linux: Activities → Visual Studio Code
   ```

**✅ Check:** VS Code terbuka!

---

### **Software 3: Git** (Optional tapi recommended)

**Cara Install:**

**Windows:**
```
1. Download: https://git-scm.com/download/win
2. Install: Next → Next → Next
3. Pilih "Use Git from Windows Command Prompt"
4. Finish
```

**Mac:**
```
# Buka Terminal, ketik:
git --version

# Jika belum ada, akan otomatis prompt install
```

**Linux:**
```bash
sudo apt-get install git
```

**✅ Check:** `git --version` muncul versi

---

## 📁 **BAGIAN B: Setup Project** (10 menit)

### **Step 1: Buka Project di VS Code**

**Cara paling mudah:**

1. **Buka VS Code**

2. **File → Open Folder**
   ```
   Navigate ke folder project Anda:
   
   Contoh:
   C:\Users\YourName\Documents\rbo-evidence-checker
   
   atau
   
   /Users/YourName/Documents/rbo-evidence-checker
   ```

3. **Klik "Select Folder"**

4. **✅ Check:** Di VS Code sidebar kiri, Anda lihat:
   ```
   EXPLORER
   ├── src/
   ├── public/
   ├── package.json
   ├── README.md
   └── ...
   ```

---

### **Step 2: Buka Terminal di VS Code**

**Cara 1 (Menu):**
```
Menu: Terminal → New Terminal
```

**Cara 2 (Keyboard):**
```
Windows/Linux: Ctrl + `
Mac: Cmd + `
```

**✅ Check:** Terminal panel muncul di bawah!

Terminal akan show path Anda:
```
PS C:\Users\YourName\Documents\rbo-evidence-checker>
```

---

### **Step 3: Install Dependencies**

**Di terminal VS Code, ketik:**

```bash
npm install
```

**Tekan Enter!**

**Yang terjadi:**
```
Downloading packages...
⠋ Installing dependencies...

(tunggu 1-3 menit...)

added 398 packages in 2m
```

**✅ Check:** 
- Tidak ada error merah
- Folder `node_modules` muncul di sidebar

---

## 🗄️ **BAGIAN C: Setup Supabase** (20 menit)

### **Step 1: Buat Account Supabase**

1. **Buka browser:** https://supabase.com

2. **Klik "Start your project"**

3. **Sign up dengan GitHub:**
   ```
   Klik: Continue with GitHub
   
   (Jika belum punya GitHub, klik "Sign up" biasa)
   ```

4. **Authorize Supabase**
   ```
   GitHub akan minta permission → Klik "Authorize"
   ```

5. **✅ Anda masuk ke Supabase Dashboard!**

---

### **Step 2: Create New Project**

**Di Supabase Dashboard:**

1. **Klik "New Project"** (atau "+ New project")

2. **Isi form:**
   ```
   ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
   ┃ Organization: [Your Organization]  ┃ (pilih yang ada)
   ┃                                    ┃
   ┃ Project name:                      ┃
   ┃ ┌────────────────────────────────┐ ┃
   ┃ │ rbo-evidence                   │ ┃
   ┃ └────────────────────────────────┘ ┃
   ┃                                    ┃
   ┃ Database Password:                 ┃
   ┃ ┌────────────────────────────────┐ ┃
   ┃ │ MySecurePassword123!           │ ┃ ← SIMPAN INI!
   ┃ └────────────────────────────────┘ ┃
   ┃                                    ┃
   ┃ Region:                            ┃
   ┃ ┌────────────────────────────────┐ ┃
   ┃ │ Southeast Asia (Singapore)     │ ┃ ← PILIH INI
   ┃ └────────────────────────────────┘ ┃
   ┃                                    ┃
   ┃ Pricing Plan: Free ✅              ┃
   ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
   ```

3. **Klik "Create new project"**

4. **Tunggu 2-3 menit...** (ada loading bar)

5. **✅ Project ready!** Dashboard muncul.

---

### **Step 3: Buat Database Tables**

**Di Supabase Dashboard:**

1. **Klik "SQL Editor"** (sidebar kiri, icon database)

2. **Klik "+ New query"** (tombol atas)

3. **Copy SQL ini** (SEMUA):

```sql
-- Create tables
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

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_evidence_kriteria ON public.evidence(kriteria);
CREATE INDEX IF NOT EXISTS idx_evidence_indikator ON public.evidence(indikator);

-- Insert sample data
INSERT INTO public.evidence (indikator, kriteria, proses, urutan, skor, penanggung_jawab)
VALUES 
    ('Indikator 1', 'Kriteria A', 'Proses 1', 1, 10, 'PIC 1'),
    ('Indikator 1', 'Kriteria A', 'Proses 2', 2, 20, 'PIC 2'),
    ('Indikator 1', 'Kriteria B', 'Proses 1', 1, 15, 'PIC 3');

INSERT INTO public.kriteria_configs (kriteria, jenis_proses)
VALUES 
    ('Kriteria A', 'opsional'),
    ('Kriteria B', 'komulatif');

-- Enable Row Level Security
ALTER TABLE public.evidence ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.kriteria_configs ENABLE ROW LEVEL SECURITY;

-- Create policies (allow all for now)
CREATE POLICY "Enable all for public" ON public.evidence 
    FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Enable all for public" ON public.kriteria_configs 
    FOR ALL USING (true) WITH CHECK (true);
```

4. **Paste di SQL Editor** (Ctrl+V)

5. **Klik "Run"** (atau tekan Ctrl+Enter)

6. **✅ Success!** Lihat message: "Success. No rows returned"

---

### **Step 4: Verify Tables**

**Di Supabase Dashboard:**

1. **Klik "Table Editor"** (sidebar kiri)

2. **✅ Anda akan lihat 2 tables:**
   ```
   📋 evidence (3 rows)
   📋 kriteria_configs (2 rows)
   ```

3. **Klik table "evidence"**

4. **✅ Lihat 3 data sample!**

---

### **Step 5: Get API Keys**

**Di Supabase Dashboard:**

1. **Klik "Settings"** (icon gear, paling bawah sidebar)

2. **Klik "API"**

3. **Scroll ke "Project API keys"**

4. **Copy 2 values ini:**

   **A. Project URL:**
   ```
   https://xxxxxxxxxxxxx.supabase.co
   ```
   👉 **COPY & Simpan di Notepad!**

   **B. anon public key:**
   ```
   eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmF...
   (string sangat panjang)
   ```
   👉 **COPY & Simpan di Notepad!**

**💾 Jangan close Notepad dulu!**

---

## ⚙️ **BAGIAN D: Konfigurasi Project** (10 menit)

### **Step 1: Buat File .env.local**

**Di VS Code:**

1. **Klik "Explorer"** (icon folder di sidebar kiri)

2. **Klik kanan di area kosong → New File**

3. **Nama file:** `.env.local` (jangan lupa titik di depan!)

4. **Tekan Enter**

5. **File `.env.local` terbuka** (kosong)

---

### **Step 2: Isi File .env.local**

**Copy-paste ini ke file `.env.local`:**

```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=PASTE_PROJECT_URL_ANDA_DI_SINI
NEXT_PUBLIC_SUPABASE_ANON_KEY=PASTE_ANON_KEY_ANDA_DI_SINI

# OneDrive - Kosongkan dulu (akan diisi besok)
NEXT_PUBLIC_MICROSOFT_CLIENT_ID=
MICROSOFT_CLIENT_SECRET=
NEXT_PUBLIC_MICROSOFT_TENANT_ID=
NEXT_PUBLIC_MICROSOFT_REDIRECT_URI=http://localhost:3000
ONEDRIVE_FOLDER_PATH=/RBO-Evidence
```

**Sekarang EDIT baris 2 & 3:**

**Sebelum:**
```bash
NEXT_PUBLIC_SUPABASE_URL=PASTE_PROJECT_URL_ANDA_DI_SINI
```

**Sesudah (contoh):**
```bash
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijk.supabase.co
```

**Lakukan untuk anon key juga!**

**Hasil akhir contoh:**
```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijk.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3M...

# OneDrive - Kosongkan dulu
NEXT_PUBLIC_MICROSOFT_CLIENT_ID=
MICROSOFT_CLIENT_SECRET=
NEXT_PUBLIC_MICROSOFT_TENANT_ID=
NEXT_PUBLIC_MICROSOFT_REDIRECT_URI=http://localhost:3000
ONEDRIVE_FOLDER_PATH=/RBO-Evidence
```

**💾 Save file!** (Ctrl+S atau Cmd+S)

---

## 🚀 **BAGIAN E: Jalankan Aplikasi!** (5 menit)

### **Step 1: Start Dev Server**

**Di VS Code, di Terminal (bawah), ketik:**

```bash
npm run dev
```

**Tekan Enter!**

**Output yang muncul:**

```
> rbo-evidence-checker@0.1.0 dev
> next dev

  ▲ Next.js 14.2.33

  - Local:        http://localhost:3000
  - Network:      http://192.168.1.x:3000

 ✓ Ready in 2.1s
```

**✅ Lihat "Ready in 2.1s"? SUCCESS!**

---

### **Step 2: Buka di Browser**

**Cara 1:**
```
Tekan Ctrl + Klik pada: http://localhost:3000
(di terminal)
```

**Cara 2:**
```
Buka browser manually
Ketik di address bar: localhost:3000
Enter
```

---

### **Step 3: TEST Aplikasi!** 🎉

**Anda akan lihat:**

```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃ Evidence Checker - Multi User      ┃
┃                                    ┃
┃ [ℹ️ Mode Multi-User Aktif]         ┃
┃                                    ┃
┃ [Mode: Guest]  [🔄 Refresh]        ┃
┃                                    ┃
┃ ┌────────────────────────────────┐ ┃
┃ │ Tabel dengan 3 data            │ ┃
┃ │ - Indikator 1 / Kriteria A     │ ┃
┃ │ - Indikator 1 / Kriteria A     │ ┃
┃ │ - Indikator 1 / Kriteria B     │ ┃
┃ └────────────────────────────────┘ ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
```

**✅ APLIKASI JALAN!** 🎊🎉

---

### **Step 4: Test Fitur**

**Test 1: Switch Mode**
```
1. Klik tombol "Mode: Guest"
2. Berubah jadi "Mode: Admin" ✅
3. Muncul tombol "Tambah Baris", "Export Excel", dll ✅
```

**Test 2: Refresh Data**
```
1. Klik tombol "🔄 Refresh"
2. Data reload dari database ✅
```

**Test 3: Tambah Data (Admin Mode)**
```
1. Pastikan Mode: Admin
2. Klik "Tambah Baris"
3. Form edit muncul ✅
4. Edit data, klik "Simpan"
5. Data baru muncul di tabel ✅
```

---

## ✅ **CHECKLIST HARI 1**

**Centang semua ini:**

### **A. Software Installed**
- [ ] Node.js installed (`node -v` works)
- [ ] VS Code installed (bisa buka)
- [ ] Git installed (optional)

### **B. Project Setup**
- [ ] Project folder opened di VS Code
- [ ] Terminal bisa dibuka di VS Code
- [ ] `npm install` sukses (ada folder node_modules)

### **C. Supabase Setup**
- [ ] Account Supabase created
- [ ] Project "rbo-evidence" created
- [ ] SQL tables created (2 tables)
- [ ] Sample data ada (3 rows di evidence)
- [ ] API keys copied

### **D. Configuration**
- [ ] File `.env.local` created
- [ ] Supabase URL & key filled in
- [ ] File saved

### **E. Aplikasi Running**
- [ ] `npm run dev` berjalan tanpa error
- [ ] Browser buka localhost:3000
- [ ] Aplikasi tampil dengan data
- [ ] Mode Admin/Guest berfungsi
- [ ] Bisa tambah/edit data

---

## 🎯 **JIKA SEMUA ✅**

**SELAMAT!** 🎉 

Anda sudah berhasil:
- ✅ Setup development environment
- ✅ Install semua software yang dibutuhkan
- ✅ Setup database cloud (Supabase)
- ✅ Aplikasi multi-user JALAN!
- ✅ Bisa CRUD data

**Aplikasi Anda sudah:**
- 🌐 Multi-user ready
- ☁️ Cloud database connected
- 💾 Data persistent (tidak hilang)
- 🔄 Real-time sync ready

---

## 📅 **BESOK (HARI 2): Tambah OneDrive**

Besok kita akan:
1. Register app di Azure Portal (GRATIS!)
2. Get Microsoft credentials
3. Enable OneDrive upload
4. Test upload ke OneDrive Anda

**Durasi:** ~30 menit

---

## 🐛 **TROUBLESHOOTING**

### **❌ npm install error: "EACCES"**

**Windows:**
```bash
# Run Command Prompt as Administrator
# Lalu npm install lagi
```

**Mac/Linux:**
```bash
sudo npm install
```

---

### **❌ "Port 3000 already in use"**

**Solusi:**
```bash
# Stop proses yang pakai port 3000

# Windows:
netstat -ano | findstr :3000
taskkill /PID [PID_NUMBER] /F

# Mac/Linux:
lsof -ti:3000 | xargs kill
```

---

### **❌ Aplikasi buka tapi data tidak muncul**

**Check:**
```
1. Browser console (F12 → Console)
2. Ada error merah?
3. Screenshot & tanya!
```

**Solusi umum:**
```
1. Check .env.local (URL & key benar?)
2. Restart server (Ctrl+C, npm run dev lagi)
3. Clear browser cache (Ctrl+Shift+Delete)
```

---

### **❌ "Failed to fetch evidence"**

**Solusi:**
```
1. Check Supabase dashboard masih hidup
2. Check .env.local values correct
3. Check RLS policies di Supabase (harus allow public)
4. Restart dev server
```

---

## 📞 **BUTUH BANTUAN?**

**Stuck di langkah mana?**

Kasih tahu saya:
- Langkah berapa yang stuck
- Error message apa yang muncul
- Screenshot jika perlu

Saya akan bantu troubleshoot! 😊

---

## 📸 **SCREENSHOT REFERENSI**

### **VS Code - File Explorer**
```
EXPLORER
├── 📁 node_modules
├── 📁 public
├── 📁 src
│   ├── 📁 app
│   ├── 📁 components
│   ├── 📁 lib
│   ├── 📁 services
│   └── 📁 utils
├── 📄 .env.local          ← File yang Anda buat
├── 📄 package.json
└── 📄 README.md
```

### **Terminal Output (Success)**
```bash
$ npm run dev

> rbo-evidence-checker@0.1.0 dev
> next dev

  ▲ Next.js 14.2.33
  - Local:   http://localhost:3000
  
 ✓ Ready in 2.1s              ← SUCCESS!
 ○ Compiling / ...
 ✓ Compiled / in 1.2s
```

### **Browser - Aplikasi Jalan**
```
Address bar: localhost:3000

Page shows:
┌─────────────────────────────────────┐
│ Evidence Checker - Multi User       │
│                                     │
│ [Mode: Guest] [🔄 Refresh]          │
│                                     │
│ Tabel Data (dengan 3 baris)        │
└─────────────────────────────────────┘
```

---

**Total waktu Hari 1:** 60-90 menit
**Status:** PRODUCTION READY (untuk local development)
**Next:** Hari 2 - OneDrive Integration

---

🎉 **SELAMAT CODING!** 🎉
