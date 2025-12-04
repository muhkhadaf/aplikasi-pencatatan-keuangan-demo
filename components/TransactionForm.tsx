'use client'

import { useState } from 'react'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import Button from '@/components/ui/Button'
import { Transaction, Category, Account } from '@/lib/types'

interface Props {
  transaction?: Transaction | null
  categories: Category[]
  accounts: Account[]
  onSuccess: (transaction: Transaction) => void
  onCancel: () => void
}

export default function TransactionForm({ transaction, categories, accounts, onSuccess, onCancel }: Props) {
  const [formData, setFormData] = useState({
    type: transaction?.type || 'expense',
    amount: transaction?.amount || 0,
    category_id: transaction?.category_id || '',
    account_id: transaction?.account_id || '',
    date: transaction?.date || new Date().toISOString().split('T')[0],
    notes: transaction?.notes || ''
  })
  const [loading, setLoading] = useState(false)

  const filteredCategories = categories.filter(c => c.type === formData.type)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500))

    const newTransaction: Transaction = {
      id: transaction?.id || `trx-${Date.now()}`,
      user_id: 'demo-user-1',
      type: formData.type as 'income' | 'expense',
      amount: formData.amount,
      category_id: formData.category_id,
      account_id: formData.account_id,
      date: formData.date,
      notes: formData.notes,
      created_at: transaction?.created_at || new Date().toISOString(),
      category: categories.find(c => c.id === formData.category_id),
      account: accounts.find(a => a.id === formData.account_id)
    }

    setLoading(false)
    onSuccess(newTransaction)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Select
        label="Tipe"
        value={formData.type}
        onChange={(e) => setFormData({ ...formData, type: e.target.value as any, category_id: '' })}
        options={[
          { value: 'income', label: 'Pemasukan' },
          { value: 'expense', label: 'Pengeluaran' }
        ]}
      />

      <Input
        type="number"
        label="Jumlah"
        value={formData.amount}
        onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
        required
        min="0"
        step="0.01"
      />

      <Select
        label="Kategori"
        value={formData.category_id}
        onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
        options={[
          { value: '', label: 'Pilih Kategori' },
          ...filteredCategories.map(c => ({ value: c.id, label: c.name }))
        ]}
        required
      />

      <Select
        label="Akun"
        value={formData.account_id}
        onChange={(e) => setFormData({ ...formData, account_id: e.target.value })}
        options={[
          { value: '', label: 'Pilih Akun' },
          ...accounts.map(a => ({ value: a.id, label: `${a.name} (Rp ${a.balance.toLocaleString('id-ID')})` }))
        ]}
        required
      />

      <Input
        type="date"
        label="Tanggal"
        value={formData.date}
        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
        required
      />

      <Input
        type="text"
        label="Catatan"
        value={formData.notes}
        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
        placeholder="Catatan opsional"
      />

      <div className="flex gap-3">
        <Button type="submit" className="flex-1" disabled={loading}>
          {loading ? 'Menyimpan...' : 'Simpan'}
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Batal
        </Button>
      </div>
    </form>
  )
}
