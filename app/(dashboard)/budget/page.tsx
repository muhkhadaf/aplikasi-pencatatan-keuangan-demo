'use client'

import { useState } from 'react'
import { useToast } from '@/components/ui/ToastContainer'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { Budget } from '@/lib/types'
import { PlusIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline'
import { mockBudgets } from '@/lib/mockData'
import { format } from 'date-fns'

export default function BudgetPage() {
  const [budgets] = useState<Budget[]>(mockBudgets)
  const { showToast } = useToast()

  const handleAction = (action: string) => {
    showToast(`Fitur ${action} tidak tersedia di mode demo`, 'info')
  }

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Anggaran</h1>
          <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-semibold rounded-full">
            DEMO
          </span>
        </div>
        <Button onClick={() => handleAction('tambah anggaran')} className="w-full sm:w-auto flex items-center justify-center">
          <PlusIcon className="w-5 h-5 mr-2" />
          <span>Tambah</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {budgets.map(budget => {
          const percentage = (budget.spent! / budget.amount) * 100
          const isWarning = percentage > 80

          return (
            <Card key={budget.id}>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold">{budget.category?.name}</h3>
                  <p className="text-sm text-gray-500">
                    {format(new Date(budget.month_year + '-01'), 'MMMM yyyy')}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleAction('edit')}
                    className="p-2 text-primary hover:bg-primary/10 rounded-lg"
                  >
                    <PencilIcon className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleAction('hapus')}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Terpakai: Rp {budget.spent!.toLocaleString('id-ID')}</span>
                  <span>Anggaran: Rp {budget.amount.toLocaleString('id-ID')}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      isWarning ? 'bg-soft' : 'bg-primary'
                    }`}
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  />
                </div>
                <div className="flex justify-between text-sm">
                  <span className={isWarning ? 'text-soft font-semibold' : 'text-gray-600'}>
                    {percentage.toFixed(1)}% terpakai
                  </span>
                  <span className="text-gray-600">
                    Sisa: Rp {Math.max(0, budget.amount - budget.spent!).toLocaleString('id-ID')}
                  </span>
                </div>
                {isWarning && (
                  <p className="text-sm text-soft font-medium">⚠️ Peringatan: Anggaran hampir habis!</p>
                )}
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
