# 🔷 Setup OneDrive 365 - Step by Step

Panduan super detail menghubungkan OneDrive 365 Anda dalam **20 menit**.

---

## 📋 **Yang Anda Butuhkan**

- ✅ Akun Microsoft 365 (sudah punya!)
- ✅ Akses ke Azure Portal
- ✅ 20 menit waktu

---

## 🚀 **BAGIAN 1: Azure App Registration** (10 menit)

### **Step 1.1: Buka Azure Portal**

```
🌐 URL: https://portal.azure.com

Login dengan akun Microsoft 365 Anda
(akun yang sama dengan OneDrive Anda)
```

**Tips:** Jika belum pernah ke Azure Portal, jangan khawatir - ini gratis dan sudah included dalam M365!

---

### **Step 1.2: Masuk ke App Registrations**

Di Azure Portal:

```
Cara 1 (Search Bar):
┌─────────────────────────────────────┐
│ 🔍 Search: App registrations        │
└─────────────────────────────────────┘
Klik hasil pertama

ATAU

Cara 2 (Menu):
1. Klik hamburger menu (☰) di kiri atas
2. Cari "Microsoft Entra ID" atau "Azure Active Directory"
3. Di sidebar kiri, klik "App registrations"
```

---

### **Step 1.3: Create New App**

Di halaman App registrations:

```
1. Klik tombol "+ New registration" (di atas)

2. Form akan muncul, isi seperti ini:
```

**Isian Form:**

```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃ Name *                                  ┃
┃ ┌─────────────────────────────────────┐ ┃
┃ │ RBO Evidence Checker                │ ┃
┃ └─────────────────────────────────────┘ ┃
┃                                         ┃
┃ Supported account types *               ┃
┃ ○ Accounts in any organizational...    ┃
┃ ● Accounts in this organizational...   ┃  ← PILIH INI
┃ ○ Accounts in any organizational...    ┃
┃                                         ┃
┃ Redirect URI (optional)                 ┃
┃ Platform: [Web ▼]                       ┃
┃ ┌─────────────────────────────────────┐ ┃
┃ │ http://localhost:3000               │ ┃
┃ └─────────────────────────────────────┘ ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

3. Klik tombol "Register" di bawah
```

**Tunggu 5 detik...**

---

### **Step 1.4: Copy Application IDs** ⚠️ PENTING!

Setelah register, Anda akan diarahkan ke **Overview page**.

**COPY 2 VALUE INI:**

```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃ RBO Evidence Checker                          ┃
┃ ──────────────────────────────────────────    ┃
┃                                               ┃
┃ Application (client) ID                       ┃
┃ ┌───────────────────────────────────────────┐ ┃
┃ │ 12345678-abcd-1234-abcd-123456789abc     │ ┃ ← COPY INI!
┃ └───────────────────────────────────────────┘ ┃
┃                                               ┃
┃ Directory (tenant) ID                         ┃
┃ ┌───────────────────────────────────────────┐ ┃
┃ │ 87654321-dcba-4321-dcba-cba987654321     │ ┃ ← COPY INI!
┃ └───────────────────────────────────────────┘ ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
```

**💡 Simpan di Notepad! Kita butuh nanti!**

---

### **Step 1.5: Create Client Secret** 🔑

Masih di halaman yang sama:

```
1. Di sidebar KIRI, klik "Certificates & secrets"

2. Klik tab "Client secrets" (default sudah aktif)

3. Klik "+ New client secret"

4. Form muncul:
   ┌────────────────────────────────┐
   │ Description: OneDrive Access   │
   │ Expires: 24 months (730 days)  │ ← PILIH INI
   └────────────────────────────────┘

5. Klik "Add"
```

**⚠️ SUPER PENTING!**

Setelah klik Add, muncul secret seperti ini:

```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃ Client secrets                             ┃
┃ ──────────────────────────────────────     ┃
┃                                            ┃
┃ Description  │ Secret ID │ Value │ Expires ┃
┃ ────────────────────────────────────────   ┃
┃ OneDrive... │ abc123... │ [Copy] │ 10/14.. ┃
┃                          ↑                 ┃
┃                    KLIK COPY INI!          ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
```

**🚨 COPY "Value" SEKARANG!**  
Ini hanya muncul SEKALI! Setelah refresh hilang!

Value seperti: `abc~def123XYZ...` (string panjang random)

**💡 Simpan di Notepad bersama Client ID & Tenant ID!**

---

### **Step 1.6: Set API Permissions** 🔐

Masih di app yang sama:

```
1. Di sidebar kiri, klik "API permissions"

2. Anda akan lihat "User.Read" sudah ada (default) - BIARKAN

3. Klik "+ Add a permission"

4. Panel muncul, pilih "Microsoft Graph"

5. Pilih "Delegated permissions"

6. Cari & centang permissions ini:
   
   Di search box, ketik: Files
   
   ☑ Files.ReadWrite
   ☑ Files.ReadWrite.All
   
   (User.Read sudah ada, tidak usah centang lagi)

7. Klik "Add permissions" di bawah
```

**Hasil akhir permissions Anda:**

```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃ API permissions                          ┃
┃                                          ┃
┃ ☑ User.Read                              ┃
┃ ☑ Files.ReadWrite                        ┃
┃ ☑ Files.ReadWrite.All                    ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
```

---

### **Step 1.7: Grant Admin Consent** (Jika Ada)

**Cari tombol ini:**

```
┌────────────────────────────────────────────┐
│ ✅ Grant admin consent for [Your Org]      │
└────────────────────────────────────────────┘
```

**Jika tombol ada:**
- Klik tombol tersebut
- Confirm "Yes"
- ✅ Done!

**Jika tombol TIDAK ADA:**
- Tidak apa-apa!
- Consent akan diminta saat pertama kali login
- User tinggal klik "Accept"

---

### **Step 1.8: Checklist Azure Portal** ✅

Sebelum lanjut, pastikan Anda sudah:

- [ ] ✅ App registered dengan nama "RBO Evidence Checker"
- [ ] ✅ Punya Application (client) ID
- [ ] ✅ Punya Directory (tenant) ID  
- [ ] ✅ Punya Client Secret (Value)
- [ ] ✅ API Permissions: User.Read, Files.ReadWrite, Files.ReadWrite.All
- [ ] ✅ Redirect URI: http://localhost:3000

**Semua checklist? Great! Azure setup DONE!** 🎉

---

## ⚙️ **BAGIAN 2: Setup Environment Variables** (2 menit)

### **Step 2.1: Buka Project di Code Editor**

```bash
# Di terminal/command prompt
cd /path/to/rbo-evidence-checker

# Buka di VSCode (atau editor favorit)
code .
```

---

### **Step 2.2: Edit File .env.local**

**Jika file `.env.local` sudah ada:**
- Buka file tersebut

**Jika belum ada:**
- Buat file baru: `.env.local` di root folder

---

### **Step 2.3: Tambahkan Konfigurasi OneDrive**

**Copy-paste ini ke `.env.local`:**

```bash
# ============================================
# EXISTING - Jangan hapus yang sudah ada!
# ============================================
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...

# ============================================
# NEW - OneDrive Configuration
# ============================================

# Client ID dari Azure Portal (Step 1.4)
NEXT_PUBLIC_MICROSOFT_CLIENT_ID=12345678-abcd-1234-abcd-123456789abc

# Client Secret Value dari Azure Portal (Step 1.5)
MICROSOFT_CLIENT_SECRET=abc~def123XYZ...

# Tenant ID dari Azure Portal (Step 1.4)
NEXT_PUBLIC_MICROSOFT_TENANT_ID=87654321-dcba-4321-dcba-cba987654321

# Redirect URI (sama dengan di Azure)
NEXT_PUBLIC_MICROSOFT_REDIRECT_URI=http://localhost:3000

# Folder di OneDrive untuk simpan files
ONEDRIVE_FOLDER_PATH=/RBO-Evidence
```

**⚠️ GANTI dengan nilai asli Anda!**

**Example dengan nilai asli:**

```bash
NEXT_PUBLIC_MICROSOFT_CLIENT_ID=a1b2c3d4-e5f6-7890-abcd-1234567890ab
MICROSOFT_CLIENT_SECRET=xYz~123ABC...def456GHI
NEXT_PUBLIC_MICROSOFT_TENANT_ID=9876543-abcd-1234-xyz-fedcba987654
NEXT_PUBLIC_MICROSOFT_REDIRECT_URI=http://localhost:3000
ONEDRIVE_FOLDER_PATH=/RBO-Evidence
```

**💾 Save file!** (Ctrl+S atau Cmd+S)

---

## 🔧 **BAGIAN 3: Enable OneDrive Component** (5 menit)

### **Step 3.1: Update Layout** 

Edit file: `src/app/layout.tsx`

**Tambahkan import:**

```typescript
import { MicrosoftAuthProvider } from '@/components/MicrosoftAuthProvider';
```

**Wrap children dengan provider:**

```typescript
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${inter.variable} ${robotoMono.variable} antialiased`}>
        <MicrosoftAuthProvider>
          {children}
        </MicrosoftAuthProvider>
      </body>
    </html>
  );
}
```

**Full file contoh:**

```typescript
import type { Metadata } from "next";
import { Inter, Roboto_Mono } from "next/font/google";
import "./globals.css";
import { MicrosoftAuthProvider } from '@/components/MicrosoftAuthProvider';

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RBO Evidence Checker - Sistem Pengecekan Bukti",
  description: "Aplikasi untuk mengelola dan memeriksa bukti evidence dengan sistem penilaian opsional dan komulatif",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${inter.variable} ${robotoMono.variable} antialiased`}>
        <MicrosoftAuthProvider>
          {children}
        </MicrosoftAuthProvider>
      </body>
    </html>
  );
}
```

---

### **Step 3.2: Update Page Component**

Edit file: `src/app/page.tsx`

**Ganti component:**

```typescript
// BEFORE
import DataTableDB from '@/components/DataTableDB';

// AFTER  
import DataTableOneDrive from '@/components/DataTableOneDrive';

export default function Home() {
  return (
    <main className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Evidence Checker - OneDrive Mode</h1>
      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
        <p className="text-sm text-blue-700">
          💾 <strong>OneDrive Storage Active!</strong> Files akan tersimpan di OneDrive Anda.
        </p>
      </div>
      <DataTableOneDrive />
    </main>
  );
}
```

---

### **Step 3.3: Restart Development Server**

```bash
# Stop server (Ctrl+C di terminal)

# Start lagi
npm run dev
```

**Tunggu sampai muncul:**

```
✓ Ready in 2.1s
○ Local:   http://localhost:3000
```

---

## 🧪 **BAGIAN 4: TEST OneDrive Connection!** (3 menit)

### **Test 1: Buka Aplikasi**

```
Buka browser: http://localhost:3000
```

**Anda akan lihat:**
- Header: "Evidence Checker - OneDrive Mode"
- Banner biru: "OneDrive Storage Active!"
- Tombol: "🔐 Login with Microsoft"

---

### **Test 2: Login Microsoft**

```
1. Klik tombol "🔐 Login with Microsoft"

2. Popup window akan muncul
   (Jika tidak muncul, check popup blocker)

3. Login dengan akun Microsoft 365 Anda
   (akun yang sama dengan OneDrive)

4. Microsoft akan minta permission:
   
   ┌─────────────────────────────────────┐
   │ RBO Evidence Checker wants to:     │
   │                                     │
   │ ☑ Read your profile                │
   │ ☑ Access your files                │
   │                                     │
   │ [Cancel]  [Accept] ←────── KLIK INI │
   └─────────────────────────────────────┘

5. Klik "Accept"

6. Popup closes

7. ✅ Anda akan lihat nama Anda di banner!
   "✅ Logged in as: [Nama Anda]"
```

**Jika berhasil login:**
✅ Banner berubah jadi "Logged in as: John Doe"  
✅ Tombol berubah jadi "Logout Microsoft"

---

### **Test 3: Upload File ke OneDrive**

```
1. Switch ke "Mode: Admin" (klik tombol mode)

2. Scroll ke tabel data

3. Pilih salah satu baris evidence

4. Klik tombol "Upload"

5. Pilih file (PDF, gambar, atau dokumen)
   - Max 10MB
   - Supported: PDF, JPG, PNG, DOCX, XLSX

6. Klik "Open"

7. Loading muncul: "Uploading to OneDrive..."

8. ✅ Success! Notification hijau:
   "File berhasil diupload ke OneDrive: [filename]"
```

---

### **Test 4: Verify di OneDrive Web**

```
1. Buka tab baru: https://onedrive.live.com

2. Login dengan akun yang sama

3. Cari folder: "RBO-Evidence"

4. Buka folder tersebut

5. ✅ File Anda ada di sana!
   Nama file: evidence_1_1634567890123_document.pdf
```

---

### **Test 5: Preview File**

```
Kembali ke aplikasi:

1. Di baris yang tadi upload, klik "Preview"

2. Tab baru terbuka dengan file dari OneDrive

3. ✅ File bisa dibuka!
```

---

## ✅ **CHECKLIST AKHIR**

Pastikan semua berhasil:

- [ ] ✅ Azure app registered
- [ ] ✅ Client ID, Secret, Tenant ID sudah di .env.local
- [ ] ✅ Layout wrapped dengan MicrosoftAuthProvider
- [ ] ✅ Page menggunakan DataTableOneDrive
- [ ] ✅ Server restart tanpa error
- [ ] ✅ Aplikasi buka di http://localhost:3000
- [ ] ✅ Login Microsoft berhasil
- [ ] ✅ Nama user muncul di banner
- [ ] ✅ Upload file berhasil
- [ ] ✅ File muncul di OneDrive web
- [ ] ✅ Preview file berfungsi

**Semua checklist?** 🎉 **CONGRATULATIONS!**

---

## 🎯 **Sekarang Anda Punya:**

✅ **Database**: Supabase PostgreSQL (gratis, cepat)  
✅ **File Storage**: OneDrive 365 (unlimited!)  
✅ **Multi-user**: Bisa diakses banyak orang  
✅ **Cloud Backup**: Auto backup di OneDrive  
✅ **Mobile Access**: Buka file via OneDrive app

**Perfect hybrid setup!** 🚀

---

## 🐛 **Troubleshooting**

### ❌ Login popup tidak muncul

**Solusi:**
```
1. Check browser popup blocker
2. Whitelist localhost:3000
3. Coba browser lain (Chrome recommended)
4. Clear cache & cookies
```

---

### ❌ "AADSTS50011: Redirect URI mismatch"

**Solusi:**
```
1. Azure Portal → Your App → Authentication
2. Pastikan ada: http://localhost:3000
3. Pastikan .env.local juga: http://localhost:3000
4. Restart server: npm run dev
```

---

### ❌ "Unauthorized" atau "Invalid client"

**Solusi:**
```
1. Check .env.local:
   - NEXT_PUBLIC_MICROSOFT_CLIENT_ID (no space, exact)
   - MICROSOFT_CLIENT_SECRET (copy full value)
   - NEXT_PUBLIC_MICROSOFT_TENANT_ID (exact)

2. Restart server setelah edit .env.local

3. Clear browser cache

4. Try login again
```

---

### ❌ Upload gagal "Failed to upload"

**Solusi:**
```
1. Pastikan sudah login Microsoft (lihat banner)

2. Check API permissions di Azure:
   - Files.ReadWrite ✅
   - Files.ReadWrite.All ✅
   - Admin consent granted ✅

3. Check file:
   - Size < 10MB
   - Type: PDF, JPG, PNG, DOCX, XLSX

4. Check console browser (F12) untuk error detail
```

---

### ❌ File tidak muncul di OneDrive web

**Solusi:**
```
1. Refresh halaman OneDrive (F5)

2. Check folder name: "RBO-Evidence" (case sensitive)

3. Login dengan akun yang SAMA

4. Tunggu 10-30 detik (sync delay)
```

---

## 📞 **Butuh Bantuan Lebih?**

**Check dokumentasi:**
- [ONEDRIVE_INTEGRATION.md](ONEDRIVE_INTEGRATION.md) - Full details
- [STORAGE_COMPARISON.md](STORAGE_COMPARISON.md) - Comparison guide

**Masih stuck?**
- Check browser console (F12 → Console tab)
- Screenshot error & tanya!

---

## 🎁 **BONUS: Production Deployment**

Setelah test di local berhasil, deploy ke production:

### **Update Azure Redirect URI**

```
1. Deploy ke Vercel dulu (dapat URL)
   Misal: https://rbo-checker.vercel.app

2. Azure Portal → Your App → Authentication

3. Add platform: Web

4. Redirect URI: https://rbo-checker.vercel.app

5. Save

6. Update Vercel environment variables:
   NEXT_PUBLIC_MICROSOFT_REDIRECT_URI=https://rbo-checker.vercel.app

7. Redeploy Vercel

8. ✅ Production ready!
```

---

## 🎊 **SELAMAT!**

Aplikasi Anda sekarang connected ke OneDrive 365! 🎉

**Features aktif:**
- ✅ Multi-user database (Supabase)
- ✅ Unlimited file storage (OneDrive)
- ✅ Microsoft authentication
- ✅ Cloud backup otomatis
- ✅ Mobile access via OneDrive app

**Happy coding!** 🚀

---

**Setup time:** ~20 menit  
**Difficulty:** ⭐⭐ Medium  
**Status:** PRODUCTION READY ✅
