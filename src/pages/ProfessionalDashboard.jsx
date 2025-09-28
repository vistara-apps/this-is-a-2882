import { useState } from 'react'
import { Calendar, DollarSign, Users, Clock, Star, Bell } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useBooking } from '../contexts/BookingContext'
import { mockServices, mockProfessionals } from '../data/mockData'

const ProfessionalDashboard = () => {
  const { user } = useAuth()
  const { bookings } = useBooking()
  const [activeTab, setActiveTab] = useState('overview')

  // Mock professional data
  const professionalData = mockProfessionals[0] // Assume current user is first professional
  const professionalBookings = bookings.filter(booking => 
    booking.professionalId === professionalData.professionalId
  )

  const tabs = [
    { id: 'overview', name: 'Overview', icon: DollarSign },
    { id: 'bookings', name: 'Bookings', icon: Calendar },
    { id: 'services', name: 'Services', icon: Clock },
    { id: 'clients', name: 'Clients', icon: Users }
  ]

  const renderOverviewTab = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card text-center">
          <Calendar className="h-8 w-8 text-primary mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900">{professionalBookings.length}</div>
          <div className="text-sm text-gray-600">Total Bookings</div>
        </div>
        <div className="card text-center">
          <DollarSign className="h-8 w-8 text-green-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900">$2,340</div>
          <div className="text-sm text-gray-600">This Month</div>
        </div>
        <div className="card text-center">
          <Star className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900">4.9</div>
          <div className="text-sm text-gray-600">Rating</div>
        </div>
        <div className="card text-center">
          <Users className="h-8 w-8 text-accent mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900">43</div>
          <div className="text-sm text-gray-600">Active Clients</div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
        <div className="space-y-3">
          <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-md">
            <Bell className="h-5 w-5 text-blue-600" />
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">New booking from Sarah Johnson</p>
              <p className="text-xs text-gray-600">Balayage Color Treatment - Tomorrow 2:00 PM</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-md">
            <Star className="h-5 w-5 text-green-600" />
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">New 5-star review received</p>
              <p className="text-xs text-gray-600">"Amazing work! My hair looks perfect!" - Maria Rodriguez</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-md">
            <Calendar className="h-5 w-5 text-yellow-600" />
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">Schedule reminder</p>
              <p className="text-xs text-gray-600">You have 3 appointments tomorrow</p>
            </div>
          </div>
        </div>
      </div>

      {/* Earnings Chart Placeholder */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Earnings</h3>
        <div className="h-64 bg-gray-50 rounded-md flex items-center justify-center">
          <div className="text-center">
            <DollarSign className="h-12 w-12 text-gray-400 mx-auto mb-2" />
            <p className="text-gray-600">Earnings chart would go here</p>
          </div>
        </div>
      </div>
    </div>
  )

  const renderBookingsTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900">Your Bookings</h2>
        <div className="flex space-x-2">
          <button className="btn-primary">Add Availability</button>
          <button className="btn-accent">Block Time</button>
        </div>
      </div>

      {professionalBookings.length > 0 ? (
        <div className="space-y-4">
          {professionalBookings.map((booking) => {
            const service = mockServices.find(s => s.serviceId === booking.serviceId)
            return (
              <div key={booking.bookingId} className="card border-l-4 border-primary">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900">{service?.name}</h3>
                    <p className="text-sm text-gray-600">Client: {booking.userId}</p>
                    <p className="text-sm text-gray-500">
                      {new Date(booking.dateTime).toLocaleDateString()} at{' '}
                      {new Date(booking.dateTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                      booking.status === 'confirmed' 
                        ? 'bg-green-100 text-green-800'
                        : booking.status === 'cancelled'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {booking.status}
                    </span>
                    <p className="text-sm font-medium text-gray-900 mt-1">${booking.pricePaid}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="text-center py-8">
          <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No bookings yet</h3>
          <p className="text-gray-600">Your upcoming bookings will appear here</p>
        </div>
      )}
    </div>
  )

  const renderServicesTab = () => {
    const professionalServices = mockServices.filter(service => 
      service.professionalId === professionalData.professionalId
    )

    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-900">Your Services</h2>
          <button className="btn-primary">Add New Service</button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {professionalServices.map((service) => (
            <div key={service.serviceId} className="card">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-semibold text-gray-900">{service.name}</h3>
                  <p className="text-sm text-gray-600">{service.category}</p>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-primary">${service.price}</div>
                  <div className="text-sm text-gray-500">{service.duration}min</div>
                </div>
              </div>
              <p className="text-gray-700 text-sm mb-4">{service.description}</p>
              <div className="flex justify-between items-center">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  service.isAtHome 
                    ? 'bg-accent/10 text-accent'
                    : 'bg-primary/10 text-primary'
                }`}>
                  {service.isAtHome ? 'At-home' : 'In-salon'}
                </span>
                <button className="text-sm text-gray-600 hover:text-gray-900">Edit</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  const renderClientsTab = () => (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-900">Your Clients</h2>
      
      <div className="card">
        <div className="text-center py-8">
          <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Client Management</h3>
          <p className="text-gray-600">Your client list and communication tools will be available here</p>
        </div>
      </div>
    </div>
  )

  return (
    <div className="max-w-6xl mx-auto p-4 lg:p-6">
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
          Professional Dashboard
        </h1>
        <p className="text-gray-600">
          Welcome back, {professionalData.name}
        </p>
      </div>

      {/* Professional Info Card */}
      <div className="card mb-8 bg-gradient-to-r from-accent/10 to-primary/10">
        <div className="flex items-center space-x-4">
          <img
            src={professionalData.profileImage}
            alt={professionalData.name}
            className="w-16 h-16 rounded-full object-cover"
          />
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-gray-900">{professionalData.name}</h2>
            <p className="text-accent font-medium">{professionalData.specialty}</p>
            <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                <span>{professionalData.rating} rating</span>
              </div>
              <span>•</span>
              <span>{professionalData.location}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="card mb-8">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.name}</span>
                </button>
              )
            })}
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      <div className="animate-fade-in">
        {activeTab === 'overview' && renderOverviewTab()}
        {activeTab === 'bookings' && renderBookingsTab()}
        {activeTab === 'services' && renderServicesTab()}
        {activeTab === 'clients' && renderClientsTab()}
      </div>
    </div>
  )
}

export default ProfessionalDashboard