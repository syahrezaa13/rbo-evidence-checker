# ⚡ OneDrive Quick Start - 20 Menit

Setup OneDrive integration dalam 20 menit!

## 🎯 **Yang Akan Dicapai**

✅ Login dengan akun Microsoft  
✅ Upload file bukti ke OneDrive  
✅ Database tetap di Supabase (cepat)  
✅ File storage unlimited (dengan M365)

---

## 📋 **3 Langkah Setup**

### **STEP 1: Azure App Registration** (10 menit)

#### 1.1 Buka Azure Portal
```
URL: https://portal.azure.com
Login: Gunakan akun Microsoft 365 Anda
```

#### 1.2 Register App
```
1. Cari "Azure Active Directory" atau "Microsoft Entra ID"
2. Klik "App registrations" di sidebar
3. Klik "+ New registration"

Form isian:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Name: RBO Evidence Checker
Supported account types: 
  ● Accounts in this organizational directory only (Single tenant)
Redirect URI:
  Platform: Web
  URL: http://localhost:3000
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. Klik "Register"
```

#### 1.3 Copy Credentials (PENTING!)
```
Setelah register, Anda akan lihat Overview page:

📋 COPY INI:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Application (client) ID: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
Directory (tenant) ID:   xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

💡 Simpan di notepad!
```

#### 1.4 Create Client Secret
```
1. Klik "Certificates & secrets" di sidebar kiri
2. Klik tab "Client secrets"
3. Klik "+ New client secret"

Form:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Description: OneDrive Access
Expires: 24 months (recommended)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. Klik "Add"
5. ⚠️ SEGERA COPY "Value" (bukan "Secret ID"!)
   
   Secret value: xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   
   ⚠️ INI HANYA MUNCUL SEKALI! Simpan sekarang!
```

#### 1.5 Set API Permissions
```
1. Klik "API permissions" di sidebar
2. Klik "+ Add a permission"
3. Pilih "Microsoft Graph"
4. Pilih "Delegated permissions"
5. Cari dan centang:
   ☑ Files.ReadWrite
   ☑ Files.ReadWrite.All
   ☑ User.Read
6. Klik "Add permissions"

7. ⚠️ PENTING: Klik "Grant admin consent for [Your Org]"
   (Jika tidak ada tombol ini, skip - nanti akan popup consent)
```

---

### **STEP 2: Update Environment** (2 menit)

#### 2.1 Edit `.env.local`

Buka file `.env.local` dan tambahkan:

```bash
# Existing Supabase config (jangan hapus!)
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...

# NEW: Microsoft OneDrive
NEXT_PUBLIC_MICROSOFT_CLIENT_ID=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
MICROSOFT_CLIENT_SECRET=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
NEXT_PUBLIC_MICROSOFT_TENANT_ID=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
NEXT_PUBLIC_MICROSOFT_REDIRECT_URI=http://localhost:3000

# OneDrive folder name
ONEDRIVE_FOLDER_PATH=/RBO-Evidence
```

**Ganti dengan nilai asli dari Azure Portal!**

---

### **STEP 3: Enable OneDrive Mode** (5 menit)

#### 3.1 Update Layout (Wrap with Auth Provider)

Edit `src/app/layout.tsx`:

```typescript
import { MicrosoftAuthProvider } from '@/components/MicrosoftAuthProvider';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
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

#### 3.2 Update Page (Use OneDrive Component)

Edit `src/app/page.tsx`:

```typescript
import DataTableOneDrive from '@/components/DataTableOneDrive';

export default function Home() {
  return (
    <main className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">
        Evidence Checker - OneDrive Mode
      </h1>
      <DataTableOneDrive />
    </main>
  );
}
```

#### 3.3 Restart Server

```bash
# Stop server (Ctrl+C)

# Start again
npm run dev

# Buka http://localhost:3000
```

---

## ✅ **TEST OneDrive Integration**

### Test 1: Login Microsoft

```
1. Buka http://localhost:3000
2. Klik tombol "🔐 Login with Microsoft"
3. Popup window muncul
4. Login dengan akun Microsoft 365
5. Accept permissions
6. ✅ Lihat nama Anda di header!
```

### Test 2: Upload File ke OneDrive

```
1. Switch ke mode Admin
2. Pilih baris evidence
3. Klik "Upload"
4. Pilih file (PDF/gambar/dokumen)
5. ⏳ Wait... "Uploading to OneDrive..."
6. ✅ Success! File tersimpan di OneDrive
```

### Test 3: Verify di OneDrive

```
1. Buka https://onedrive.live.com
2. Lihat folder "RBO-Evidence"
3. ✅ File Anda ada di sana!
```

---

## 🔍 **Troubleshooting**

### ❌ "MSAL not initialized"
**Fix:**
```bash
# Pastikan env variables benar
cat .env.local | grep MICROSOFT

# Restart server
npm run dev
```

### ❌ "Unauthorized" / "Admin consent required"
**Fix:**
```
1. Buka Azure Portal
2. App registrations → Your app
3. API permissions
4. Klik "Grant admin consent"
```

### ❌ Login popup tidak muncul
**Fix:**
```
- Check browser popup blocker
- Coba browser lain (Chrome recommended)
- Clear cache dan cookies
```

### ❌ "Invalid redirect URI"
**Fix:**
```
1. Azure Portal → App registrations → Your app
2. Klik "Authentication"
3. Pastikan ada: http://localhost:3000
4. Save
```

### ❌ Upload gagal / "Failed to upload"
**Fix:**
```
1. Pastikan sudah login Microsoft
2. Check API permissions (Files.ReadWrite granted)
3. Check file size < 10MB
4. Check file type supported
```

---

## 📊 **Verifikasi Berhasil**

Checklist:

- [ ] Azure app registered ✅
- [ ] Environment variables set ✅
- [ ] Server restart ✅
- [ ] Login Microsoft berhasil ✅
- [ ] Upload file ke OneDrive berhasil ✅
- [ ] File muncul di OneDrive web ✅
- [ ] Data masih tersimpan di Supabase ✅

**Semua ✅?** Congratulations! OneDrive integration aktif! 🎉

---

## 🎁 **Bonus: Production Deployment**

### Update Azure Redirect URI untuk Production

Setelah deploy ke Vercel:

```
1. Azure Portal → Your app → Authentication
2. Add platform: Web
3. Redirect URI: https://your-app.vercel.app
4. Save

5. Update .env di Vercel:
   NEXT_PUBLIC_MICROSOFT_REDIRECT_URI=https://your-app.vercel.app
6. Redeploy
```

---

## 📚 **Arsitektur Hybrid**

```
┌─────────────┐
│   Browser   │
└──────┬──────┘
       │
       ├──────────────┐
       │              │
       ▼              ▼
┌─────────────┐  ┌──────────────┐
│  Supabase   │  │   OneDrive   │
│  (Database) │  │ (File Store) │
└─────────────┘  └──────────────┘
      │                  │
      ▼                  ▼
  - Evidence         - File bukti
  - Configs          - Unlimited storage
  - Fast queries     - M365 integration
```

**Best of both worlds!** ✨

---

## 🚀 **Next Steps**

Sekarang Anda bisa:

1. ✅ **Upload unlimited files** ke OneDrive
2. ✅ **Share OneDrive links** dengan team
3. ✅ **Access files via OneDrive mobile app**
4. ✅ **Query database tetap cepat** (Supabase)
5. ✅ **Backup otomatis** (OneDrive version history)

### Want More?

- 📖 Read [ONEDRIVE_INTEGRATION.md](ONEDRIVE_INTEGRATION.md) untuk detail
- 🔄 Add real-time OneDrive sync
- 👥 Multi-tenant dengan SharePoint
- 📱 Mobile app dengan OneDrive SDK

---

**Total Time: ~20 menit**  
**Difficulty: ⭐⭐ Medium**  
**Status: PRODUCTION-READY** ✅

---

**Need help?** Check troubleshooting section atau tanya di discussion! 💬
