# 💰 KhadaFinance - Personal Finance Manager

<div align="center">
  <img src="screenshot-tampilan.png" alt="KhadaFinance Dashboard" width="100%">
  
  <p align="center">
    <strong>Aplikasi manajemen keuangan modern yang membantu Anda mengelola keuangan dengan mudah dan efektif</strong>
  </p>

  <p align="center">
    <a href="#-fitur-utama">Fitur</a> •
    <a href="#-teknologi">Teknologi</a> •
    <a href="#-instalasi">Instalasi</a> •
    <a href="#-penggunaan">Penggunaan</a> •
    <a href="#-database">Database</a>
  </p>
</div>

---

## 🎯 MODE DEMO

> **Aplikasi ini sekarang berjalan dalam MODE DEMO dengan data statis untuk keperluan presentasi dan testing.**

### Fitur Demo:
- ✅ **Tidak perlu database** - Semua data menggunakan mock data statis
- ✅ **Tidak perlu autentikasi** - Langsung akses ke dashboard
- ✅ **Data sample lengkap** - Transaksi, kategori, akun, dan budget sudah tersedia
- ✅ **Interaktif** - Bisa menambah, edit, dan hapus data (tersimpan di memory)
- ✅ **Export laporan** - Fitur export CSV tetap berfungsi
- ⚠️ **Data tidak persisten** - Refresh halaman akan reset data ke kondisi awal

### Cara Menjalankan Demo:
```bash
npm install
npm run dev
```
Buka browser di `http://localhost:3000` dan aplikasi langsung siap digunakan!

### Kembali ke Mode Production:
Jika ingin menggunakan database Supabase yang sebenarnya, lihat commit sebelumnya atau checkout branch `production`.

---

## ✨ Fitur Utama

### 📊 Dashboard Interaktif
- **Ringkasan Keuangan Real-time** - Lihat total saldo, pemasukan, dan pengeluaran dalam satu tampilan
- **Grafik Visual** - Visualisasi data keuangan dengan chart yang mudah dipahami
- **Transaksi Terbaru** - Pantau transaksi terbaru Anda dengan cepat

### 💳 Manajemen Transaksi
- **Catat Transaksi** - Tambah, edit, dan hapus transaksi dengan mudah
- **Kategori Fleksibel** - Organisir transaksi berdasarkan kategori custom
- **Filter & Pencarian** - Temukan transaksi spesifik dengan cepat
- **Multi-Akun** - Kelola berbagai akun (Cash, Bank, E-Wallet)

### 📈 Budget & Laporan
- **Budget Planning** - Tetapkan budget bulanan per kategori
- **Tracking Progress** - Monitor penggunaan budget secara real-time
- **Laporan Lengkap** - Analisis pengeluaran dengan laporan detail
- **Export Data** - Ekspor data untuk analisis lebih lanjut

### 👤 Manajemen Profil
- **Profil User** - Kelola informasi akun Anda
- **Keamanan** - Ubah password dengan mudah
- **Personalisasi** - Sesuaikan pengalaman Anda
- **Ucapan Dinamis** - Selamat pagi/siang/malam berdasarkan waktu

### 🎨 UI/UX Modern
- **Desain Responsif** - Tampilan optimal di desktop, tablet, dan mobile
- **Login Page Modern** - Gradient background dengan efek circular blur
- **Animasi Smooth** - Transisi dan interaksi yang halus
- **Tema Warna Konsisten** - Palet warna teal yang modern dan profesional
- **Mobile Optimized** - Header yang efisien dan sidebar yang smooth

---

## 🛠 Teknologi

### Frontend
- **[Next.js 14](https://nextjs.org/)** - React framework dengan App Router
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Lucide Icons](https://lucide.dev/)** - Beautiful & consistent icons
- **[Heroicons](https://heroicons.com/)** - UI icons
- **[Recharts](https://recharts.org/)** - Charting library

### Backend & Database
- **[Supabase](https://supabase.com/)** - Backend as a Service
  - PostgreSQL Database
  - Authentication
  - Row Level Security (RLS)
  - Real-time subscriptions

### State Management & Forms
- **React Hooks** - useState, useEffect, useContext
- **Client Components** - Interactive UI components

---

## 📦 Instalasi

### Prerequisites
- Node.js 18+ 
- npm atau yarn
- Akun Supabase

### Langkah Instalasi

1. **Clone Repository**
   ```bash
   git clone https://github.com/yourusername/khadfinance.git
   cd khadfinance
   ```

2. **Install Dependencies**
   ```bash
   npm install
   # atau
   yarn install
   ```

3. **Setup Environment Variables**
   
   Buat file `.env.local` di root project:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Setup Database**
   
   Jalankan SQL schema di Supabase SQL Editor:
   - Buka Supabase Dashboard → SQL Editor
   - Copy isi file `supabase-schema.sql`
   - Paste dan jalankan

   Untuk menambahkan tabel profiles (opsional):
   - Copy isi file `add-profiles-table.sql`
   - Paste dan jalankan di SQL Editor
   
   Lihat panduan lengkap di `DATABASE-MIGRATION.md`

5. **Run Development Server**
   ```bash
   npm run dev
   # atau
   yarn dev
   ```

6. **Buka Browser**
   ```
   http://localhost:3000
   ```

---

## 🚀 Penggunaan

### 1. Registrasi & Login
- Buka halaman `/register` untuk membuat akun baru
- Login di halaman `/login` dengan kredensial Anda
- Sistem akan otomatis redirect ke dashboard

### 2. Setup Awal
- **Buat Kategori** - Tambahkan kategori pemasukan dan pengeluaran
- **Tambah Akun** - Setup akun keuangan (Cash, Bank, E-Wallet)
- **Set Budget** - Tetapkan budget bulanan untuk setiap kategori

### 3. Catat Transaksi
- Klik "Tambah Transaksi" di dashboard atau halaman transaksi
- Pilih tipe (Pemasukan/Pengeluaran)
- Isi detail: jumlah, kategori, akun, tanggal, dan catatan
- Simpan transaksi

### 4. Monitor Keuangan
- **Dashboard** - Lihat ringkasan dan grafik
- **Transaksi** - Filter dan cari transaksi
- **Budget** - Cek progress budget bulanan
- **Laporan** - Analisis pengeluaran per periode

### 5. Kelola Profil
- Klik avatar di header
- Pilih "Kelola Akun"
- Update nama, email, atau password

---

## 🗄 Database Schema

### Tables

#### `profiles`
```sql
- id (UUID, PK) - References auth.users
- name (TEXT) - User display name
- avatar_url (TEXT) - Avatar URL
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

#### `categories`
```sql
- id (UUID, PK)
- user_id (UUID, FK)
- name (TEXT)
- type (TEXT) - 'income' | 'expense'
- color (TEXT)
- icon (TEXT)
- created_at (TIMESTAMP)
```

#### `accounts`
```sql
- id (UUID, PK)
- user_id (UUID, FK)
- name (TEXT)
- balance (NUMERIC)
- type (TEXT) - 'cash' | 'bank' | 'e-wallet'
- color (TEXT)
- created_at (TIMESTAMP)
```

#### `transactions`
```sql
- id (UUID, PK)
- user_id (UUID, FK)
- type (TEXT) - 'income' | 'expense'
- amount (NUMERIC)
- category_id (UUID, FK)
- account_id (UUID, FK)
- date (DATE)
- notes (TEXT)
- created_at (TIMESTAMP)
```

#### `budgets`
```sql
- id (UUID, PK)
- user_id (UUID, FK)
- category_id (UUID, FK)
- amount (NUMERIC)
- month_year (TEXT)
- created_at (TIMESTAMP)
```

### Security
- **Row Level Security (RLS)** enabled pada semua tabel
- User hanya bisa akses data mereka sendiri
- Policies untuk SELECT, INSERT, UPDATE, DELETE

---

## 📱 Screenshots

### Dashboard
![Dashboard](screenshot-tampilan.png)
*Dashboard dengan ringkasan keuangan, grafik interaktif, dan transaksi terbaru*

### Fitur Utama
- ✅ Login/Register dengan desain modern
- ✅ Dashboard dengan chart interaktif
- ✅ Manajemen transaksi lengkap
- ✅ Budget tracking dengan progress bar
- ✅ Laporan dan analytics
- ✅ Multi-akun dengan transfer
- ✅ Profil user dengan ucapan dinamis
- ✅ Responsive mobile design

---

## 🎨 Color Palette

```css
Primary:   #097C87 (Teal)
Secondary: #23CED9 (Cyan)
Accent:    #FCA47C (Coral)
Soft:      #F9D779 (Yellow)
Success:   #A1CCA6 (Green)
```

---

## 📝 Scripts

```bash
# Development
npm run dev          # Start dev server

# Build
npm run build        # Build for production
npm run start        # Start production server

# Type Check
npx tsc --noEmit     # Run TypeScript compiler

# Lint
npm run lint         # Run ESLint
```

---

## 📁 Struktur Folder

```
khadfinance/
├── app/
│   ├── (auth)/              # Auth pages
│   │   ├── login/           # Login page
│   │   └── register/        # Register page
│   ├── (dashboard)/         # Protected pages
│   │   ├── dashboard/       # Main dashboard
│   │   ├── transactions/    # Transactions
│   │   ├── categories/      # Categories
│   │   ├── budget/          # Budget
│   │   ├── reports/         # Reports
│   │   ├── accounts/        # Accounts
│   │   └── profile/         # User profile
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── ui/                  # UI components
│   ├── Header.tsx           # Header with profile
│   ├── Sidebar.tsx          # Navigation sidebar
│   ├── DashboardCharts.tsx  # Charts
│   └── ...
├── lib/
│   ├── supabase/           # Supabase configs
│   └── types.ts            # TypeScript types
├── middleware.ts           # Route protection
├── supabase-schema.sql    # Main schema
├── add-profiles-table.sql # Profile migration
└── DATABASE-MIGRATION.md  # Migration guide
```

---

## 💰 Sistem Saldo Otomatis

Aplikasi ini memiliki sistem saldo akun yang otomatis:
- ✅ Saldo akun otomatis berubah saat tambah transaksi
- ✅ Saldo dikembalikan saat hapus transaksi
- ✅ Saldo disesuaikan saat edit transaksi
- ✅ Transfer antar akun dengan validasi
- ✅ Tampilan saldo real-time

Detail lengkap: Lihat `ACCOUNT-BALANCE-SYSTEM.md`

---

## 🔔 Sistem Notifikasi

- **Toast Notification** - Success, error, info, warning
- **Confirm Dialog** - Dialog konfirmasi modern
- Auto-dismiss & smooth animations
- Responsive & mobile-friendly

Detail: Lihat `NOTIFICATION-SYSTEM.md`

---

## ⏳ Sistem Loading

- **Loading Spinner** - Animasi dengan text
- **Skeleton Components** - Placeholder content
- **Lazy Loading** - Komponen dimuat saat dibutuhkan
- **Code Splitting** - Bundle size optimal

Detail: Lihat `LOADING-SYSTEM.md`

---

## 🚀 Deployment

### Deploy ke Vercel

1. Push code ke GitHub
2. Import project di [Vercel](https://vercel.com)
3. Tambahkan environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy!

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React Framework
- [Supabase](https://supabase.com/) - Open Source Firebase Alternative
- [Tailwind CSS](https://tailwindcss.com/) - CSS Framework
- [Lucide Icons](https://lucide.dev/) - Icon Library
- [Recharts](https://recharts.org/) - Charting Library

---

<div align="center">
  <p>Made with ❤️ using Next.js and Supabase</p>
  <p>⭐ Star this repo if you find it helpful!</p>
</div>
