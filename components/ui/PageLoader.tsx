'use client'

import { useEffect, useState } from 'react'

export default function PageLoader() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer)
          return 100
        }
        return prev + 10
      })
    }, 100)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="fixed top-0 left-0 right-0 z-[200]">
      <div 
        className="h-1 bg-gradient-to-r from-primary via-secondary to-accent transition-all duration-300"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}
