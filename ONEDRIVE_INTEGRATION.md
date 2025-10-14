# 🔷 Integrasi OneDrive untuk Storage

Panduan lengkap mengintegrasikan OneDrive sebagai penyimpanan data dan file.

## 🎯 **2 Pilihan Implementasi**

### **Opsi 1: OneDrive untuk File Saja** (Recommended - Mudah)
- ✅ Database: Tetap Supabase (gratis, cepat)
- ✅ File storage: OneDrive (unlimited dengan M365)
- ✅ Best of both worlds
- ⏱️ **Setup: 30 menit**

### **Opsi 2: OneDrive Full (Excel + Files)** (Advanced)
- ✅ Database: Excel file di OneDrive
- ✅ File storage: OneDrive  
- ✅ Cocok jika sudah punya M365 subscription
- ⏱️ **Setup: 60 menit**

---

## 📋 **Prasyarat**

- ✅ Akun Microsoft 365 atau OneDrive personal
- ✅ Azure AD app registration (gratis)
- ✅ Dependencies sudah ada di package.json

---

## 🚀 **Opsi 1: Hybrid (Supabase + OneDrive)**

> Database di Supabase, File di OneDrive

### Kenapa Pilih Ini?
- ✅ Gratis untuk database (Supabase free tier)
- ✅ Unlimited storage dengan M365 (1TB-unlimited)
- ✅ Lebih cepat untuk query database
- ✅ File mudah diakses via OneDrive web/mobile

---

## 📝 **Langkah Setup Opsi 1**

### Step 1: Azure AD App Registration (10 menit)

1. **Buka Azure Portal**
   - URL: https://portal.azure.com
   - Login dengan akun Microsoft 365

2. **Register App**
   ```
   Azure Active Directory → App registrations → New registration
   
   Name: RBO Evidence Checker
   Supported account types: Single tenant
   Redirect URI: 
     - Web: http://localhost:3000/api/auth/callback/microsoft
     - (Nanti tambah production URL)
   ```

3. **Get Client ID**
   - Copy "Application (client) ID"
   - Copy "Directory (tenant) ID"

4. **Create Client Secret**
   ```
   Certificates & secrets → New client secret
   Description: OneDrive Access
   Expires: 24 months
   
   → Copy secret VALUE (hanya muncul sekali!)
   ```

5. **Set API Permissions**
   ```
   API permissions → Add a permission → Microsoft Graph
   
   Delegated permissions:
   ✅ Files.ReadWrite
   ✅ Files.ReadWrite.All
   ✅ User.Read
   
   → Grant admin consent (klik tombol)
   ```

### Step 2: Environment Variables (2 menit)

Update `.env.local`:

```bash
# Existing Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...

# New: Microsoft Graph
NEXT_PUBLIC_MICROSOFT_CLIENT_ID=your-client-id
MICROSOFT_CLIENT_SECRET=your-client-secret
NEXT_PUBLIC_MICROSOFT_TENANT_ID=your-tenant-id
NEXT_PUBLIC_MICROSOFT_REDIRECT_URI=http://localhost:3000/api/auth/callback/microsoft

# OneDrive settings
ONEDRIVE_FOLDER_PATH=/RBO-Evidence
```

### Step 3: Install Code (Already done! ✅)

Dependencies sudah ada:
```json
{
  "@azure/msal-browser": "^4.24.1",
  "@microsoft/microsoft-graph-client": "^3.0.7"
}
```

---

## 💻 **Implementation Opsi 1**

Saya akan buatkan:
1. Microsoft Auth provider
2. OneDrive upload service
3. Hybrid component (Supabase DB + OneDrive Files)

---

## 🎨 **Opsi 2: Full OneDrive (Excel as Database)**

> Semua data di OneDrive (Excel + Files)

### Kenapa Pilih Ini?
- ✅ Semua data di satu tempat (OneDrive)
- ✅ Bisa edit Excel langsung via OneDrive
- ✅ Familiar dengan Excel
- ✅ Tidak perlu Supabase

### Kekurangan
- ⚠️ Lebih lambat untuk query
- ⚠️ Concurrent edit Excel tricky
- ⚠️ Max 1000 rows realistic (Excel limitations)

### How It Works
```
1. Create Excel file: evidence-data.xlsx di OneDrive
2. Sheet 1: Evidence data
3. Sheet 2: Kriteria configs
4. Folder: /RBO-Evidence/files/ untuk file bukti

App → Microsoft Graph API → OneDrive Excel
```

---

## ⚖️ **Perbandingan**

| Aspek | Opsi 1 (Hybrid) | Opsi 2 (Full OneDrive) |
|-------|-----------------|------------------------|
| **Database** | Supabase PostgreSQL | Excel di OneDrive |
| **File Storage** | OneDrive | OneDrive |
| **Speed** | ⚡ Sangat cepat | 🐢 Lebih lambat |
| **Setup** | Medium | Easy |
| **Cost** | Gratis (Supabase free) | Gratis (M365) |
| **Scalability** | 100K+ records | ~1000 records |
| **Multi-user** | ✅ Excellent | ⚠️ OK (Excel lock) |
| **Offline Access** | ❌ | ✅ (OneDrive sync) |
| **Excel Edit** | Export/Import | ✅ Direct edit |
| **Backup** | Auto (Supabase) | Auto (OneDrive) |

---

## 💡 **Rekomendasi Saya**

### Jika Anda...

**Punya M365 Business dengan unlimited storage:**
→ **Opsi 1** (Hybrid) - Best performance, unlimited files

**Ingin semua di Excel dan OneDrive:**
→ **Opsi 2** (Full OneDrive) - Simple, familiar

**Tim kecil (<10 orang), data sedang (<1000 rows):**
→ **Opsi 2** - Mudah manage

**Tim besar (>10 orang), data banyak (>1000 rows):**
→ **Opsi 1** - Lebih scalable

**Budget gratis tapi butuh unlimited files:**
→ **Opsi 1** - Supabase DB gratis, OneDrive untuk files

---

## 🔧 **Architecture**

### Opsi 1: Hybrid
```
Frontend (Next.js)
    ↓
    ├─→ Supabase (Database, Kriteria Config)
    └─→ OneDrive via Graph API (Files only)
    
User uploads file → OneDrive → URL saved to Supabase
```

### Opsi 2: Full OneDrive
```
Frontend (Next.js)
    ↓
OneDrive via Graph API
    ├─→ evidence-data.xlsx (Database)
    └─→ /files/ folder (File storage)
    
User uploads file → OneDrive folder
User edits data → Update Excel via API
```

---

## 📊 **Limits & Quotas**

### OneDrive Personal
- Storage: 5 GB free, 100 GB ($1.99/mo)
- File size: Max 250 GB per file
- API calls: 10,000 calls/10 min per user

### OneDrive Business (M365)
- Storage: 1 TB - Unlimited (depends on plan)
- File size: Max 250 GB per file
- API calls: Same as personal

### Microsoft Graph API
- Rate limit: Very generous
- Throttling: Rare for normal usage
- Free tier: ✅ Yes (with app registration)

---

## 🔐 **Security**

### Auth Flow
```
1. User clicks "Login with Microsoft"
2. Redirect to Microsoft login
3. User authorizes app
4. Get access token
5. Use token for Graph API calls
6. Token expires → auto-refresh
```

### Data Security
- ✅ OAuth 2.0 authentication
- ✅ Encrypted in transit (HTTPS)
- ✅ Encrypted at rest (OneDrive default)
- ✅ Access token in memory only
- ✅ User-specific data access

---

## 🚦 **Next Steps**

Pilih opsi Anda:

### Pilih Opsi 1 (Hybrid)?
→ Saya akan buatkan kode untuk:
- Microsoft authentication
- OneDrive file upload/download service
- Update component untuk hybrid mode

### Pilih Opsi 2 (Full OneDrive)?
→ Saya akan buatkan kode untuk:
- Excel-based database via Graph API
- CRUD operations on Excel
- File management di OneDrive

**Mau pilih yang mana?** Kasih tahu saya dan saya akan implementasikan! 🚀

---

## 📚 **Resources**

- [Microsoft Graph API Docs](https://docs.microsoft.com/graph)
- [OneDrive API Reference](https://docs.microsoft.com/graph/onedrive-concept-overview)
- [MSAL.js Documentation](https://github.com/AzureAD/microsoft-authentication-library-for-js)
- [Excel API via Graph](https://docs.microsoft.com/graph/api/resources/excel)

---

## 🐛 **Common Issues**

### "Unauthorized" Error
- ✅ Check API permissions granted
- ✅ Admin consent required for tenant
- ✅ Token expired → re-login

### "File not found"
- ✅ Check folder path correct
- ✅ User has access to OneDrive
- ✅ File created in correct location

### Slow Excel Operations
- ✅ Use batch operations
- ✅ Limit rows to <5000
- ✅ Consider switching to Opsi 1

---

**Siap implementasi?** Pilih opsi Anda dan saya langsung buatkan kodenya! 😊
