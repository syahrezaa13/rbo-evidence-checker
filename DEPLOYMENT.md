# Panduan Deployment - RBO Evidence Checker

## ✨ Fitur Baru: Penyimpanan Data Otomatis

Aplikasi ini sekarang dilengkapi dengan **penyimpanan data otomatis** menggunakan localStorage browser. 

### Fitur Utama:
- ✅ **Auto-save**: Semua perubahan data disimpan otomatis
- ✅ **Persistent**: Data tetap ada meskipun browser ditutup atau halaman di-refresh
- ✅ **Upload File**: File bukti disimpan sebagai base64 (mendukung file hingga ~5MB per file)
- ✅ **Export/Import Excel**: Data bisa diekspor dan diimpor kembali
- ✅ **Reset Data**: Tombol untuk reset semua data ke default

### Cara Kerja:
1. Setiap perubahan pada tabel akan otomatis tersimpan di localStorage browser
2. File yang diupload akan dikonversi ke base64 dan disimpan
3. Saat halaman dibuka kembali, data akan dimuat otomatis dari localStorage

### Batasan:
- Data disimpan di browser lokal (tidak di server)
- Setiap browser/device memiliki data terpisah
- Batas penyimpanan browser: ~5-10MB total
- File besar (>5MB) mungkin gagal diupload

---

## 🚀 Cara Deploy ke Vercel

### Opsi 1: Deploy via GitHub (Recommended)

1. **Push code ke GitHub:**
   ```bash
   git add .
   git commit -m "Add data persistence feature"
   git push origin main
   ```

2. **Connect ke Vercel:**
   - Buka [vercel.com](https://vercel.com)
   - Login dengan GitHub
   - Click "New Project"
   - Import repository ini
   - Click "Deploy"

3. **Done!** Aplikasi akan otomatis deploy dan mendapat URL

### Opsi 2: Deploy via Vercel CLI

1. **Login ke Vercel:**
   ```bash
   vercel login
   ```

2. **Deploy:**
   ```bash
   vercel --prod
   ```

3. **Follow prompts** dan aplikasi akan di-deploy

### Opsi 3: Deploy Manual

1. **Build aplikasi:**
   ```bash
   npm run build
   ```

2. **Deploy output folder** (.next) ke hosting static Anda

---

## 📝 Catatan Penting

### Untuk Penggunaan Production dengan Tim:
Jika Anda ingin data bisa diakses oleh banyak user/device, perlu upgrade ke backend storage:

**Opsi Upgrade:**
1. **Firebase/Supabase**: Database real-time gratis
2. **MongoDB Atlas**: NoSQL database gratis
3. **PostgreSQL**: Relational database
4. **Cloud Storage**: Untuk file yang lebih besar (Google Cloud Storage, AWS S3)

### Migrasi ke Backend (Future)
Untuk implementasi backend storage di masa depan:
- API endpoints untuk CRUD operations
- Cloud storage untuk file uploads
- User authentication
- Multi-user collaboration

---

## 🔧 Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

---

## 📞 Support

Jika ada masalah atau pertanyaan, silakan buat issue di repository GitHub.
