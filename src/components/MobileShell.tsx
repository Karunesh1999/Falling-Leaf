import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

interface MobileShellProps {
  children: React.ReactNode
  className?: string
}

export const MobileShell: React.FC<MobileShellProps> = ({ children, className = '' }) => {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div
      className={`min-h-screen w-full max-w-[430px] mx-auto bg-background flex flex-col overflow-x-hidden ${className}`}
    >
      {children}
    </div>
  )
}
