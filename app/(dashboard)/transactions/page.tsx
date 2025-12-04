'use client'

import { useState, lazy, Suspense } from 'react'
import { useToast } from '@/components/ui/ToastContainer'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import TransactionList from '@/components/TransactionList'
import TransactionFilters from '@/components/TransactionFilters'
import { Transaction, Category, Account } from '@/lib/types'
import { PlusIcon } from '@heroicons/react/24/outline'
import { mockTransactions, mockCategories, mockAccounts } from '@/lib/mockData'

// Lazy load heavy components
const Modal = lazy(() => import('@/components/ui/Modal'))
const ConfirmDialog = lazy(() => import('@/components/ui/ConfirmDialog'))
const TransactionForm = lazy(() => import('@/components/TransactionForm'))

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions)
  const [categories] = useState<Category[]>(mockCategories)
  const [accounts, setAccounts] = useState<Account[]>(mockAccounts)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null)
  const [filters, setFilters] = useState({
    search: '',
    type: '',
    category: '',
    account: '',
    dateFrom: '',
    dateTo: ''
  })
  const { showToast } = useToast()

  const handleEdit = (transaction: Transaction) => {
    setEditingTransaction(transaction)
    setIsModalOpen(true)
  }

  const handleDeleteClick = (id: string) => {
    setDeleteId(id)
    setIsConfirmOpen(true)
  }

  const handleDeleteConfirm = () => {
    if (!deleteId) return

    const transactionToDelete = transactions.find(t => t.id === deleteId)
    
    if (transactionToDelete) {
      // Update account balance
      const updatedAccounts = accounts.map(account => {
        if (account.id === transactionToDelete.account_id) {
          const adjustment = transactionToDelete.type === 'income' 
            ? -transactionToDelete.amount 
            : transactionToDelete.amount
          return { ...account, balance: account.balance + adjustment }
        }
        return account
      })
      setAccounts(updatedAccounts)
    }

    // Remove transaction
    setTransactions(transactions.filter(t => t.id !== deleteId))
    showToast('Transaksi berhasil dihapus!', 'success')
    setIsConfirmOpen(false)
    setDeleteId(null)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingTransaction(null)
  }

  const handleSuccess = (transaction: Transaction) => {
    if (editingTransaction) {
      // Update existing transaction
      setTransactions(transactions.map(t => 
        t.id === transaction.id ? transaction : t
      ))
      showToast('Transaksi berhasil diperbarui!', 'success')
    } else {
      // Add new transaction
      setTransactions([transaction, ...transactions])
      showToast('Transaksi berhasil ditambahkan!', 'success')
    }
    
    // Update account balance
    const updatedAccounts = accounts.map(account => {
      if (account.id === transaction.account_id) {
        const adjustment = transaction.type === 'income' 
          ? transaction.amount 
          : -transaction.amount
        return { ...account, balance: account.balance + adjustment }
      }
      return account
    })
    setAccounts(updatedAccounts)
    
    handleCloseModal()
  }

  const filteredTransactions = transactions.filter(t => {
    if (filters.search && !t.notes?.toLowerCase().includes(filters.search.toLowerCase())) return false
    if (filters.type && t.type !== filters.type) return false
    if (filters.category && t.category_id !== filters.category) return false
    if (filters.account && t.account_id !== filters.account) return false
    if (filters.dateFrom && t.date < filters.dateFrom) return false
    if (filters.dateTo && t.date > filters.dateTo) return false
    return true
  })

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Transaksi</h1>
          <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-semibold rounded-full">
            DEMO
          </span>
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="w-full sm:w-auto flex items-center justify-center">
          <PlusIcon className="w-5 h-5 mr-2" />
          <span>Tambah</span>
        </Button>
      </div>

      <Card>
        <TransactionFilters
          filters={filters}
          setFilters={setFilters}
          categories={categories}
          accounts={accounts}
        />
      </Card>

      <Card>
        <TransactionList
          transactions={filteredTransactions}
          onEdit={handleEdit}
          onDelete={handleDeleteClick}
        />
      </Card>

      <Suspense fallback={<div />}>
        <Modal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          title={editingTransaction ? 'Edit Transaksi' : 'Tambah Transaksi'}
        >
          <TransactionForm
            transaction={editingTransaction}
            categories={categories}
            accounts={accounts}
            onSuccess={handleSuccess}
            onCancel={handleCloseModal}
          />
        </Modal>

        <ConfirmDialog
          isOpen={isConfirmOpen}
          onClose={() => setIsConfirmOpen(false)}
          onConfirm={handleDeleteConfirm}
          title="Hapus Transaksi"
          message="Apakah Anda yakin ingin menghapus transaksi ini? Saldo akun akan dikembalikan."
          confirmText="Hapus"
          cancelText="Batal"
          type="danger"
        />
      </Suspense>
    </div>
  )
}
