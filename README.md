# RBO Evidence Checker - Multi-User Edition

Aplikasi web untuk mengelola dan memeriksa bukti evidence dengan sistem penilaian opsional dan komulatif. **Mendukung akses multi-user dengan database cloud!**

## 🚀 Fitur

### ✨ Fitur Utama
- **🌐 Multi-User Support**: Banyak orang bisa akses dan edit bersamaan!
- **☁️ Cloud Database**: Data tersimpan permanen di Supabase (PostgreSQL)
- **📁 Cloud Storage**: File bukti tersimpan di cloud, tidak hilang
- **🔄 Real-time Sync**: Update data langsung terlihat di semua device
- **Dua Mode Akses**: Guest (read-only) dan Admin (full access)
- **Manajemen Data Evidence**: CRUD lengkap untuk data evidence
- **Upload Bukti**: Upload file bukti dengan validasi tipe dan ukuran
- **Export/Import Excel**: Ekspor dan impor data dari file Excel
- **Sistem Penilaian Ganda**:
  - **Opsional**: Penilaian berurutan, jika ada yang kosong maka yang setelahnya tidak dihitung
  - **Komulatif**: Semua skor dijumlahkan
- **Responsive Design**: Tampilan mobile-friendly dengan Tailwind CSS

### 🔒 Keamanan & Kualitas
- ✅ Validasi file upload (tipe, ukuran maksimal 10MB)
- ✅ Memory leak prevention dengan proper URL cleanup
- ✅ Input validation & sanitization
- ✅ Error handling yang komprehensif
- ✅ TypeScript untuk type safety
- ✅ Accessibility (ARIA labels, keyboard navigation)

## 🛠️ Teknologi

### Frontend
- **Framework**: Next.js 14.2.33 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 3.4
- **UI Components**: React 18
- **Excel Processing**: xlsx

### Backend & Database
- **Database**: Supabase (PostgreSQL)
- **Storage**: 
  - **Option 1**: Supabase Storage (Default)
  - **Option 2**: OneDrive (NEW! 🔷)
  - **Option 3**: OneDrive Full (Excel + Files)
- **API**: Next.js API Routes
- **Auth**: Supabase Auth + Microsoft Auth (OneDrive)

### Deployment
- **Hosting**: Vercel (Optimized for Next.js)
- **CDN**: Global Edge Network
- **SSL**: Auto-enabled

## 📋 Prasyarat

- Node.js 20.x atau lebih baru
- npm atau yarn
- Akun Supabase (GRATIS) - [Sign up di sini](https://supabase.com)
- Akun Vercel untuk deployment (GRATIS, opsional)

## ⚡ Quick Start

### Opsi 1: Setup Lengkap (15 menit)
Ikuti **[QUICK_START.md](QUICK_START.md)** untuk setup multi-user dalam 15 menit!

### Opsi 2: Manual Setup

#### 1. Clone Repository
```bash
git clone <repository-url>
cd rbo-evidence-checker
```

#### 2. Install Dependencies
```bash
npm install
```

#### 3. Setup Database
Ikuti panduan lengkap di **[DATABASE_SETUP.md](DATABASE_SETUP.md)**

**TL;DR:**
1. Buat project di [Supabase](https://supabase.com)
2. Run SQL schema (lihat DATABASE_SETUP.md)
3. Create storage bucket: `evidence-files`
4. Copy API keys

#### 4. Environment Variables
Buat file `.env.local`:
```bash
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

#### 5. Jalankan Development Server
```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

#### 6. Deploy ke Production
Ikuti **[DEPLOYMENT.md](DEPLOYMENT.md)** untuk deploy ke Vercel.

## 📖 Cara Penggunaan

### Mode Guest
1. Klik tombol "Mode: Guest" untuk melihat data
2. Upload bukti dengan klik tombol "Upload"
3. Preview file yang sudah diupload dengan klik "Preview"

### Mode Admin
1. Klik tombol untuk switch ke "Mode: Admin"
2. **Tambah Data**: Klik "Tambah Baris"
3. **Edit Data**: Klik "Edit" pada baris yang ingin diedit
4. **Hapus Data**: Klik "Hapus" (dengan konfirmasi)
5. **Export Excel**: Klik "Export Excel" untuk download data
6. **Import Excel**: Klik "Import Excel" untuk upload file Excel
   - Format: kolom harus sesuai dengan struktur data
   - File: .xlsx atau .xls

### Jenis Penilaian

#### Opsional
- Skor dihitung berurutan berdasarkan urutan
- Jika ada proses yang tidak memiliki bukti, proses setelahnya tidak dihitung
- Cocok untuk proses yang harus dilakukan secara berurutan

#### Komulatif
- Semua skor dijumlahkan
- Tidak peduli urutan atau kelengkapan
- Cocok untuk proses yang independen

## 📂 Struktur Proyek

```
rbo-evidence-checker/
├── src/
│   ├── app/
│   │   ├── api/                    # API Routes (Backend)
│   │   │   ├── evidence/           # Evidence CRUD endpoints
│   │   │   ├── kriteria-configs/   # Config endpoints
│   │   │   └── upload/             # File upload endpoint
│   │   ├── layout.tsx              # Root layout
│   │   ├── page.tsx                # Home page (multi-user)
│   │   └── globals.css             # Global styles
│   ├── components/
│   │   ├── DataTable.tsx           # Local storage version
│   │   └── DataTableDB.tsx         # Database version (active)
│   ├── lib/
│   │   └── supabase.ts             # Supabase client config
│   ├── services/
│   │   └── evidenceService.ts      # API service layer
│   └── utils/
│       ├── types.ts                # TypeScript types
│       └── excel.ts                # Excel utilities
├── public/                         # Static assets
├── .env.local                      # Environment variables (gitignored)
├── .env.example                    # Env template
├── DATABASE_SETUP.md               # 📖 Database setup guide
├── DEPLOYMENT.md                   # 🚀 Deployment guide
├── QUICK_START.md                  # ⚡ Quick start guide
├── SECURITY.md                     # 🔒 Security notes
├── package.json
├── tsconfig.json
└── next.config.mjs
```

## 🔧 Konfigurasi

### Validasi File Upload
Edit di `src/components/DataTable.tsx`:

```typescript
const validateFile = (file: File) => {
  const maxSize = 10 * 1024 * 1024; // 10MB
  const allowedTypes = [
    'application/pdf',
    'image/jpeg',
    // ... tambahkan tipe lain
  ];
  // ...
};
```

### Data Default
Edit di `src/components/DataTable.tsx`:

```typescript
const defaultData: Evidence[] = [
  {
    id: 1,
    indikator: "...",
    kriteria: "...",
    // ... sesuaikan dengan kebutuhan
  }
];
```

## 🐛 Troubleshooting

### Data Tidak Muncul / Error Loading
- ✅ Cek `.env.local` sudah benar (URL & API key)
- ✅ Restart dev server setelah edit `.env.local`
- ✅ Cek Supabase dashboard - pastikan table ada data
- ✅ Cek browser console untuk error messages
- ✅ Verifikasi Supabase RLS policies allow public access

### File Upload Gagal
- Cek ukuran file (max 10MB)
- Cek tipe file (PDF, gambar, Office docs)
- Cek console browser untuk error detail

### Import Excel Gagal
- Pastikan format kolom sesuai:
  - Rincian Indikator
  - Kriteria/Parameter Penilaian
  - Proses/Hasil Kegiatan
  - Urutan
  - Skor
  - Penanggung Jawab
  - File Bukti

## 📊 Format Data Excel

Untuk import, file Excel harus memiliki kolom:

| Rincian Indikator | Kriteria/Parameter Penilaian | Proses/Hasil Kegiatan | Urutan | Skor | Penanggung Jawab | File Bukti |
|-------------------|------------------------------|----------------------|--------|------|------------------|------------|
| Indikator 1       | Kriteria A                   | Proses 1             | 1      | 10   | PIC 1            |            |

## 🔐 Keamanan

### Perbaikan yang Telah Dilakukan
- ✅ Update Next.js ke 14.2.33 (fix critical vulnerabilities)
- ✅ Validasi file upload
- ✅ Proper error handling
- ✅ Memory leak prevention
- ✅ Input sanitization

### Catatan Keamanan xlsx
Library `xlsx` memiliki known vulnerability (Prototype Pollution). Untuk production:
- Pertimbangkan migrasi ke `exceljs`
- Atau gunakan server-side processing
- Batasi akses upload hanya untuk admin tertentu

## 🤝 Kontribusi

1. Fork repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📝 License

Lihat file `LICENSE` untuk detail.

## 📚 Dokumentasi Lengkap

### Setup & Deployment
- **[QUICK_START.md](QUICK_START.md)** - Setup Supabase dalam 15 menit ⚡
- **[DATABASE_SETUP.md](DATABASE_SETUP.md)** - Panduan detail setup database 📖
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Deploy ke production 🚀
- **[SECURITY.md](SECURITY.md)** - Security considerations 🔒

### OneDrive Integration (NEW! 🔷)
- **[ONEDRIVE_QUICKSTART.md](ONEDRIVE_QUICKSTART.md)** - Setup OneDrive dalam 20 menit ⚡
- **[ONEDRIVE_INTEGRATION.md](ONEDRIVE_INTEGRATION.md)** - Panduan detail OneDrive 📖
- **[STORAGE_COMPARISON.md](STORAGE_COMPARISON.md)** - Perbandingan storage options 📊

## 🌟 Fitur Multi-User

### Cara Kerja
1. **Semua data tersimpan di Supabase** (cloud database PostgreSQL)
2. **File tersimpan di Supabase Storage** (cloud storage)
3. **API Routes** handle komunikasi frontend-backend
4. **Real-time access** - semua user lihat data yang sama

### Test Multi-User di Local
```bash
# Terminal 1: Run server
npm run dev

# Browser 1: Chrome
# Buka http://localhost:3000 → Mode Admin → Tambah data

# Browser 2: Firefox  
# Buka http://localhost:3000 → Klik Refresh → Data muncul! ✅
```

### Deployment
Deploy ke Vercel untuk akses online 24/7:
- URL: `https://your-app.vercel.app`
- Share URL ke team
- Semua orang bisa akses bersamaan
- Auto-scaling, global CDN, SSL included

## 🎯 Use Cases

✅ **Team Collaboration**
- Multiple team members input data bersamaan
- Real-time updates untuk semua user
- Tidak ada conflict atau data loss

✅ **Remote Work**
- Akses dari mana saja (kantor, rumah, mobile)
- Data sinkron otomatis
- Tidak perlu share file Excel bolak-balik

✅ **Audit Trail**
- Semua data ada timestamps (created_at, updated_at)
- Easy to track changes
- Export to Excel kapan saja

## 👨‍💻 Developer

Dikembangkan dengan ❤️ menggunakan:
- Next.js 14 + TypeScript
- Supabase (PostgreSQL + Storage)
- Vercel (Deployment)
- Tailwind CSS (Styling)

## 📮 Support

Jika menemukan bug atau memiliki pertanyaan:
- 🐛 Buat issue di GitHub
- 📧 Hubungi tim development
- 💬 Join Discord community (jika ada)

---

**Version**: 0.3.0 (Multi-Storage Edition)
**Last Updated**: 2025-10-14

## 📊 What's New

### v0.3.0 - OneDrive Integration
- ✅ **OneDrive storage support** (Hybrid & Full modes)
- ✅ **Microsoft authentication** via Azure AD
- ✅ **Unlimited file storage** dengan M365
- ✅ **3 storage options**: Supabase, OneDrive Hybrid, OneDrive Full
- ✅ **Comprehensive comparison guide**
- ✅ **Easy migration** between storage options

### v0.2.0 - Multi-User Edition
- ✅ Multi-user support dengan Supabase
- ✅ Cloud database (PostgreSQL)
- ✅ Cloud file storage
- ✅ API Routes untuk backend
- ✅ Real-time data synchronization
- ✅ Production-ready deployment guide

---

## 🎯 **Choose Your Storage**

| Storage | Best For | Setup Time | Cost |
|---------|----------|------------|------|
| **[Supabase](QUICK_START.md)** ⭐ | Free tier, quick start | 15 min | Free |
| **[OneDrive Hybrid](ONEDRIVE_QUICKSTART.md)** 🔷 | M365 users, unlimited files | 20 min | $6/user/mo |
| **[OneDrive Full](ONEDRIVE_INTEGRATION.md)** 📗 | Excel workflow, small teams | 45 min | $6/user/mo |

**Not sure?** Read [STORAGE_COMPARISON.md](STORAGE_COMPARISON.md) 📊

---

**Ready to start?** Pick your storage and go! 🚀
