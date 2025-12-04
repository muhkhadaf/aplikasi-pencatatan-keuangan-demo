import { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
}

export default function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`bg-white rounded-xl md:rounded-2xl shadow-md p-4 md:p-6 ${className}`}>
      {children}
    </div>
  )
}
