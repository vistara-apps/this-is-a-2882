import React, { useState } from 'react'
import { Search, Filter, MapPin } from 'lucide-react'
import { ServiceCard } from '../components/ServiceCard'
import { services, professionals } from '../data/mockData'

export const ServicesPage = ({ onNavigate, onBookService }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [locationFilter, setLocationFilter] = useState('all')

  const categories = ['all', 'Hair', 'Skincare', 'Beauty']
  const locations = ['all', 'at-home', 'salon']

  const filteredServices = services.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory
    const matchesLocation = locationFilter === 'all' || 
                           (locationFilter === 'at-home' && service.isAtHome) ||
                           (locationFilter === 'salon' && !service.isAtHome)
    
    return matchesSearch && matchesCategory && matchesLocation
  })

  return (
    <div className="space-y-4 p-4">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Beauty Services</h1>
        <p className="text-gray-600">Find and book professional beauty services</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search services..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
        />
      </div>

      {/* Filters */}
      <div className="space-y-3">
        <div className="flex items-center space-x-2">
          <Filter size={16} className="text-gray-600" />
          <span className="text-sm font-medium text-gray-700">Filters</span>
        </div>
        
        {/* Category Filter */}
        <div>
          <p className="text-sm font-medium text-gray-700 mb-2">Category</p>
          <div className="flex space-x-2 overflow-x-auto pb-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category === 'all' ? 'All Categories' : category}
              </button>
            ))}
          </div>
        </div>

        {/* Location Filter */}
        <div>
          <p className="text-sm font-medium text-gray-700 mb-2">Location</p>
          <div className="flex space-x-2">
            {locations.map(location => (
              <button
                key={location}
                onClick={() => setLocationFilter(location)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  locationFilter === location
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {location === 'at-home' && <MapPin size={14} />}
                <span>
                  {location === 'all' ? 'All Locations' : 
                   location === 'at-home' ? 'At Home' : 'Salon'}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">
            Available Services ({filteredServices.length})
          </h2>
        </div>

        {filteredServices.length > 0 ? (
          <div className="space-y-3">
            {filteredServices.map(service => {
              const professional = professionals.find(p => 
                p.specialty.toLowerCase().includes(service.category.toLowerCase())
              )
              return (
                <ServiceCard
                  key={service.serviceId}
                  service={service}
                  professional={professional}
                  variant="detailed"
                  onBook={onBookService}
                />
              )
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search size={24} className="text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No services found</h3>
            <p className="text-gray-600">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  )
}