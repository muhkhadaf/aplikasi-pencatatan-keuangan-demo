'use client'

import { useMemo } from 'react'
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import Card from '@/components/ui/Card'
import { Transaction } from '@/lib/types'
import { format, startOfMonth, endOfMonth, eachMonthOfInterval, subMonths } from 'date-fns'
import { id } from 'date-fns/locale'

const COLORS = ['#FCA47C', '#F9D779', '#A1CCA6', '#23CED9', '#097C87']

interface Props {
  transactions: Transaction[]
}

export default function DashboardCharts({ transactions }: Props) {
  const monthlyData = useMemo(() => {
    const last6Months = eachMonthOfInterval({
      start: subMonths(new Date(), 5),
      end: new Date()
    })

    return last6Months.map(month => {
      const monthStart = startOfMonth(month)
      const monthEnd = endOfMonth(month)
      
      const monthTransactions = transactions.filter(t => {
        const tDate = new Date(t.date)
        return tDate >= monthStart && tDate <= monthEnd
      })

      const income = monthTransactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0)

      const expense = monthTransactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0)

      return {
        month: format(month, 'MMM', { locale: id }),
        Pemasukan: income,
        Pengeluaran: expense
      }
    })
  }, [transactions])

  const expenseByCategory = useMemo(() => {
    const categoryMap = new Map<string, number>()
    
    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        const current = categoryMap.get(t.category_id) || 0
        categoryMap.set(t.category_id, current + t.amount)
      })

    return Array.from(categoryMap.entries()).map(([category, value]) => ({
      name: category,
      value
    }))
  }, [transactions])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
      <Card>
        <h2 className="text-lg md:text-xl font-semibold mb-4">Pemasukan vs Pengeluaran</h2>
        <ResponsiveContainer width="100%" height={250} className="md:h-[300px]">
          <BarChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            <Bar dataKey="Pemasukan" fill="#A1CCA6" radius={[8, 8, 0, 0]} />
            <Bar dataKey="Pengeluaran" fill="#FCA47C" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <Card>
        <h2 className="text-lg md:text-xl font-semibold mb-4">Pengeluaran per Kategori</h2>
        <ResponsiveContainer width="100%" height={250} className="md:h-[300px]">
          <PieChart>
            <Pie
              data={expenseByCategory}
              cx="50%"
              cy="50%"
              labelLine={false}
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
      </Card>
    </div>
  )
}
