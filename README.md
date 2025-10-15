# RBO Evidence Checker

Aplikasi manajemen data evidence dengan fitur **penyimpanan otomatis** menggunakan localStorage.

## ✨ Fitur Utama

- 🔄 **Auto-save**: Data tersimpan otomatis setiap kali ada perubahan
- 💾 **Persistent Storage**: Data tetap ada meskipun browser ditutup
- 📤 **Upload File**: Mendukung upload file bukti (disimpan sebagai base64)
- 📊 **Export/Import Excel**: Import dan export data dalam format Excel
- 👥 **Mode Guest & Admin**: Akses berbeda untuk user dan admin
- 🎯 **Scoring System**: Sistem perhitungan skor opsional dan komulatif
- 🗑️ **Reset Data**: Tombol untuk reset semua data ke default

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

### Quick Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/rbo-evidence-checker)

### Manual Deploy

1. Push code ke GitHub
2. Buka [vercel.com](https://vercel.com)
3. Import repository
4. Deploy!

Atau gunakan Vercel CLI:
```bash
npm install -g vercel
vercel login
vercel --prod
```

📖 **Lihat [DEPLOYMENT.md](./DEPLOYMENT.md) untuk panduan lengkap deployment dan fitur persistensi data.**

## 📝 Catatan Penting

- Data disimpan di localStorage browser (bersifat lokal per device)
- Untuk penggunaan multi-user/team, pertimbangkan upgrade ke backend storage
- Batas file upload: ~5MB per file (batasan base64 di localStorage)
