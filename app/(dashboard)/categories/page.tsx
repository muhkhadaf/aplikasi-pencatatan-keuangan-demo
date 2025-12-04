'use client'

import { useState } from 'react'
import { useToast } from '@/components/ui/ToastContainer'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { Category } from '@/lib/types'
import { PlusIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline'
import { mockCategories } from '@/lib/mockData'

export default function CategoriesPage() {
  const [categories] = useState<Category[]>(mockCategories)
  const { showToast } = useToast()

  const handleAction = (action: string) => {
    showToast(`Fitur ${action} tidak tersedia di mode demo`, 'info')
  }

  const incomeCategories = categories.filter(c => c.type === 'income')
  const expenseCategories = categories.filter(c => c.type === 'expense')

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Kategori</h1>
          <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-semibold rounded-full">
            DEMO
          </span>
        </div>
        <Button onClick={() => handleAction('tambah kategori')} className="w-full sm:w-auto flex items-center justify-center">
          <PlusIcon className="w-5 h-5 mr-2" />
          <span>Tambah</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <Card>
          <h2 className="text-lg md:text-xl font-semibold mb-4 text-success">Kategori Pemasukan</h2>
          <div className="space-y-2">
            {incomeCategories.map(category => (
              <div
                key={category.id}
                className="flex items-center justify-between p-3 md:p-4 bg-gray-50 rounded-xl"
              >
                <div className="flex items-center gap-2 md:gap-3 flex-1 min-w-0">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg flex items-center justify-center flex-shrink-0 text-xl" style={{ backgroundColor: category.color + '20' }}>
                    {category.icon}
                  </div>
                  <span className="font-medium text-sm md:text-base truncate">{category.name}</span>
                </div>
                <div className="flex gap-1 md:gap-2 flex-shrink-0">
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
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-lg md:text-xl font-semibold mb-4 text-accent">Kategori Pengeluaran</h2>
          <div className="space-y-2">
            {expenseCategories.map(category => (
              <div
                key={category.id}
                className="flex items-center justify-between p-3 md:p-4 bg-gray-50 rounded-xl"
              >
                <div className="flex items-center gap-2 md:gap-3 flex-1 min-w-0">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg flex items-center justify-center flex-shrink-0 text-xl" style={{ backgroundColor: category.color + '20' }}>
                    {category.icon}
                  </div>
                  <span className="font-medium text-sm md:text-base truncate">{category.name}</span>
                </div>
                <div className="flex gap-1 md:gap-2 flex-shrink-0">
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
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
