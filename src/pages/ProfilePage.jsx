import React, { useState } from 'react'
import { Edit2, Calendar, Heart, Star, Settings, LogOut } from 'lucide-react'
import { ProfileAvatar } from '../components/ProfileAvatar'
import { ServiceCard } from '../components/ServiceCard'
import { useApp } from '../context/AppContext'
import { services, professionals } from '../data/mockData'

export const ProfilePage = ({ onNavigate }) => {
  const { user, bookings } = useApp()
  const [activeTab, setActiveTab] = useState('profile')

  const tabs = [
    { key: 'profile', label: 'Profile' },
    { key: 'history', label: 'History' },
    { key: 'favorites', label: 'Favorites' }
  ]

  const recentBookings = bookings.slice(0, 3)

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-6">
            {/* Profile Info */}
            <div className="card">
              <div className="flex items-center space-x-4 mb-4">
                <ProfileAvatar variant="large" name={user.name} />
                <div className="flex-1">
                  <h2 className="text-xl font-semibold text-gray-900">{user.name}</h2>
                  <p className="text-gray-600">{user.email}</p>
                </div>
                <button className="p-2 text-gray-400 hover:text-gray-600">
                  <Edit2 size={20} />
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">{bookings.length}</p>
                  <p className="text-sm text-gray-600">Total Bookings</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-accent">4.8</p>
                  <p className="text-sm text-gray-600">Avg Rating</p>
                </div>
              </div>
            </div>

            {/* Preferences */}
            <div className="card">
              <h3 className="font-semibold text-gray-900 mb-3">Beauty Preferences</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Hair Type</span>
                  <span className="font-medium">{user.preferences.hairType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Skin Tone</span>
                  <span className="font-medium">{user.preferences.skinTone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Budget Range</span>
                  <span className="font-medium">{user.preferences.budgetRange}</span>
                </div>
              </div>
            </div>

            {/* Preferred Services */}
            <div className="card">
              <h3 className="font-semibold text-gray-900 mb-3">Preferred Services</h3>
              <div className="flex flex-wrap gap-2">
                {user.preferences.preferredServices.map(service => (
                  <span 
                    key={service}
                    className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )

      case 'history':
        return (
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900">Service History</h3>
            {recentBookings.length > 0 ? (
              <div className="space-y-3">
                {recentBookings.map(booking => {
                  const service = services.find(s => s.serviceId === booking.serviceId)
                  const professional = professionals.find(p => p.professionalId === booking.professionalId)
                  return service ? (
                    <div key={booking.bookingId} className="card">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-gray-900">{service.name}</h4>
                          <p className="text-sm text-gray-600">with {professional?.name}</p>
                          <p className="text-xs text-gray-500">
                            {new Date(booking.dateTime).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-gray-900">${booking.pricePaid}</p>
                          <div className="flex items-center space-x-1 mt-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                size={12}
                                className={i < 4 ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : null
                })}
              </div>
            ) : (
              <div className="text-center py-8">
                <Calendar size={48} className="text-gray-300 mx-auto mb-4" />
                <p className="text-gray-600">No service history yet</p>
              </div>
            )}
          </div>
        )

      case 'favorites':
        return (
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900">Favorite Services</h3>
            <div className="text-center py-8">
              <Heart size={48} className="text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600">No favorites saved yet</p>
              <button 
                onClick={() => onNavigate('services')}
                className="btn-primary mt-4"
              >
                Browse Services
              </button>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="space-y-6 p-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
        <button className="p-2 text-gray-400 hover:text-gray-600">
          <Settings size={20} />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 p-1 bg-gray-100 rounded-lg">
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex-1 py-2 px-3 text-sm font-medium rounded-md transition-colors ${
              activeTab === tab.key
                ? 'bg-surface text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {renderTabContent()}

      {/* Logout */}
      <div className="pt-6">
        <button className="w-full flex items-center justify-center space-x-2 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
          <LogOut size={20} />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  )
}