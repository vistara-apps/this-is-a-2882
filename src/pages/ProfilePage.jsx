import { useState } from 'react'
import { Edit, Star, Calendar, Heart, Settings } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useBooking } from '../contexts/BookingContext'
import ProfileAvatar from '../components/ProfileAvatar'
import { mockServices, mockProfessionals } from '../data/mockData'

const ProfilePage = () => {
  const { user } = useAuth()
  const { bookings } = useBooking()
  const [activeTab, setActiveTab] = useState('profile')
  const [editMode, setEditMode] = useState(false)
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    preferences: user?.preferences || {}
  })

  const tabs = [
    { id: 'profile', name: 'Profile', icon: Settings },
    { id: 'bookings', name: 'Bookings', icon: Calendar },
    { id: 'favorites', name: 'Favorites', icon: Heart }
  ]

  const handleSave = () => {
    // In a real app, this would update the user profile via API
    console.log('Saving profile:', formData)
    setEditMode(false)
  }

  const getBookingHistory = () => {
    return bookings.map(booking => {
      const service = mockServices.find(s => s.serviceId === booking.serviceId)
      const professional = mockProfessionals.find(p => p.professionalId === booking.professionalId)
      return { ...booking, service, professional }
    })
  }

  const renderProfileTab = () => (
    <div className="space-y-6">
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Personal Information</h2>
          <button
            onClick={() => setEditMode(!editMode)}
            className="btn-primary flex items-center space-x-2"
          >
            <Edit className="h-4 w-4" />
            <span>{editMode ? 'Cancel' : 'Edit'}</span>
          </button>
        </div>

        <div className="flex items-center space-x-6 mb-8">
          <ProfileAvatar user={user} variant="large" />
          <div>
            <h3 className="text-xl font-semibold text-gray-900">{user?.name}</h3>
            <p className="text-gray-600">{user?.email}</p>
            <div className="flex items-center space-x-1 mt-2">
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <span className="text-sm text-gray-600">4.9 customer rating</span>
            </div>
          </div>
        </div>

        {editMode ? (
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="input-field"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="input-field"
              />
            </div>
            <div className="flex space-x-3">
              <button type="button" onClick={handleSave} className="btn-primary">
                Save Changes
              </button>
              <button type="button" onClick={() => setEditMode(false)} className="btn-accent">
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">Full Name:</span>
                <p className="font-medium">{user?.name}</p>
              </div>
              <div>
                <span className="text-gray-600">Email:</span>
                <p className="font-medium">{user?.email}</p>
              </div>
              <div>
                <span className="text-gray-600">Phone:</span>
                <p className="font-medium">{user?.phone || 'Not provided'}</p>
              </div>
              <div>
                <span className="text-gray-600">Member Since:</span>
                <p className="font-medium">January 2024</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Style Preferences</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
          <div>
            <span className="text-gray-600">Hair Type:</span>
            <p className="font-medium">{user?.preferences?.hairType || 'Not specified'}</p>
          </div>
          <div>
            <span className="text-gray-600">Skin Tone:</span>
            <p className="font-medium">{user?.preferences?.skinTone || 'Not specified'}</p>
          </div>
          <div>
            <span className="text-gray-600">Preferred Services:</span>
            <p className="font-medium">
              {user?.preferences?.preferredServices?.join(', ') || 'Not specified'}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-primary">{bookings.length}</div>
          <div className="text-sm text-gray-600">Total Bookings</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-accent">$480</div>
          <div className="text-sm text-gray-600">Total Spent</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-green-600">2</div>
          <div className="text-sm text-gray-600">Favorite Stylists</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-purple-600">15</div>
          <div className="text-sm text-gray-600">Beauty Points</div>
        </div>
      </div>
    </div>
  )

  const renderBookingsTab = () => {
    const bookingHistory = getBookingHistory()
    
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-900">Booking History</h2>
          <span className="text-sm text-gray-600">{bookingHistory.length} total bookings</span>
        </div>

        {bookingHistory.length > 0 ? (
          <div className="space-y-4">
            {bookingHistory.map((booking) => (
              <div key={booking.bookingId} className="card border-l-4 border-primary">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <img
                      src={booking.professional?.profileImage}
                      alt={booking.professional?.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900">{booking.service?.name}</h3>
                      <p className="text-sm text-gray-600">{booking.professional?.name}</p>
                      <p className="text-sm text-gray-500">
                        {new Date(booking.dateTime).toLocaleDateString()} at{' '}
                        {new Date(booking.dateTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </p>
                    </div>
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
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No bookings yet</h3>
            <p className="text-gray-600">Your booking history will appear here</p>
          </div>
        )}
      </div>
    )
  }

  const renderFavoritesTab = () => (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-900">Favorites</h2>
      
      <div className="grid gap-6 md:grid-cols-2">
        <div className="card">
          <h3 className="font-semibold text-gray-900 mb-4">Favorite Professionals</h3>
          <div className="space-y-3">
            {mockProfessionals.slice(0, 2).map((professional) => (
              <div key={professional.professionalId} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-md">
                <img
                  src={professional.profileImage}
                  alt={professional.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{professional.name}</p>
                  <p className="text-sm text-gray-600">{professional.specialty}</p>
                </div>
                <Heart className="h-5 w-5 text-red-500 fill-current" />
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="font-semibold text-gray-900 mb-4">Saved Styles</h3>
          <div className="space-y-3">
            <div className="p-3 bg-gray-50 rounded-md">
              <p className="font-medium text-gray-900">Honey Balayage</p>
              <p className="text-sm text-gray-600">Warm tones, face-framing</p>
            </div>
            <div className="p-3 bg-gray-50 rounded-md">
              <p className="font-medium text-gray-900">Layered Bob</p>
              <p className="text-sm text-gray-600">Modern, low-maintenance</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="max-w-4xl mx-auto p-4 lg:p-6">
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
          My Profile
        </h1>
        <p className="text-gray-600">
          Manage your account, preferences, and booking history
        </p>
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
        {activeTab === 'profile' && renderProfileTab()}
        {activeTab === 'bookings' && renderBookingsTab()}
        {activeTab === 'favorites' && renderFavoritesTab()}
      </div>
    </div>
  )
}

export default ProfilePage