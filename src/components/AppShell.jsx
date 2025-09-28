import React from 'react'
import { Header } from './Header'
import { BottomNavigation } from './BottomNavigation'

export const AppShell = ({ children, currentPage, onNavigate }) => {
  return (
    <div className="min-h-screen bg-bg flex flex-col max-w-md mx-auto relative">
      <Header />
      <main className="flex-1 pb-20 overflow-y-auto">
        {children}
      </main>
      <BottomNavigation currentPage={currentPage} onNavigate={onNavigate} />
    </div>
  )
}