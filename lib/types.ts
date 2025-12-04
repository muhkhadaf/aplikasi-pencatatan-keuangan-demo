export type TransactionType = 'income' | 'expense'
export type AccountType = 'cash' | 'bank' | 'e-wallet'

export interface Transaction {
  id: string
  user_id: string
  type: TransactionType
  amount: number
  category_id: string
  account_id: string
  date: string
  notes?: string
  created_at: string
  category?: Category
  account?: Account
}

export interface Category {
  id: string
  user_id: string
  name: string
  type: TransactionType
  color: string
  icon: string
}

export interface Account {
  id: string
  user_id: string
  name: string
  balance: number
  type: AccountType
  color: string
}

export interface Budget {
  id: string
  user_id: string
  category_id: string
  amount: number
  month_year: string
  category?: Category
  spent?: number
}
