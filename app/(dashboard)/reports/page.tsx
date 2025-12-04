'use client'

import { useState, useMemo } from 'react'
import { useToast } from '@/components/ui/ToastContainer'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Select from '@/components/ui/Select'
import { Transaction, Category } from '@/lib/types'
import { format, startOfMonth, endOfMonth } from 'date-fns'
import { id } from 'date-fns/locale'
import { ArrowDownTrayIcon } from '@heroicons/react/24/outline'
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { mockTransactions, mockCategories } from '@/lib/mockData'

const COLORS = ['#FCA47C', '#F9D779', '#A1CCA6', '#23CED9', '#097C87']

export default function ReportsPage() {
  const [selectedMonth, setSelectedMonth] = useState(format(new Date(), 'yyyy-MM'))
  const { showToast } = useToast()

  const filteredTransactions = useMemo(() => {
    const monthStart = startOfMonth(new Date(selectedMonth + '-01'))
    const monthEnd = endOfMonth(new Date(selectedMonth + '-01'))

    return mockTransactions.filter(t => {
      const tDate = new Date(t.date)
      return tDate >= monthStart && tDate <= monthEnd
    })
  }, [selectedMonth])

  const expenseByCategory = useMemo(() => {
    return mockCategories
      .filter(c => c.type === 'expense')
      .map(category => {
        const total = filteredTransactions
          .filter(t => t.category_id === category.id && t.type === 'expense')
          .reduce((sum, t) => sum + t.amount, 0)
        return { name: category.name, value: total }
      })
      .filter(item => item.value > 0)
  }, [filteredTransactions])

  const incomeByCategory = useMemo(() => {
    return mockCategories
      .filter(c => c.type === 'income')
      .map(category => {
        const total = filteredTransactions
          .filter(t => t.category_id === category.id && t.type === 'income')
          .reduce((sum, t) => sum + t.amount, 0)
        return { name: category.name, value: total }
      })
      .filter(item => item.value > 0)
  }, [filteredTransactions])

  const totalIncome = filteredTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)

  const totalExpense = filteredTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)

  const comparisonData = [
    { name: 'Pemasukan', value: totalIncome },
    { name: 'Pengeluaran', value: totalExpense }
  ]

  const exportToCSV = () => {
    const headers = ['Tanggal', 'Tipe', 'Kategori', 'Jumlah', 'Catatan']
    const rows = filteredTransactions.map(t => [
      t.date,
      t.type === 'income' ? 'Pemasukan' : 'Pengeluaran',
      t.category?.name || '',
      t.amount,
      t.notes || ''
    ])

    const csv = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n')

    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `laporan-${selectedMonth}.csv`
    a.click()
    
    showToast('Laporan berhasil diexport!', 'success')
  }

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Laporan</h1>
          <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-semibold rounded-full">
            DEMO
          </span>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 md:gap-3">
          <div className="flex-1 sm:max-w-xs">
            <Select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              options={Array.from({ length: 12 }, (_, i) => {
                const date = new Date()
                date.setMonth(date.getMonth() - i)
                const value = format(date, 'yyyy-MM')
                const label = format(date, 'MMMM yyyy', { locale: id })
                return { value, label }
              })}
            />
          </div>
          <Button onClick={exportToCSV} className="w-full sm:w-auto flex items-center justify-center" size="sm">
            <ArrowDownTrayIcon className="w-5 h-5 mr-2" />
            <span>Export CSV</span>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        <Card className="bg-gradient-to-br from-success to-success/80 text-white">
          <p className="text-xs md:text-sm opacity-90">Total Pemasukan</p>
          <p className="text-2xl md:text-3xl font-bold mt-2 truncate">Rp {totalIncome.toLocaleString('id-ID')}</p>
        </Card>

        <Card className="bg-gradient-to-br from-accent to-accent/80 text-white">
          <p className="text-xs md:text-sm opacity-90">Total Pengeluaran</p>
          <p className="text-2xl md:text-3xl font-bold mt-2 truncate">Rp {totalExpense.toLocaleString('id-ID')}</p>
        </Card>

        <Card className="bg-gradient-to-br from-primary to-secondary text-white sm:col-span-2 lg:col-span-1">
          <p className="text-xs md:text-sm opacity-90">Selisih</p>
          <p className="text-2xl md:text-3xl font-bold mt-2 truncate">
            Rp {(totalIncome - totalExpense).toLocaleString('id-ID')}
          </p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <Card>
          <h2 className="text-lg md:text-xl font-semibold mb-4">Perbandingan Pemasukan vs Pengeluaran</h2>
          <ResponsiveContainer width="100%" height={250} className="md:h-[300px]">
            <BarChart data={comparisonData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="value" fill="#097C87" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h2 className="text-lg md:text-xl font-semibold mb-4">Pengeluaran per Kategori</h2>
          {expenseByCategory.length > 0 ? (
            <ResponsiveContainer width="100%" height={250} className="md:h-[300px]">
              <PieChart>
                <Pie
                  data={expenseByCategory}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => entry.name}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {expenseByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-center py-12 text-gray-500">Tidak ada data pengeluaran</p>
          )}
        </Card>

        <Card>
          <h2 className="text-lg md:text-xl font-semibold mb-4">Pemasukan per Kategori</h2>
          {incomeByCategory.length > 0 ? (
            <ResponsiveContainer width="100%" height={250} className="md:h-[300px]">
              <PieChart>
                <Pie
                  data={incomeByCategory}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => entry.name}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {incomeByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-center py-12 text-gray-500">Tidak ada data pemasukan</p>
          )}
        </Card>

        <Card>
          <h2 className="text-lg md:text-xl font-semibold mb-4">Detail Kategori Pengeluaran</h2>
          {expenseByCategory.length > 0 ? (
            <div className="space-y-2 md:space-y-3">
              {expenseByCategory.map((item, index) => (
                <div key={index} className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 md:gap-3 flex-1 min-w-0">
                    <div
                      className="w-3 h-3 md:w-4 md:h-4 rounded flex-shrink-0"
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    />
                    <span className="text-sm md:text-base truncate">{item.name}</span>
                  </div>
                  <span className="font-semibold text-sm md:text-base whitespace-nowrap">Rp {item.value.toLocaleString('id-ID')}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center py-8 text-gray-500">Tidak ada data</p>
          )}
        </Card>
      </div>
    </div>
  )
}
