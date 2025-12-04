'use client'

import { useState } from 'react'
import { useToast } from '@/components/ui/ToastContainer'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { User as UserIcon, Lock, Save } from 'lucide-react'
import { mockUser } from '@/lib/mockData'

export default function ProfilePage() {
  const [name, setName] = useState(mockUser.name)
  const [email, setEmail] = useState(mockUser.email)
  const { showToast } = useToast()

  const handleAction = (action: string) => {
    showToast(`Fitur ${action} tidak tersedia di mode demo`, 'info')
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Kelola Akun</h1>
          <p className="text-gray-600 mt-1">Perbarui informasi profil dan keamanan akun Anda</p>
        </div>
        <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-semibold rounded-full">
          DEMO
        </span>
      </div>

      {/* Profile Information */}
      <Card>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white">
            <UserIcon className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-800">Informasi Profil</h2>
            <p className="text-sm text-gray-500">Perbarui nama dan email Anda</p>
          </div>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); handleAction('update profil'); }} className="space-y-4">
          <Input
            label="Nama"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Masukkan nama Anda"
          />

          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email@example.com"
          />

          <Button type="submit" className="w-full md:w-auto">
            <Save className="w-4 h-4 mr-2" />
            Simpan Perubahan
          </Button>
        </form>
      </Card>

      {/* Change Password */}
      <Card>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-soft flex items-center justify-center text-white">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-800">Ubah Password</h2>
            <p className="text-sm text-gray-500">Perbarui password untuk keamanan akun</p>
          </div>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); handleAction('ubah password'); }} className="space-y-4">
          <Input
            label="Password Baru"
            type="password"
            placeholder="Masukkan password baru"
          />

          <Input
            label="Konfirmasi Password Baru"
            type="password"
            placeholder="Konfirmasi password baru"
          />

          <Button type="submit" className="w-full md:w-auto">
            <Lock className="w-4 h-4 mr-2" />
            Ubah Password
          </Button>
        </form>
      </Card>

      {/* Account Info */}
      <Card>
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Informasi Akun</h2>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between py-2 border-b border-gray-100">
            <span className="text-gray-600">User ID</span>
            <span className="text-gray-800 font-mono text-xs">{mockUser.id}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-100">
            <span className="text-gray-600">Tanggal Bergabung</span>
            <span className="text-gray-800">1 Januari 2024</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-gray-600">Terakhir Login</span>
            <span className="text-gray-800">Hari ini</span>
          </div>
        </div>
      </Card>
    </div>
  )
}
