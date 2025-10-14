# Panduan Deployment ke Vercel (GRATIS)

Panduan lengkap untuk deploy aplikasi multi-user ke Vercel.

## 🚀 Kenapa Vercel?

- ✅ **GRATIS** untuk hobby projects
- ✅ Optimized untuk Next.js
- ✅ Auto-deploy dari GitHub
- ✅ HTTPS/SSL otomatis
- ✅ Global CDN (super cepat)
- ✅ Environment variables support

---

## 📋 Prasyarat

Pastikan sudah selesai:
- ✅ Setup Supabase Database (lihat `DATABASE_SETUP.md`)
- ✅ Aplikasi berjalan di local (`npm run dev`)
- ✅ Punya akun GitHub

---

## 🔧 Langkah 1: Push ke GitHub

### 1.1 Buat Repository Baru
1. Buka [github.com/new](https://github.com/new)
2. Repository name: `rbo-evidence-checker`
3. Description: "Multi-user Evidence Checker dengan Next.js + Supabase"
4. **Private** (recommended) atau Public
5. Jangan centang "Initialize with README" (sudah ada)
6. Klik **"Create repository"**

### 1.2 Push Code ke GitHub

Di terminal, jalankan:

\`\`\`bash
# Initialize git (jika belum)
git init

# Add all files
git add .

# Commit
git commit -m "feat: add multi-user database support with Supabase"

# Add remote (ganti USERNAME dengan username GitHub Anda)
git remote add origin https://github.com/USERNAME/rbo-evidence-checker.git

# Push
git branch -M main
git push -u origin main
\`\`\`

✅ Refresh GitHub page, kode Anda sudah muncul!

---

## 🌐 Langkah 2: Deploy ke Vercel

### 2.1 Buat Akun Vercel
1. Buka [vercel.com](https://vercel.com)
2. Klik **"Sign Up"**
3. Pilih **"Continue with GitHub"**
4. Authorize Vercel untuk akses GitHub

### 2.2 Import Project
1. Di Vercel Dashboard, klik **"Add New Project"**
2. Pilih repository **"rbo-evidence-checker"**
3. Klik **"Import"**

### 2.3 Configure Project
Pada halaman "Configure Project":

1. **Framework Preset**: Next.js (auto-detected) ✅
2. **Root Directory**: `./` (default) ✅
3. **Build Command**: `npm run build` (default) ✅
4. **Output Directory**: `.next` (default) ✅

### 2.4 Tambah Environment Variables

Klik **"Environment Variables"**, tambahkan:

| Name | Value |
|------|-------|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://xxxxx.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `eyJhbGc...` (dari Supabase) |

**Cara mendapatkan values:**
1. Buka Supabase Dashboard
2. Settings → API
3. Copy "Project URL" dan "anon public key"

### 2.5 Deploy!
1. Klik **"Deploy"**
2. Tunggu 2-3 menit...
3. ✅ **Success!** Aplikasi Anda sudah online!

---

## 🎯 Langkah 3: Test Aplikasi Online

### 3.1 Buka URL
Vercel akan memberikan URL seperti:
\`\`\`
https://rbo-evidence-checker.vercel.app
\`\`\`

### 3.2 Test Fitur Multi-User

**Test 1: Single User**
1. Buka aplikasi di browser
2. Tambah data baru
3. Refresh page → data masih ada ✅

**Test 2: Multi User** 
1. Buka aplikasi di 2 browser berbeda (Chrome & Firefox)
2. Di browser 1: Tambah data
3. Di browser 2: Klik "Refresh" button
4. Data dari browser 1 muncul di browser 2 ✅

**Test 3: Upload File**
1. Upload file bukti
2. Klik "Preview" → file terbuka ✅

---

## 🔄 Langkah 4: Auto-Deploy Setup

Setelah initial deploy, setiap kali Anda push ke GitHub:
1. Vercel otomatis detect perubahan
2. Otomatis build & deploy
3. Aplikasi update dalam 2-3 menit ✅

**Cara update aplikasi:**
\`\`\`bash
# Edit kode Anda...

# Commit & push
git add .
git commit -m "update: ..."
git push

# Vercel otomatis deploy! 🚀
\`\`\`

---

## 🌍 Langkah 5: Custom Domain (Opsional)

Jika punya domain sendiri (misal: `evidencechecker.com`):

1. Di Vercel Dashboard, pilih project
2. Klik tab **"Settings"**
3. Klik **"Domains"**
4. Tambah domain Anda
5. Follow instruksi untuk update DNS
6. Tunggu verifikasi (5-60 menit)
7. ✅ Domain custom ready!

---

## 📊 Monitoring & Analytics

### Lihat Statistik
1. Vercel Dashboard → pilih project
2. Tab **"Analytics"**:
   - Page views
   - Unique visitors
   - Performance metrics

### Lihat Logs
1. Tab **"Logs"**:
   - Real-time logs
   - Error tracking
   - API calls

### Lihat Database Stats
1. Supabase Dashboard → Reports:
   - Database size
   - API requests
   - Active users

---

## 🔧 Troubleshooting

### Build Failed
**Error**: "Module not found"
- ✅ Pastikan semua dependencies di `package.json`
- ✅ Jalankan `npm install` di local
- ✅ Push `package-lock.json` ke GitHub

**Error**: "Environment variable not set"
- ✅ Cek Vercel → Settings → Environment Variables
- ✅ Pastikan nama variable sama persis
- ✅ Redeploy: Deployments → ... → Redeploy

### Data Tidak Muncul
- ✅ Cek Supabase credentials di Vercel env vars
- ✅ Cek Supabase RLS policies (harus allow public access)
- ✅ Buka browser console untuk error messages

### File Upload Gagal
- ✅ Cek Supabase Storage bucket `evidence-files` exists
- ✅ Cek bucket adalah **public**
- ✅ Cek storage policies allow upload

### Slow Performance
- ✅ Cek Supabase region (pilih terdekat)
- ✅ Vercel auto-optimize, tapi bisa upgrade plan
- ✅ Add database indexes (sudah ada di setup SQL)

---

## 💰 Cost & Limits

### Vercel Free Tier
- ✅ Unlimited deployments
- ✅ 100 GB bandwidth/month
- ✅ Serverless Functions: 100 GB-hours
- ✅ 1000 Image Optimizations
- ⚠️ **Cukup untuk 1000-10000 users/month**

### Supabase Free Tier
- ✅ 500 MB database
- ✅ 1 GB file storage
- ✅ 2 GB bandwidth/month
- ✅ 50,000 monthly active users
- ⚠️ **Cukup untuk small-medium teams**

### Kapan Perlu Upgrade?
Upgrade jika:
- Database > 500 MB → $25/month
- Users > 50,000 → $25/month
- Need 99.9% uptime SLA

---

## 🔐 Security Checklist

Sebelum go live:
- [ ] Environment variables tidak di-commit ke GitHub
- [ ] `.env.local` ada di `.gitignore`
- [ ] Supabase RLS policies sudah benar
- [ ] File upload size limits active (10MB)
- [ ] HTTPS enabled (auto di Vercel)
- [ ] Consider adding authentication

---

## 📞 Support & Resources

**Dokumentasi:**
- [Vercel Docs](https://vercel.com/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Supabase Docs](https://supabase.com/docs)

**Community:**
- [Vercel Discord](https://discord.gg/vercel)
- [Supabase Discord](https://discord.supabase.com)

**Monitoring:**
- Vercel Analytics: Built-in
- Supabase Logs: Dashboard → Logs
- Error tracking: Consider adding Sentry

---

## ✅ Checklist Final

Sebelum share ke users:

- [ ] Aplikasi accessible di URL public
- [ ] Data bisa di-create/read/update/delete
- [ ] File upload works
- [ ] Multi-user tested (2+ browsers)
- [ ] Mobile responsive
- [ ] Performance OK (< 3s load time)
- [ ] No console errors
- [ ] Backup plan ready (export to Excel works)

---

**Selamat! Aplikasi Anda sudah LIVE untuk multi-user!** 🎉

**URL Template:**
\`\`\`
Production:  https://[your-project].vercel.app
Preview:     https://[your-project]-[branch].vercel.app
\`\`\`

Share URL ke team Anda dan mulai collaborate! 🚀
