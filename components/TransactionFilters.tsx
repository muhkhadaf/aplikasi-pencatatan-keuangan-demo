import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import { Category, Account } from '@/lib/types'

interface Props {
  filters: any
  setFilters: (filters: any) => void
  categories: Category[]
  accounts: Account[]
}

export default function TransactionFilters({ filters, setFilters, categories, accounts }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
      <Input
        type="text"
        placeholder="Cari catatan..."
        value={filters.search}
        onChange={(e) => setFilters({ ...filters, search: e.target.value })}
      />

      <Select
        value={filters.type}
        onChange={(e) => setFilters({ ...filters, type: e.target.value })}
        options={[
          { value: '', label: 'Semua Tipe' },
          { value: 'income', label: 'Pemasukan' },
          { value: 'expense', label: 'Pengeluaran' }
        ]}
      />

      <Select
        value={filters.category}
        onChange={(e) => setFilters({ ...filters, category: e.target.value })}
        options={[
          { value: '', label: 'Semua Kategori' },
          ...categories.map(c => ({ value: c.id, label: c.name }))
        ]}
      />

      <Select
        value={filters.account}
        onChange={(e) => setFilters({ ...filters, account: e.target.value })}
        options={[
          { value: '', label: 'Semua Akun' },
          ...accounts.map(a => ({ value: a.id, label: a.name }))
        ]}
      />

      <Input
        type="date"
        placeholder="Dari Tanggal"
        value={filters.dateFrom}
        onChange={(e) => setFilters({ ...filters, dateFrom: e.target.value })}
      />

      <Input
        type="date"
        placeholder="Sampai Tanggal"
        value={filters.dateTo}
        onChange={(e) => setFilters({ ...filters, dateTo: e.target.value })}
      />
    </div>
  )
}
