# RBO Evidence Checker

Aplikasi web untuk mengelola dan memeriksa bukti evidence dengan sistem penilaian opsional dan komulatif.

## 🚀 Fitur

### ✨ Fitur Utama
- **Dua Mode Akses**: Guest (read-only) dan Admin (full access)
- **Manajemen Data Evidence**: CRUD lengkap untuk data evidence
- **Upload Bukti**: Upload file bukti dengan validasi tipe dan ukuran
- **Export/Import Excel**: Ekspor dan impor data dari file Excel
- **Sistem Penilaian Ganda**:
  - **Opsional**: Penilaian berurutan, jika ada yang kosong maka yang setelahnya tidak dihitung
  - **Komulatif**: Semua skor dijumlahkan
- **Data Persistence**: Data otomatis tersimpan di localStorage
- **Responsive Design**: Tampilan mobile-friendly dengan Tailwind CSS

### 🔒 Keamanan & Kualitas
- ✅ Validasi file upload (tipe, ukuran maksimal 10MB)
- ✅ Memory leak prevention dengan proper URL cleanup
- ✅ Input validation & sanitization
- ✅ Error handling yang komprehensif
- ✅ TypeScript untuk type safety
- ✅ Accessibility (ARIA labels, keyboard navigation)

## 🛠️ Teknologi

- **Framework**: Next.js 14.2.33
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 3.4
- **UI Components**: React 18
- **Excel Processing**: xlsx
- **State Management**: React Hooks + localStorage

## 📋 Prasyarat

- Node.js 20.x atau lebih baru
- npm atau yarn

## 🏃 Instalasi & Menjalankan

### 1. Clone Repository
```bash
git clone <repository-url>
cd rbo-evidence-checker
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Jalankan Development Server
```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

### 4. Build untuk Production
```bash
npm run build
npm start
```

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
│   │   ├── layout.tsx        # Root layout dengan metadata
│   │   ├── page.tsx          # Home page
│   │   └── globals.css       # Global styles + animations
│   ├── components/
│   │   └── DataTable.tsx     # Komponen utama tabel data
│   └── utils/
│       ├── types.ts          # TypeScript type definitions
│       └── excel.ts          # Excel import/export utilities
├── public/                   # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── next.config.ts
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

### Data Hilang Setelah Refresh
- Data tersimpan di localStorage browser
- Jangan clear browser data/cache
- Gunakan Export Excel untuk backup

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

## 👨‍💻 Developer

Dikembangkan dengan ❤️ menggunakan Next.js dan TypeScript

## 📮 Support

Jika menemukan bug atau memiliki pertanyaan:
- Buat issue di GitHub
- Hubungi tim development

---

**Version**: 0.1.0
**Last Updated**: 2025-10-14
