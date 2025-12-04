# 🎯 Demo Mode Documentation

## Overview

Aplikasi KhadaFinance telah dikonfigurasi untuk berjalan dalam **Demo Mode** - sebuah versi standalone yang tidak memerlukan database atau autentikasi eksternal. Mode ini ideal untuk:

- 📊 Presentasi dan demo produk
- 🧪 Testing dan development
- 🎓 Learning dan tutorial
- 🚀 Quick start tanpa setup kompleks

## Perubahan dari Versi Production

### 1. Data Layer
**Sebelum (Production):**
```typescript
// Menggunakan Supabase
const { data } = await supabase
  .from('transactions')
  .select('*')
```

**Sekarang (Demo):**
```typescript
// Menggunakan mock data
import { mockTransactions } from '@/lib/mockData'
const data = mockTransactions
```

### 2. Authentication
**Sebelum (Production):**
```typescript
// Middleware dengan Supabase auth
export async function middleware(request: NextRequest) {
  return await updateSession(request)
}
```

**Sekarang (Demo):**
```typescript
// Middleware bypass
export async function middleware(request: NextRequest) {
  return NextResponse.next()
}
```

### 3. State Management
**Sebelum (Production):**
- Data disimpan di Supabase PostgreSQL
- Perubahan langsung tersinkronisasi ke database

**Sekarang (Demo):**
- Data disimpan di React state (memory)
- Perubahan hilang saat refresh halaman

## Mock Data Structure

### File: `lib/mockData.ts`

```typescript
// Mock User
export const mockUser = {
  id: 'demo-user-1',
  email: 'demo@khadfinance.com',
  name: 'Demo User',
}

// Mock Categories (12 categories)
export const mockCategories: Category[] = [...]

// Mock Accounts (4 accounts)
export const mockAccounts: Account[] = [...]

// Mock Transactions (17 transactions)
export const mockTransactions: Transaction[] = [...]

// Mock Budgets (6 budgets)
export const mockBudgets: Budget[] = [...]
```

## Fitur yang Berfungsi

### ✅ Fully Functional
- Dashboard dengan statistik real-time
- Grafik dan visualisasi data
- Filter dan pencarian transaksi
- Tambah transaksi baru (temporary)
- Edit transaksi (temporary)
- Hapus transaksi (temporary)
- Export laporan ke CSV
- Responsive design
- Semua navigasi

### ⚠️ Limited Functionality
- **Persistence**: Data tidak tersimpan setelah refresh
- **Authentication**: Tidak ada login/logout real
- **Multi-user**: Hanya satu user demo
- **Real-time sync**: Tidak ada sinkronisasi antar tab

### ❌ Disabled Features
- Registrasi user baru
- Email verification
- Password reset
- Database backup
- Real-time notifications

## Komponen yang Dimodifikasi

### Pages
1. `app/page.tsx` - Direct redirect ke dashboard
2. `app/(dashboard)/dashboard/page.tsx` - Menggunakan mock data
3. `app/(dashboard)/transactions/page.tsx` - State management lokal
4. `app/(dashboard)/accounts/page.tsx` - Read-only dengan notifikasi
5. `app/(dashboard)/categories/page.tsx` - Read-only dengan notifikasi
6. `app/(dashboard)/budget/page.tsx` - Read-only dengan notifikasi
7. `app/(dashboard)/reports/page.tsx` - Menggunakan mock data
8. `app/(dashboard)/profile/page.tsx` - Read-only dengan notifikasi

### Components
1. `components/Header.tsx` - Mock user data
2. `components/Sidebar.tsx` - Disabled logout
3. `components/TransactionForm.tsx` - Local state management
4. `components/DashboardCharts.tsx` - Unchanged (works with any data)
5. `components/RecentTransactions.tsx` - Unchanged

### Core Files
1. `middleware.ts` - Bypass authentication
2. `lib/mockData.ts` - **NEW** - Mock data source

## Demo Data Details

### Transactions
- **Total**: 17 transaksi
- **Periode**: November - Desember 2024
- **Income**: 5 transaksi (Rp 20,000,000)
- **Expense**: 12 transaksi (Rp 5,775,000)
- **Net**: Rp 14,225,000

### Categories
- **Income**: 4 kategori (Gaji, Freelance, Investasi, Bonus)
- **Expense**: 8 kategori (Makanan, Transport, Belanja, dll)

### Accounts
- **Cash**: Rp 2,500,000
- **Bank BCA**: Rp 15,750,000
- **GoPay**: Rp 850,000
- **OVO**: Rp 450,000
- **Total Balance**: Rp 19,550,000

### Budgets
- 6 budget untuk bulan Desember 2024
- Total budget: Rp 8,300,000
- Total spent: Rp 1,275,000

## Customizing Demo Data

Untuk mengubah data demo, edit file `lib/mockData.ts`:

```typescript
// Tambah transaksi baru
export const mockTransactions: Transaction[] = [
  ...mockTransactions,
  {
    id: 'trx-new',
    user_id: 'demo-user-1',
    type: 'income',
    amount: 5000000,
    category_id: 'cat-1',
    account_id: 'acc-2',
    date: '2024-12-05',
    notes: 'Transaksi baru',
    created_at: '2024-12-05T10:00:00Z'
  }
]
```

## Switching Back to Production

Untuk kembali ke mode production dengan database:

### Option 1: Git Checkout
```bash
# Checkout ke commit sebelum demo mode
git checkout <commit-hash-before-demo>
```

### Option 2: Manual Restore
1. Restore `middleware.ts` dengan Supabase auth
2. Restore semua page files dengan Supabase queries
3. Remove `lib/mockData.ts`
4. Restore component files (Header, Sidebar, etc)

### Option 3: Branch Strategy
```bash
# Buat branch untuk demo
git checkout -b demo-mode

# Untuk production, gunakan main branch
git checkout main
```

## Best Practices

### For Demo/Presentation
1. ✅ Gunakan demo mode untuk presentasi
2. ✅ Refresh halaman sebelum demo untuk data bersih
3. ✅ Siapkan skenario demo yang konsisten
4. ✅ Jelaskan bahwa ini demo mode

### For Development
1. ✅ Test fitur baru dengan mock data dulu
2. ✅ Validasi UI/UX tanpa setup database
3. ✅ Rapid prototyping
4. ✅ Component testing

### For Production
1. ❌ Jangan deploy demo mode ke production
2. ❌ Jangan gunakan untuk data real user
3. ❌ Jangan expect data persistence
4. ✅ Gunakan branch terpisah

## Troubleshooting

### Data tidak muncul
- Pastikan import dari `@/lib/mockData` benar
- Check console untuk error
- Refresh halaman

### Perubahan tidak tersimpan
- Ini expected behavior di demo mode
- Data hanya di memory
- Refresh akan reset data

### Error saat build
- Pastikan semua import path benar
- Check TypeScript errors
- Run `npm run build` untuk test

## Performance

Demo mode sebenarnya **lebih cepat** dari production karena:
- ✅ Tidak ada network request
- ✅ Tidak ada database query
- ✅ Data langsung dari memory
- ✅ Tidak ada authentication overhead

## Security

Demo mode **tidak memiliki security layer**:
- ⚠️ Tidak ada authentication
- ⚠️ Tidak ada authorization
- ⚠️ Tidak ada data encryption
- ⚠️ Tidak ada rate limiting

**Jangan gunakan untuk production!**

## Conclusion

Demo mode adalah solusi sempurna untuk:
- Quick start dan testing
- Presentasi dan demo
- Development tanpa database
- Learning dan tutorial

Namun untuk production, gunakan versi dengan Supabase yang memiliki:
- Real authentication
- Data persistence
- Security layers
- Multi-user support
- Real-time sync

---

**Happy Demo-ing! 🚀**
