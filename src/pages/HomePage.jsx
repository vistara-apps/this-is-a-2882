import React from 'react'
import { ChevronRight, MapPin, Star, Calendar, Sparkles } from 'lucide-react'
import { ServiceCard } from '../components/ServiceCard'
import { AIRecommendationCard } from '../components/AIRecommendationCard'
import { useApp } from '../context/AppContext'
import { services, professionals } from '../data/mockData'

export const HomePage = ({ onNavigate, onBookService }) => {
  const { user, recommendations, bookings } = useApp()

  const featuredServices = services.slice(0, 3)
  const featuredProfessionals = professionals.slice(0, 2)
  const latestRecommendation = recommendations[0]
  const upcomingBooking = bookings.find(b => b.status === 'upcoming')

  return (
    <div className="space-y-6 p-4">
      {/* Upcoming Booking Alert */}
      {upcomingBooking && (
        <div className="card bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
          <div className="flex items-center space-x-3">
            <Calendar className="text-primary" size={20} />
            <div className="flex-1">
              <p className="font-medium text-gray-900">Upcoming Appointment</p>
              <p className="text-sm text-gray-600">
                Tomorrow at 2:00 PM with Emma Rodriguez
              </p>
            </div>
            <ChevronRight size={16} className="text-gray-400" />
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <button 
          onClick={() => onNavigate('services')}
          className="card text-left hover:shadow-lg transition-shadow"
        >
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
            <Calendar className="text-primary" size={20} />
          </div>
          <h3 className="font-semibold text-gray-900 text-sm">Book Service</h3>
          <p className="text-xs text-gray-600 mt-1">Find professionals near you</p>
        </button>
        
        <button 
          onClick={() => onNavigate('ai-recommendations')}
          className="card text-left hover:shadow-lg transition-shadow"
        >
          <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mb-3">
            <Sparkles className="text-accent" size={20} />
          </div>
          <h3 className="font-semibold text-gray-900 text-sm">AI Styling</h3>
          <p className="text-xs text-gray-600 mt-1">Get personalized recommendations</p>
        </button>
      </div>

      {/* Latest AI Recommendation */}
      {latestRecommendation && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Your Latest AI Pick</h2>
            <button 
              onClick={() => onNavigate('ai-recommendations')}
              className="text-primary text-sm font-medium"
            >
              See All
            </button>
          </div>
          <AIRecommendationCard 
            recommendation={latestRecommendation}
            onSave={() => {}}
          />
        </div>
      )}

      {/* Featured Services */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Popular Services</h2>
          <button 
            onClick={() => onNavigate('services')}
            className="text-primary text-sm font-medium"
          >
            View All
          </button>
        </div>
        <div className="space-y-3">
          {featuredServices.map(service => {
            const professional = professionals.find(p => 
              p.specialty.toLowerCase().includes(service.category.toLowerCase())
            )
            return (
              <ServiceCard
                key={service.serviceId}
                service={service}
                professional={professional}
                onBook={onBookService}
              />
            )
          })}
        </div>
      </div>

      {/* Top Professionals */}
      <div className="space-y-3">
        <h2 className="text-lg font-semibold text-gray-900">Top Professionals</h2>
        <div className="space-y-3">
          {featuredProfessionals.map(professional => (
            <div key={professional.professionalId} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold">
                    {professional.name.charAt(0)}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{professional.name}</h3>
                  <p className="text-sm text-gray-600">{professional.specialty}</p>
                  <div className="flex items-center space-x-3 mt-1">
                    <div className="flex items-center space-x-1">
                      <Star size={12} fill="currentColor" className="text-yellow-400" />
                      <span className="text-xs text-gray-600">{professional.rating}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPin size={12} className="text-gray-400" />
                      <span className="text-xs text-gray-600">{professional.location}</span>
                    </div>
                  </div>
                </div>
                <ChevronRight size={16} className="text-gray-400" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}