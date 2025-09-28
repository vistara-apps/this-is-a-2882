import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, Sparkles, Star, MapPin, Clock } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useBooking } from '../contexts/BookingContext'
import ServiceCard from '../components/ServiceCard'
import AIRecommendationCard from '../components/AIRecommendationCard'
import { mockServices, mockProfessionals } from '../data/mockData'

const HomePage = () => {
  const { user } = useAuth()
  const { bookings } = useBooking()
  const [featuredServices] = useState(mockServices.slice(0, 3))
  const [aiRecommendations] = useState([
    {
      id: '1',
      title: 'Warm Balayage for Fall',
      description: 'Based on your hair type and preferences, this warm balayage would complement your skin tone perfectly.',
      image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400&h=300&fit=crop',
      matchPercentage: 92,
      tags: ['Hair Color', 'Balayage', 'Fall Trends']
    },
    {
      id: '2',
      title: 'Classic Bob Cut',
      description: 'A timeless bob that works with your face shape and lifestyle. Low maintenance yet stylish.',
      image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400&h=300&fit=crop',
      matchPercentage: 87,
      tags: ['Haircut', 'Low Maintenance', 'Classic']
    }
  ])

  const upcomingBookings = bookings.filter(booking => 
    booking.status === 'confirmed' && new Date(booking.dateTime) > new Date()
  ).slice(0, 2)

  return (
    <div className="max-w-6xl mx-auto p-4 lg:p-6 space-y-8">
      {/* Welcome Section */}
      <div className="card bg-gradient-to-r from-accent/10 via-primary/10 to-transparent">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
              Welcome back, {user?.name?.split(' ')[0]}! ✨
            </h1>
            <p className="text-gray-600">
              Ready to discover your next beauty transformation?
            </p>
          </div>
          <div className="mt-4 sm:mt-0 flex space-x-3">
            <Link to="/services" className="btn-primary">
              <Calendar className="h-4 w-4 mr-2" />
              Book Service
            </Link>
            <Link to="/recommendations" className="btn-accent">
              <Sparkles className="h-4 w-4 mr-2" />
              AI Styling
            </Link>
          </div>
        </div>
      </div>

      {/* Upcoming Bookings */}
      {upcomingBookings.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Upcoming Appointments</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {upcomingBookings.map((booking) => {
              const service = mockServices.find(s => s.serviceId === booking.serviceId)
              const professional = mockProfessionals.find(p => p.professionalId === booking.professionalId)
              
              return (
                <div key={booking.bookingId} className="card border-l-4 border-primary">
                  <div className="flex items-start space-x-4">
                    <img
                      src={professional?.profileImage}
                      alt={professional?.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{service?.name}</h3>
                      <p className="text-sm text-gray-600">{professional?.name}</p>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4" />
                          <span>{new Date(booking.dateTime).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{new Date(booking.dateTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      )}

      {/* AI Recommendations */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">AI Style Recommendations</h2>
            <p className="text-gray-600">Personalized just for you</p>
          </div>
          <Link 
            to="/recommendations" 
            className="text-accent hover:text-accent/80 font-medium text-sm"
          >
            View All
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {aiRecommendations.map((recommendation) => (
            <AIRecommendationCard
              key={recommendation.id}
              recommendation={recommendation}
            />
          ))}
        </div>
      </section>

      {/* Featured Services */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Featured Services</h2>
            <p className="text-gray-600">Popular choices this week</p>
          </div>
          <Link 
            to="/services" 
            className="text-primary hover:text-primary/80 font-medium text-sm"
          >
            Browse All
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((service) => (
            <ServiceCard
              key={service.serviceId}
              service={service}
              variant="compact"
            />
          ))}
        </div>
      </section>

      {/* Quick Stats */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-primary">{bookings.length}</div>
          <div className="text-sm text-gray-600">Total Bookings</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-accent">4.9</div>
          <div className="text-sm text-gray-600">Avg Rating</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-green-600">2</div>
          <div className="text-sm text-gray-600">Saved Styles</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-purple-600">15</div>
          <div className="text-sm text-gray-600">Beauty Points</div>
        </div>
      </section>
    </div>
  )
}

export default HomePage