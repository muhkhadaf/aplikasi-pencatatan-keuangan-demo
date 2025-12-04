'use client'

import { useEffect, useState } from 'react'
import { User as UserIcon, ChevronDown, Menu } from 'lucide-react'
import Link from 'next/link'
import { mockUser } from '@/lib/mockData'

interface HeaderProps {
  onMenuClick?: () => void
}

export default function Header({ onMenuClick }: HeaderProps) {
  const [greeting, setGreeting] = useState('')
  const [showDropdown, setShowDropdown] = useState(false)

  useEffect(() => {
    // Set greeting based on time
    const hour = new Date().getHours()
    if (hour >= 5 && hour < 12) {
      setGreeting('Selamat Pagi')
    } else if (hour >= 12 && hour < 18) {
      setGreeting('Selamat Siang')
    } else {
      setGreeting('Selamat Malam')
    }
  }, [])

  const getUserName = () => {
    return mockUser.name
  }

  return (
    <header className="bg-white border-b border-gray-200 px-4 md:px-6 py-3 md:py-4 sticky top-0 z-40">
      <div className="flex items-center justify-between gap-2 md:gap-4">
        {/* Left Side - Logo/Brand + Menu Button */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <Menu className="w-5 h-5 text-gray-700" />
          </button>
          <h1 className="text-base md:text-xl font-bold text-primary lg:hidden">
            KhadaFinance
          </h1>
        </div>

        {/* Desktop Greeting Section */}
        <div className="hidden lg:block flex-1 min-w-0">
          <h1 className="text-xl font-semibold text-gray-800 truncate">
            {greeting}, <span className="text-primary">{getUserName()}</span>
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Kelola keuangan Anda dengan mudah
          </p>
        </div>

        {/* Right Side - Welcome + Profile */}
        <div className="flex items-center gap-2 md:gap-3 flex-shrink-0">
          {/* Mobile Welcome Text */}
          <div className="lg:hidden text-right">
            <p className="text-xs font-medium text-gray-600 leading-tight">{greeting}</p>
            <p className="text-xs font-semibold text-primary leading-tight truncate max-w-[100px]">
              {getUserName()}
            </p>
          </div>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="flex items-center gap-2 md:gap-3 p-1.5 md:px-4 md:py-2 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white flex-shrink-0">
                <UserIcon className="w-4 h-4 md:w-5 md:h-5" />
              </div>
              <div className="hidden lg:block text-left">
                <p className="text-sm font-medium text-gray-800">{getUserName()}</p>
                <p className="text-xs text-gray-500 truncate max-w-[150px]">{mockUser.email}</p>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-500 hidden lg:block" />
            </button>

            {showDropdown && (
              <>
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setShowDropdown(false)}
                />
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-20">
                  <div className="px-4 py-2 border-b border-gray-100 lg:hidden">
                    <p className="text-sm font-medium text-gray-800 truncate">{getUserName()}</p>
                    <p className="text-xs text-gray-500 truncate">{mockUser.email}</p>
                  </div>
                  <Link
                    href="/profile"
                    onClick={() => setShowDropdown(false)}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    Kelola Akun
                  </Link>
                  <button
                    onClick={() => {
                      alert('Mode demo - Logout tidak tersedia')
                      setShowDropdown(false)
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                  >
                    Keluar
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
