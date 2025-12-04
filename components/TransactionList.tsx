import { Transaction } from '@/lib/types'
import { format } from 'date-fns'
import { id } from 'date-fns/locale'
import { PencilIcon, TrashIcon } from '@heroicons/react/24/outline'
import CategoryIcon from './CategoryIcon'

interface Props {
  transactions: Transaction[]
  onEdit: (transaction: Transaction) => void
  onDelete: (id: string) => void
}

export default function TransactionList({ transactions, onEdit, onDelete }: Props) {
  if (transactions.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        Belum ada transaksi
      </div>
    )
  }

  return (
    <>
      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-3 px-4">Tanggal</th>
              <th className="text-left py-3 px-4">Tipe</th>
              <th className="text-left py-3 px-4">Kategori</th>
              <th className="text-left py-3 px-4">Akun</th>
              <th className="text-right py-3 px-4">Jumlah</th>
              <th className="text-left py-3 px-4">Catatan</th>
              <th className="text-center py-3 px-4">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction.id} className="border-b hover:bg-gray-50">
                <td className="py-3 px-4 whitespace-nowrap">
                  {format(new Date(transaction.date), 'dd MMM yyyy', { locale: id })}
                </td>
                <td className="py-3 px-4">
                  <span className={`px-3 py-1 rounded-full text-sm whitespace-nowrap ${
                    transaction.type === 'income'
                      ? 'bg-success/20 text-success'
                      : 'bg-accent/20 text-accent'
                  }`}>
                    {transaction.type === 'income' ? 'Pemasukan' : 'Pengeluaran'}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    {transaction.category?.icon && (
                      <CategoryIcon 
                        iconName={transaction.category.icon} 
                        color={transaction.category.color}
                        className="w-5 h-5"
                      />
                    )}
                    <span>{transaction.category?.name}</span>
                  </div>
                </td>
                <td className="py-3 px-4">{transaction.account?.name}</td>
                <td className="py-3 px-4 text-right font-semibold whitespace-nowrap">
                  Rp {transaction.amount.toLocaleString('id-ID')}
                </td>
                <td className="py-3 px-4 text-gray-600">{transaction.notes || '-'}</td>
                <td className="py-3 px-4">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => onEdit(transaction)}
                      className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors"
                    >
                      <PencilIcon className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDelete(transaction.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <TrashIcon className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-3">
        {transactions.map((transaction) => (
          <div
            key={transaction.id}
            className="bg-gray-50 rounded-xl p-4 space-y-3"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    transaction.type === 'income'
                      ? 'bg-success/20 text-success'
                      : 'bg-accent/20 text-accent'
                  }`}>
                    {transaction.type === 'income' ? 'Pemasukan' : 'Pengeluaran'}
                  </span>
                  <span className="text-xs text-gray-500">
                    {format(new Date(transaction.date), 'dd MMM yyyy', { locale: id })}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {transaction.category?.icon && (
                    <CategoryIcon 
                      iconName={transaction.category.icon} 
                      color={transaction.category.color}
                      className="w-5 h-5"
                    />
                  )}
                  <p className="font-semibold text-lg">{transaction.category?.name}</p>
                </div>
                <p className="text-sm text-gray-600">{transaction.account?.name}</p>
                {transaction.notes && (
                  <p className="text-sm text-gray-500 mt-1">{transaction.notes}</p>
                )}
              </div>
              <div className="flex flex-col items-end gap-2">
                <p className={`font-bold text-lg ${
                  transaction.type === 'income' ? 'text-success' : 'text-accent'
                }`}>
                  {transaction.type === 'income' ? '+' : '-'} Rp {transaction.amount.toLocaleString('id-ID')}
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => onEdit(transaction)}
                    className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors"
                  >
                    <PencilIcon className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDelete(transaction.id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
