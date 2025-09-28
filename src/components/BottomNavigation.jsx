import React from 'react'
import { Home, Calendar, Sparkles, User } from 'lucide-react'
import clsx from 'clsx'

export const BottomNavigation = ({ currentPage, onNavigate }) => {
  const navItems = [
    { key: 'home', icon: Home, label: 'Home' },
    { key: 'services', icon: Calendar, label: 'Services' },
    { key: 'ai-recommendations', icon: Sparkles, label: 'AI Recs' },
    { key: 'profile', icon: User, label: 'Profile' }
  ]

  return (
    <nav className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-surface border-t border-gray-200 px-4 py-2">
      <div className="flex justify-around">
        {navItems.map(({ key, icon: Icon, label }) => (
          <button
            key={key}
            onClick={() => onNavigate(key)}
            className={clsx(
              'flex flex-col items-center py-2 px-3 rounded-lg transition-colors',
              currentPage === key
                ? 'text-primary bg-primary/10'
                : 'text-gray-500 hover:text-gray-700'
            )}
          >
            <Icon size={20} />
            <span className="text-xs mt-1">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}