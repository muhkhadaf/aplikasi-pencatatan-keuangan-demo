import { Transaction } from '@/lib/types'
import { format } from 'date-fns'
import { id } from 'date-fns/locale'
import { ArrowUpIcon, ArrowDownIcon } from '@heroicons/react/24/solid'
import CategoryIcon from './CategoryIcon'

interface Props {
  transactions: Transaction[]
}

export default function RecentTransactions({ transactions }: Props) {
  if (transactions.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        Belum ada transaksi
      </div>
    )
  }

  return (
    <div className="space-y-2 md:space-y-3">
      {transactions.map((transaction) => (
        <div
          key={transaction.id}
          className="flex items-center justify-between p-3 md:p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors gap-3"
        >
          <div className="flex items-center gap-2 md:gap-4 flex-1 min-w-0">
            <div className={`p-2 rounded-lg flex-shrink-0 ${
              transaction.type === 'income' 
                ? 'bg-success/20 text-success' 
                : 'bg-accent/20 text-accent'
            }`}>
              {transaction.category?.icon ? (
                <CategoryIcon 
                  iconName={transaction.category.icon} 
                  className="w-4 h-4 md:w-5 md:h-5"
                />
              ) : transaction.type === 'income' ? (
                <ArrowUpIcon className="w-4 h-4 md:w-5 md:h-5" />
              ) : (
                <ArrowDownIcon className="w-4 h-4 md:w-5 md:h-5" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-medium text-sm md:text-base truncate">{transaction.category?.name || 'Kategori'}</p>
              <p className="text-xs md:text-sm text-gray-500">
                {format(new Date(transaction.date), 'dd MMM yyyy', { locale: id })}
              </p>
            </div>
          </div>
          <div className="text-right flex-shrink-0">
            <p className={`font-semibold text-sm md:text-base ${
              transaction.type === 'income' ? 'text-success' : 'text-accent'
            }`}>
              {transaction.type === 'income' ? '+' : '-'} Rp {transaction.amount.toLocaleString('id-ID')}
            </p>
            <p className="text-xs md:text-sm text-gray-500 hidden sm:block">{transaction.account?.name}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
