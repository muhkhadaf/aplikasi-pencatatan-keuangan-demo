'use client'

import { useState } from 'react'
import { useToast } from '@/components/ui/ToastContainer'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { Account } from '@/lib/types'
import { PlusIcon, PencilIcon, TrashIcon, ArrowsRightLeftIcon } from '@heroicons/react/24/outline'
import { mockAccounts } from '@/lib/mockData'

export default function AccountsPage() {
  const [accounts] = useState<Account[]>(mockAccounts)
  const { showToast } = useToast()

  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0)

  const handleAction = (action: string) => {
    showToast(`Fitur ${action} tidak tersedia di mode demo`, 'info')
  }

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Akun & Dompet</h1>
          <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-semibold rounded-full">
            DEMO
          </span>
        </div>
        <div className="flex gap-2 md:gap-3 w-full sm:w-auto">
          <Button 
            variant="secondary" 
            onClick={() => handleAction('transfer')} 
            className="flex-1 sm:flex-none flex items-center justify-center" 
            size="sm"
          >
            <ArrowsRightLeftIcon className="w-5 h-5 mr-2" />
            <span>Transfer</span>
          </Button>
          <Button 
            onClick={() => handleAction('tambah akun')} 
            className="flex-1 sm:flex-none flex items-center justify-center" 
            size="sm"
          >
            <PlusIcon className="w-5 h-5 mr-2" />
            <span>Tambah</span>
          </Button>
        </div>
      </div>

      <Card className="bg-gradient-to-br from-primary to-secondary text-white">
        <h2 className="text-sm md:text-lg opacity-90 mb-2">Total Saldo</h2>
        <p className="text-2xl md:text-4xl font-bold truncate">Rp {totalBalance.toLocaleString('id-ID')}</p>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {accounts.map(account => (
          <div key={account.id} style={{ borderLeft: `4px solid ${account.color}` }} className="rounded-xl">
            <Card className="border-l-0 rounded-l-none">
              <div className="flex items-start justify-between mb-3 md:mb-4">
                <div className="flex-1 min-w-0">
                  <h3 className="text-base md:text-lg font-semibold truncate">{account.name}</h3>
                  <p className="text-xs md:text-sm text-gray-500 capitalize">{account.type}</p>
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
              <p className="text-xl md:text-2xl font-bold text-primary truncate">
                Rp {account.balance.toLocaleString('id-ID')}
              </p>
            </Card>
          </div>
        ))}
      </div>
    </div>
  )
}
