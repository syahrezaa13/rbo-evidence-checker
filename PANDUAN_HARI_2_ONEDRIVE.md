# 📅 HARI 2: Setup OneDrive Integration

**Prasyarat:** Hari 1 sudah selesai (aplikasi jalan!)

**Target:** Upload file ke OneDrive 365 Anda dalam 30 menit

**Yang Anda butuhkan:**
- Aplikasi sudah jalan (dari Hari 1) ✅
- Akun Microsoft 365 (sudah punya!) ✅
- Browser

---

## 🔷 **BAGIAN A: Azure App Registration** (15 menit)

**PENTING:** Ini GRATIS! Tidak perlu Azure subscription berbayar!

### **Step 1: Buka Azure Portal**

1. **Buka browser:** https://portal.azure.com

2. **Login dengan akun Microsoft 365 Anda**
   ```
   Email: [akun M365 Anda]
   Password: [password M365 Anda]
   ```

3. **Jika pertama kali ke Azure Portal:**
   ```
   Mungkin ada welcome screen → Klik "Skip" atau "Maybe later"
   ```

4. **✅ Anda masuk ke Azure Portal!**

---

### **Step 2: Cari App Registrations**

**Di Azure Portal:**

1. **Klik search bar** (di atas, tengah)
   ```
   ┌─────────────────────────────────┐
   │ 🔍 Search resources, services.. │
   └─────────────────────────────────┘
   ```

2. **Ketik:** `app registrations`

3. **Klik hasil:** "App registrations" (icon: 📱)

4. **✅ Halaman App registrations terbuka!**

---

### **Step 3: Create New Registration**

1. **Klik tombol:** `+ New registration` (atas)

2. **Form muncul, isi seperti ini:**

   **Name:**
   ```
   RBO Evidence Checker
   ```

   **Supported account types:** (pilih radio button)
   ```
   ○ Accounts in any organizational directory (Any Azure AD - Multitenant)
   ● Accounts in this organizational directory only (Single tenant) ← PILIH INI!
   ○ Accounts in any organizational directory... and personal Microsoft accounts
   ```

   **Redirect URI:**
   ```
   Platform: [Web ▼]
   
   URI: http://localhost:3000
   ```

3. **Klik tombol:** `Register` (bawah)

4. **Tunggu 3-5 detik...**

5. **✅ App registered! Overview page muncul**

---

### **Step 4: Copy Application IDs**

**Di Overview page, Anda akan lihat:**

```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃ RBO Evidence Checker                  ┃
┃ ───────────────────────────────────   ┃
┃                                       ┃
┃ Essentials                            ┃
┃                                       ┃
┃ Application (client) ID               ┃
┃ ┌───────────────────────────────────┐ ┃
┃ │ 12345678-1234-1234-1234-1234567890│ ┃ ← COPY INI!
┃ └───────────────────────────────────┘ ┃
┃                                       ┃
┃ Directory (tenant) ID                 ┃
┃ ┌───────────────────────────────────┐ ┃
┃ │ 98765432-4321-4321-4321-0987654321│ ┃ ← COPY INI JUGA!
┃ └───────────────────────────────────┘ ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
```

**Cara copy:**
1. Klik icon 📋 (copy) di sebelah kanan nilai
2. Paste di Notepad

**💾 Buka Notepad, paste 2 values:**
```
Application (client) ID: 12345678-1234-1234-1234-123456789abc
Directory (tenant) ID: 98765432-4321-4321-4321-0987654321ab
```

---

### **Step 5: Create Client Secret**

**Masih di halaman yang sama:**

1. **Di sidebar KIRI, klik:** `Certificates & secrets`

2. **Klik tab:** `Client secrets` (sudah default)

3. **Klik tombol:** `+ New client secret`

4. **Form popup muncul:**

   **Description:**
   ```
   OneDrive Access
   ```

   **Expires:**
   ```
   ○ 3 months
   ○ 6 months
   ● 24 months (730 days) ← PILIH INI!
   ○ Custom
   ```

5. **Klik:** `Add`

6. **⚠️ SUPER PENTING!**

   **Secret muncul seperti ini:**
   ```
   ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
   ┃ Client secrets                     ┃
   ┃ ──────────────────────────────     ┃
   ┃                                    ┃
   ┃ Description │ Value │ Expires      ┃
   ┃ ──────────────────────────────     ┃
   ┃ OneDrive... │ [Copy]│ 10/14/2026   ┃
   ┃             │   ↑                  ┃
   ┃             │ KLIK INI SEKARANG!   ┃
   ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
   ```

7. **Klik icon 📋 di kolom "Value"**

8. **⚠️ INI HANYA MUNCUL SEKALI!**
   
   Value seperti: `abc~DEF123xyz-456...`

9. **💾 Paste di Notepad!**

**Notepad Anda sekarang punya 3 values:**
```
Application (client) ID: 12345678-1234-1234-1234-123456789abc
Directory (tenant) ID: 98765432-4321-4321-4321-0987654321ab
Client Secret: abc~DEF123xyz-456GHI789...
```

**💾 SAVE Notepad! Jangan close!**

---

### **Step 6: Set API Permissions**

1. **Di sidebar kiri, klik:** `API permissions`

2. **Anda akan lihat:**
   ```
   ✓ User.Read (sudah ada, default)
   ```

3. **Klik tombol:** `+ Add a permission`

4. **Panel slide muncul, klik:** `Microsoft Graph`

5. **Klik:** `Delegated permissions`

6. **Di search box, ketik:** `Files`

7. **Expand:** `Files (2)` (klik panah)

8. **Centang 2 permissions ini:**
   ```
   ☑ Files.ReadWrite
   ☑ Files.ReadWrite.All
   ```

9. **Klik tombol:** `Add permissions` (bawah)

10. **✅ Permissions added!**

**Hasil akhir di API permissions page:**
```
✓ User.Read
✓ Files.ReadWrite
✓ Files.ReadWrite.All
```

---

### **Step 7: Grant Admin Consent** (Jika Ada)

**Cari tombol ini:**
```
┌──────────────────────────────────────┐
│ ✅ Grant admin consent for [Org]     │
└──────────────────────────────────────┘
```

**Jika ada tombol:**
1. Klik tombol
2. Popup: "Are you sure?" → Klik `Yes`
3. ✅ Status berubah jadi "Granted for..."

**Jika TIDAK ada tombol:**
- OK! Consent akan diminta saat login nanti
- User tinggal klik "Accept"

---

### **✅ Azure Portal DONE!**

**Check Notepad, Anda punya 3 values:**
```
Application (client) ID: xxxxx
Directory (tenant) ID: xxxxx
Client Secret: xxxxx
```

---

## ⚙️ **BAGIAN B: Update Environment** (5 menit)

### **Step 1: Buka VS Code**

1. **Buka VS Code** (dari kemarin)

2. **Project masih terbuka** (jika tidak, File → Open Folder)

3. **Klik file:** `.env.local` (di sidebar)

---

### **Step 2: Edit .env.local**

**File `.env.local` sekarang isinya:**
```bash
# Supabase Configuration (dari kemarin)
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...

# OneDrive - Kosongkan dulu
NEXT_PUBLIC_MICROSOFT_CLIENT_ID=
MICROSOFT_CLIENT_SECRET=
NEXT_PUBLIC_MICROSOFT_TENANT_ID=
NEXT_PUBLIC_MICROSOFT_REDIRECT_URI=http://localhost:3000
ONEDRIVE_FOLDER_PATH=/RBO-Evidence
```

**Edit bagian OneDrive (baris 5-9):**

**SEBELUM:**
```bash
NEXT_PUBLIC_MICROSOFT_CLIENT_ID=
MICROSOFT_CLIENT_SECRET=
NEXT_PUBLIC_MICROSOFT_TENANT_ID=
```

**SESUDAH (paste values dari Notepad):**
```bash
NEXT_PUBLIC_MICROSOFT_CLIENT_ID=12345678-1234-1234-1234-123456789abc
MICROSOFT_CLIENT_SECRET=abc~DEF123xyz-456GHI789...
NEXT_PUBLIC_MICROSOFT_TENANT_ID=98765432-4321-4321-4321-0987654321ab
```

**⚠️ GANTI dengan nilai ASLI dari Azure Anda!**

**Hasil akhir contoh:**
```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://abcdefg.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# OneDrive Configuration
NEXT_PUBLIC_MICROSOFT_CLIENT_ID=12345678-1234-1234-1234-123456789abc
MICROSOFT_CLIENT_SECRET=abc~DEF123xyz-456GHI789...
NEXT_PUBLIC_MICROSOFT_TENANT_ID=98765432-4321-4321-4321-0987654321ab
NEXT_PUBLIC_MICROSOFT_REDIRECT_URI=http://localhost:3000
ONEDRIVE_FOLDER_PATH=/RBO-Evidence
```

**💾 Save file!** (Ctrl+S)

---

## 🔧 **BAGIAN C: Enable OneDrive Component** (5 menit)

### **Step 1: Edit Layout**

**Di VS Code:**

1. **Buka file:** `src/app/layout.tsx`

2. **Cari baris import** (sekitar baris 1-5)

3. **Tambahkan import BARU setelah existing imports:**

```typescript
import { MicrosoftAuthProvider } from '@/components/MicrosoftAuthProvider';
```

**Contoh lengkap:**
```typescript
import type { Metadata } from "next";
import { Inter, Roboto_Mono } from "next/font/google";
import "./globals.css";
import { MicrosoftAuthProvider } from '@/components/MicrosoftAuthProvider'; // ← BARIS BARU!
```

4. **Scroll ke bawah, cari `return` statement** (sekitar baris 20-30)

5. **Wrap `{children}` dengan provider:**

**SEBELUM:**
```typescript
return (
  <html lang="id">
    <body className={`${inter.variable} ${robotoMono.variable} antialiased`}>
      {children}
    </body>
  </html>
);
```

**SESUDAH:**
```typescript
return (
  <html lang="id">
    <body className={`${inter.variable} ${robotoMono.variable} antialiased`}>
      <MicrosoftAuthProvider>
        {children}
      </MicrosoftAuthProvider>
    </body>
  </html>
);
```

**💾 Save file!**

---

### **Step 2: Edit Page**

**Di VS Code:**

1. **Buka file:** `src/app/page.tsx`

2. **Ganti import DataTable:**

**SEBELUM:**
```typescript
import DataTableDB from '@/components/DataTableDB';
```

**SESUDAH:**
```typescript
import DataTableOneDrive from '@/components/DataTableOneDrive';
```

3. **Ganti component usage:**

**SEBELUM:**
```typescript
<DataTableDB />
```

**SESUDAH:**
```typescript
<DataTableOneDrive />
```

**Contoh lengkap file `page.tsx`:**
```typescript
import DataTableOneDrive from '@/components/DataTableOneDrive';

export default function Home() {
  return (
    <main className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">
        Evidence Checker - OneDrive Mode
      </h1>
      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
        <p className="text-sm text-blue-700">
          💾 <strong>OneDrive Active!</strong> Files akan tersimpan di OneDrive Anda.
        </p>
      </div>
      <DataTableOneDrive />
    </main>
  );
}
```

**💾 Save file!**

---

### **Step 3: Restart Server**

**Di terminal VS Code:**

1. **Stop server** (tekan `Ctrl+C`)

2. **Confirm:** `Terminate batch job? (Y/N)` → ketik `Y` → Enter

3. **Start lagi:**
   ```bash
   npm run dev
   ```

4. **✅ Tunggu:** "Ready in 2.1s"

---

## 🧪 **BAGIAN D: TEST OneDrive!** (5 menit)

### **Test 1: Buka Aplikasi**

**Buka browser:** http://localhost:3000

**Anda akan lihat:**
```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃ Evidence Checker - OneDrive Mode┃
┃                                 ┃
┃ 💾 OneDrive Active!             ┃
┃ ⚠️ Login diperlukan...          ┃
┃                                 ┃
┃ [🔐 Login with Microsoft]       ┃ ← TOMBOL BARU!
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
```

---

### **Test 2: Login Microsoft**

1. **Klik tombol:** `🔐 Login with Microsoft`

2. **Popup window muncul** (Microsoft login)

   **Jika popup TIDAK muncul:**
   - Check popup blocker
   - Allow popup untuk localhost
   - Coba lagi

3. **Login dengan akun Microsoft 365 Anda**
   ```
   Email: [akun M365]
   Password: [password M365]
   Next → Sign in
   ```

4. **Permission request muncul:**
   ```
   ┌─────────────────────────────────┐
   │ RBO Evidence Checker wants to: │
   │                                 │
   │ ☑ Sign you in and read profile │
   │ ☑ Have full access to your     │
   │   files                         │
   │                                 │
   │ [Cancel]  [Accept] ←─── KLIK!  │
   └─────────────────────────────────┘
   ```

5. **Klik:** `Accept`

6. **Popup closes**

7. **✅ Banner berubah:**
   ```
   💾 OneDrive Active!
   ✅ Logged in as: [Nama Anda]
   ```

**🎉 LOGIN SUCCESS!**

---

### **Test 3: Upload File ke OneDrive**

1. **Switch ke Mode Admin** (klik tombol mode)

2. **Scroll ke tabel data**

3. **Pilih baris pertama** (Indikator 1, Kriteria A, Proses 1)

4. **Klik tombol:** `Upload`

5. **File picker muncul, pilih file:**
   - PDF (< 10MB)
   - atau Gambar (JPG/PNG)
   - atau Dokumen (DOCX/XLSX)

6. **Klik:** `Open`

7. **Loading muncul:**
   ```
   ⏳ Uploading to OneDrive... 50%
   ```

8. **✅ Success! Notification hijau:**
   ```
   ✓ File berhasil diupload ke OneDrive: document.pdf
   ```

**🎉 UPLOAD SUCCESS!**

---

### **Test 4: Verify di OneDrive Web**

1. **Buka tab baru:** https://onedrive.live.com

2. **Login** (akun yang sama)

3. **Cari folder:** `RBO-Evidence`

4. **Klik folder**

5. **✅ File Anda ada di sana!**
   ```
   📄 evidence_1_1634567890123_document.pdf
   ```

**🎊 ONEDRIVE INTEGRATION SUCCESS!**

---

### **Test 5: Preview File**

**Kembali ke aplikasi:**

1. **Di baris yang tadi upload**

2. **Klik tombol:** `Preview`

3. **Tab baru terbuka**

4. **✅ File dari OneDrive terbuka!**

---

## ✅ **CHECKLIST HARI 2**

**Centang semua ini:**

### **A. Azure Setup**
- [ ] Azure Portal login sukses
- [ ] App "RBO Evidence Checker" registered
- [ ] Application (client) ID copied
- [ ] Directory (tenant) ID copied
- [ ] Client Secret created & copied
- [ ] API permissions added (3 permissions)
- [ ] Admin consent granted (jika ada tombol)

### **B. Environment Update**
- [ ] `.env.local` edited
- [ ] 3 Azure credentials pasted
- [ ] File saved

### **C. Code Changes**
- [ ] `layout.tsx` updated (MicrosoftAuthProvider)
- [ ] `page.tsx` updated (DataTableOneDrive)
- [ ] Files saved
- [ ] Server restarted

### **D. Testing**
- [ ] Aplikasi buka dengan OneDrive banner
- [ ] Login Microsoft berhasil
- [ ] Nama user muncul di banner
- [ ] Upload file berhasil
- [ ] Notification success muncul
- [ ] File ada di OneDrive web
- [ ] Preview file berfungsi

---

## 🎯 **JIKA SEMUA ✅**

**SELAMAT!** 🎉🎊

Aplikasi Anda sekarang punya:
- ✅ **Database:** Supabase PostgreSQL (gratis, cepat)
- ✅ **File Storage:** OneDrive 365 (unlimited!)
- ✅ **Multi-user:** Semua orang bisa akses
- ✅ **Cloud Backup:** Auto backup di OneDrive
- ✅ **Mobile Access:** Buka file via OneDrive app

**Perfect hybrid setup!** 🚀

---

## 📅 **NEXT STEPS (Optional)**

### **Hari 3: Deploy ke Production**

Deploy ke Vercel untuk akses online:
1. Push code ke GitHub
2. Deploy ke Vercel
3. Update Azure redirect URI
4. Share URL ke team!

**Panduan:** Lihat file `DEPLOYMENT.md`

---

## 🐛 **TROUBLESHOOTING**

### **❌ "AADSTS50011: Redirect URI mismatch"**

**Solusi:**
```
1. Azure Portal → Your app → Authentication
2. Pastikan ada: http://localhost:3000
3. .env.local juga: http://localhost:3000
4. Restart server
```

---

### **❌ Login popup tidak muncul**

**Solusi:**
```
1. Check browser popup blocker
2. Allow popup untuk localhost:3000
3. Coba browser lain (Chrome recommended)
4. Clear cache & cookies
```

---

### **❌ "Invalid client" atau "Unauthorized"**

**Solusi:**
```
1. Check .env.local:
   - Client ID exact (no space)
   - Secret exact (full string)
   - Tenant ID exact

2. Restart server setelah edit .env.local

3. Clear browser cache
```

---

### **❌ Upload gagal "Failed to upload"**

**Solusi:**
```
1. Pastikan sudah login (lihat banner)

2. Check API permissions di Azure:
   ✓ Files.ReadWrite
   ✓ Files.ReadWrite.All
   ✓ User.Read

3. File < 10MB

4. Browser console (F12) → lihat error detail
```

---

### **❌ File tidak muncul di OneDrive web**

**Solusi:**
```
1. Refresh halaman OneDrive (F5)
2. Tunggu 10-30 detik (sync delay)
3. Login dengan akun yang SAMA
4. Check folder name: "RBO-Evidence" (exact)
```

---

## 📞 **BUTUH BANTUAN?**

**Screenshot & tanya:**
- Error message apa
- Di step mana stuck
- Browser console (F12 → Console)

Saya siap bantu! 😊

---

**Total waktu Hari 2:** ~30 menit
**Difficulty:** ⭐⭐ Medium
**Status:** PRODUCTION READY ✅

---

🎉 **CONGRATULATIONS!** 🎉

Aplikasi Anda sekarang LENGKAP dengan OneDrive integration!
