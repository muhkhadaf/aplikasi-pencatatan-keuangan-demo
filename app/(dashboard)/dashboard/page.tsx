'use client'

import { Suspense, lazy } from 'react'
import Card from '@/components/ui/Card'
import Loading from '@/components/ui/Loading'
import RecentTransactions from '@/components/RecentTransactions'
import { 
  ArrowTrendingUpIcon, 
  ArrowTrendingDownIcon, 
  BanknotesIcon 
} from '@heroicons/react/24/outline'
import { mockTransactions } from '@/lib/mockData'

// Lazy load charts component
const DashboardCharts = lazy(() => import('@/components/DashboardCharts'))

export default function DashboardPage() {
  const transactions = mockTransactions.slice(0, 5)
  const allTransactions = mockTransactions

  const totalIncome = allTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)

  const totalExpense = allTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)

  const balance = totalIncome - totalExpense

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Dashboard</h1>
        <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs font-semibold rounded-full">
          DEMO MODE
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        <Card className="bg-gradient-to-br from-success to-success/80">
          <div className="flex items-center justify-between">
            <div className="flex-1 min-w-0">
              <p className="text-white/80 text-xs md:text-sm">Total Pemasukan</p>
              <p className="text-xl md:text-2xl font-bold text-white mt-1 truncate">
                Rp {totalIncome.toLocaleString('id-ID')}
              </p>
            </div>
            <ArrowTrendingUpIcon className="w-10 h-10 md:w-12 md:h-12 text-white/50 flex-shrink-0" />
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-accent to-accent/80">
          <div className="flex items-center justify-between">
            <div className="flex-1 min-w-0">
              <p className="text-white/80 text-xs md:text-sm">Total Pengeluaran</p>
              <p className="text-xl md:text-2xl font-bold text-white mt-1 truncate">
                Rp {totalExpense.toLocaleString('id-ID')}
              </p>
            </div>
            <ArrowTrendingDownIcon className="w-10 h-10 md:w-12 md:h-12 text-white/50 flex-shrink-0" />
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-primary to-secondary sm:col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between">
            <div className="flex-1 min-w-0">
              <p className="text-white/80 text-xs md:text-sm">Saldo</p>
              <p className="text-xl md:text-2xl font-bold text-white mt-1 truncate">
                Rp {balance.toLocaleString('id-ID')}
              </p>
            </div>
            <BanknotesIcon className="w-10 h-10 md:w-12 md:h-12 text-white/50 flex-shrink-0" />
          </div>
        </Card>
      </div>

      <Suspense fallback={<Loading />}>
        <DashboardCharts transactions={allTransactions} />
      </Suspense>

      <Card>
        <h2 className="text-xl font-semibold mb-4">Transaksi Terbaru</h2>
        <RecentTransactions transactions={transactions} />
      </Card>
    </div>
  )
}
