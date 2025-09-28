import React from 'react'
import { Bell, Search } from 'lucide-react'
import { ProfileAvatar } from './ProfileAvatar'

export const Header = () => {
  return (
    <header className="bg-surface shadow-sm px-4 py-3 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center space-x-3">
        <ProfileAvatar variant="small" />
        <div>
          <p className="text-sm text-gray-500">Good morning</p>
          <p className="font-semibold text-gray-900">Sarah</p>
        </div>
      </div>
      
      <div className="flex items-center space-x-3">
        <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
          <Search size={20} className="text-gray-600" />
        </button>
        <button className="p-2 rounded-full hover:bg-gray-100 transition-colors relative">
          <Bell size={20} className="text-gray-600" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full"></span>
        </button>
      </div>
    </header>
  )
}