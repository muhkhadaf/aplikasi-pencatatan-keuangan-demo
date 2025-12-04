import { Transaction, Category, Account, Budget } from './types'

// Mock User
export const mockUser = {
  id: 'demo-user-1',
  email: 'demo@khadfinance.com',
  name: 'Demo User',
  avatar_url: null,
}

// Mock Categories
export const mockCategories: Category[] = [
  // Income Categories
  { id: 'cat-1', user_id: 'demo-user-1', name: 'Gaji', type: 'income', color: '#10b981', icon: '💰' },
  { id: 'cat-2', user_id: 'demo-user-1', name: 'Freelance', type: 'income', color: '#3b82f6', icon: '💼' },
  { id: 'cat-3', user_id: 'demo-user-1', name: 'Investasi', type: 'income', color: '#8b5cf6', icon: '📈' },
  { id: 'cat-4', user_id: 'demo-user-1', name: 'Bonus', type: 'income', color: '#f59e0b', icon: '🎁' },
  
  // Expense Categories
  { id: 'cat-5', user_id: 'demo-user-1', name: 'Makanan', type: 'expense', color: '#ef4444', icon: '🍔' },
  { id: 'cat-6', user_id: 'demo-user-1', name: 'Transport', type: 'expense', color: '#f97316', icon: '🚗' },
  { id: 'cat-7', user_id: 'demo-user-1', name: 'Belanja', type: 'expense', color: '#ec4899', icon: '🛍️' },
  { id: 'cat-8', user_id: 'demo-user-1', name: 'Tagihan', type: 'expense', color: '#6366f1', icon: '📄' },
  { id: 'cat-9', user_id: 'demo-user-1', name: 'Hiburan', type: 'expense', color: '#14b8a6', icon: '🎮' },
  { id: 'cat-10', user_id: 'demo-user-1', name: 'Kesehatan', type: 'expense', color: '#06b6d4', icon: '🏥' },
  { id: 'cat-11', user_id: 'demo-user-1', name: 'Pendidikan', type: 'expense', color: '#8b5cf6', icon: '📚' },
  { id: 'cat-12', user_id: 'demo-user-1', name: 'Lainnya', type: 'expense', color: '#64748b', icon: '📦' },
]

// Mock Accounts
export const mockAccounts: Account[] = [
  { id: 'acc-1', user_id: 'demo-user-1', name: 'Kas', balance: 2500000, type: 'cash', color: '#10b981' },
  { id: 'acc-2', user_id: 'demo-user-1', name: 'Bank BCA', balance: 15750000, type: 'bank', color: '#3b82f6' },
  { id: 'acc-3', user_id: 'demo-user-1', name: 'GoPay', balance: 850000, type: 'e-wallet', color: '#10b981' },
  { id: 'acc-4', user_id: 'demo-user-1', name: 'OVO', balance: 450000, type: 'e-wallet', color: '#8b5cf6' },
]

// Mock Transactions (last 30 days)
export const mockTransactions: Transaction[] = [
  // Recent transactions
  { id: 'trx-1', user_id: 'demo-user-1', type: 'income', amount: 8000000, category_id: 'cat-1', account_id: 'acc-2', date: '2024-12-01', notes: 'Gaji bulan Desember', created_at: '2024-12-01T08:00:00Z' },
  { id: 'trx-2', user_id: 'demo-user-1', type: 'expense', amount: 150000, category_id: 'cat-5', account_id: 'acc-3', date: '2024-12-02', notes: 'Makan siang kantor', created_at: '2024-12-02T12:30:00Z' },
  { id: 'trx-3', user_id: 'demo-user-1', type: 'expense', amount: 500000, category_id: 'cat-7', account_id: 'acc-2', date: '2024-12-02', notes: 'Belanja bulanan', created_at: '2024-12-02T15:00:00Z' },
  { id: 'trx-4', user_id: 'demo-user-1', type: 'expense', amount: 75000, category_id: 'cat-6', account_id: 'acc-3', date: '2024-12-03', notes: 'Bensin', created_at: '2024-12-03T07:30:00Z' },
  { id: 'trx-5', user_id: 'demo-user-1', type: 'income', amount: 1500000, category_id: 'cat-2', account_id: 'acc-2', date: '2024-12-03', notes: 'Project website client', created_at: '2024-12-03T16:00:00Z' },
  { id: 'trx-6', user_id: 'demo-user-1', type: 'expense', amount: 200000, category_id: 'cat-9', account_id: 'acc-1', date: '2024-12-03', notes: 'Nonton bioskop', created_at: '2024-12-03T19:00:00Z' },
  { id: 'trx-7', user_id: 'demo-user-1', type: 'expense', amount: 350000, category_id: 'cat-8', account_id: 'acc-2', date: '2024-12-04', notes: 'Listrik & air', created_at: '2024-12-04T10:00:00Z' },
  
  // November transactions
  { id: 'trx-8', user_id: 'demo-user-1', type: 'income', amount: 8000000, category_id: 'cat-1', account_id: 'acc-2', date: '2024-11-01', notes: 'Gaji bulan November', created_at: '2024-11-01T08:00:00Z' },
  { id: 'trx-9', user_id: 'demo-user-1', type: 'expense', amount: 2000000, category_id: 'cat-8', account_id: 'acc-2', date: '2024-11-05', notes: 'Cicilan rumah', created_at: '2024-11-05T09:00:00Z' },
  { id: 'trx-10', user_id: 'demo-user-1', type: 'expense', amount: 800000, category_id: 'cat-7', account_id: 'acc-2', date: '2024-11-07', notes: 'Belanja pakaian', created_at: '2024-11-07T14:00:00Z' },
  { id: 'trx-11', user_id: 'demo-user-1', type: 'expense', amount: 450000, category_id: 'cat-5', account_id: 'acc-3', date: '2024-11-10', notes: 'Groceries', created_at: '2024-11-10T11:00:00Z' },
  { id: 'trx-12', user_id: 'demo-user-1', type: 'income', amount: 2000000, category_id: 'cat-2', account_id: 'acc-2', date: '2024-11-12', notes: 'Freelance design', created_at: '2024-11-12T15:00:00Z' },
  { id: 'trx-13', user_id: 'demo-user-1', type: 'expense', amount: 300000, category_id: 'cat-6', account_id: 'acc-3', date: '2024-11-15', notes: 'Service motor', created_at: '2024-11-15T10:00:00Z' },
  { id: 'trx-14', user_id: 'demo-user-1', type: 'expense', amount: 250000, category_id: 'cat-10', account_id: 'acc-2', date: '2024-11-18', notes: 'Dokter gigi', created_at: '2024-11-18T13:00:00Z' },
  { id: 'trx-15', user_id: 'demo-user-1', type: 'expense', amount: 180000, category_id: 'cat-9', account_id: 'acc-4', date: '2024-11-20', notes: 'Langganan streaming', created_at: '2024-11-20T20:00:00Z' },
  { id: 'trx-16', user_id: 'demo-user-1', type: 'income', amount: 500000, category_id: 'cat-4', account_id: 'acc-2', date: '2024-11-25', notes: 'Bonus kinerja', created_at: '2024-11-25T16:00:00Z' },
  { id: 'trx-17', user_id: 'demo-user-1', type: 'expense', amount: 600000, category_id: 'cat-11', account_id: 'acc-2', date: '2024-11-28', notes: 'Kursus online', created_at: '2024-11-28T09:00:00Z' },
]

// Add category and account references to transactions
mockTransactions.forEach(trx => {
  trx.category = mockCategories.find(c => c.id === trx.category_id)
  trx.account = mockAccounts.find(a => a.id === trx.account_id)
})

// Mock Budgets
export const mockBudgets: Budget[] = [
  { id: 'bud-1', user_id: 'demo-user-1', category_id: 'cat-5', amount: 2000000, month_year: '2024-12', spent: 150000 },
  { id: 'bud-2', user_id: 'demo-user-1', category_id: 'cat-6', amount: 500000, month_year: '2024-12', spent: 75000 },
  { id: 'bud-3', user_id: 'demo-user-1', category_id: 'cat-7', amount: 1500000, month_year: '2024-12', spent: 500000 },
  { id: 'bud-4', user_id: 'demo-user-1', category_id: 'cat-8', amount: 3000000, month_year: '2024-12', spent: 350000 },
  { id: 'bud-5', user_id: 'demo-user-1', category_id: 'cat-9', amount: 800000, month_year: '2024-12', spent: 200000 },
  { id: 'bud-6', user_id: 'demo-user-1', category_id: 'cat-10', amount: 500000, month_year: '2024-12', spent: 0 },
]

// Add category references to budgets
mockBudgets.forEach(budget => {
  budget.category = mockCategories.find(c => c.id === budget.category_id)
})
