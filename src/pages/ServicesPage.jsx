import { useState } from 'react'
import { Search, Filter, MapPin, Clock, Star } from 'lucide-react'
import ServiceCard from '../components/ServiceCard'
import { mockServices, mockProfessionals } from '../data/mockData'

const ServicesPage = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedLocation, setSelectedLocation] = useState('all')
  const [sortBy, setSortBy] = useState('popularity')
  const [showAtHome, setShowAtHome] = useState(false)

  const categories = ['all', 'Hair', 'Nails', 'Skincare', 'Makeup']
  const locations = ['all', 'Downtown', 'Midtown', 'Mobile Service']

  const filteredServices = mockServices.filter(service => {
    const professional = mockProfessionals.find(p => p.professionalId === service.professionalId)
    
    // Search filter
    if (searchTerm && !service.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !service.description.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !professional?.name.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false
    }

    // Category filter
    if (selectedCategory !== 'all' && service.category !== selectedCategory) {
      return false
    }

    // Location filter
    if (selectedLocation !== 'all' && professional?.location !== selectedLocation) {
      return false
    }

    // At-home filter
    if (showAtHome && !service.isAtHome) {
      return false
    }

    return true
  })

  const sortedServices = [...filteredServices].sort((a, b) => {
    const professionalA = mockProfessionals.find(p => p.professionalId === a.professionalId)
    const professionalB = mockProfessionals.find(p => p.professionalId === b.professionalId)

    switch (sortBy) {
      case 'price-low':
        return a.price - b.price
      case 'price-high':
        return b.price - a.price
      case 'duration':
        return a.duration - b.duration
      case 'rating':
        return (professionalB?.rating || 0) - (professionalA?.rating || 0)
      default:
        return 0
    }
  })

  return (
    <div className="max-w-6xl mx-auto p-4 lg:p-6">
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
          Beauty Services
        </h1>
        <p className="text-gray-600">
          Book verified professionals for in-salon or at-home services
        </p>
      </div>

      {/* Search and Filters */}
      <div className="card mb-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search services or professionals..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="input-field"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category}
              </option>
            ))}
          </select>

          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="input-field"
          >
            {locations.map(location => (
              <option key={location} value={location}>
                {location === 'all' ? 'All Locations' : location}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="input-field"
          >
            <option value="popularity">Sort by Popularity</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="duration">Duration</option>
            <option value="rating">Rating</option>
          </select>
        </div>

        <div className="flex items-center space-x-4">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={showAtHome}
              onChange={(e) => setShowAtHome(e.target.checked)}
              className="rounded border-gray-300 text-primary focus:ring-primary"
            />
            <span className="text-sm text-gray-700">At-home services only</span>
          </label>
          <div className="text-sm text-gray-600">
            {sortedServices.length} services found
          </div>
        </div>
      </div>

      {/* Services Grid */}
      {sortedServices.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sortedServices.map((service) => (
            <ServiceCard
              key={service.serviceId}
              service={service}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No services found</h3>
          <p className="text-gray-600">
            Try adjusting your search or filter criteria
          </p>
        </div>
      )}

      {/* Popular Professionals */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Popular Professionals</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {mockProfessionals.map((professional) => (
            <div key={professional.professionalId} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-start space-x-4 mb-4">
                <img
                  src={professional.profileImage}
                  alt={professional.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{professional.name}</h3>
                  <p className="text-sm text-accent font-medium">{professional.specialty}</p>
                  <div className="flex items-center space-x-1 mt-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600">{professional.rating}</span>
                  </div>
                </div>
              </div>
              <p className="text-gray-700 text-sm mb-4">{professional.bio}</p>
              <div className="flex items-center justify-between text-sm text-gray-600">
                <div className="flex items-center space-x-1">
                  <MapPin className="h-4 w-4" />
                  <span>{professional.location}</span>
                </div>
                <span className="text-primary font-medium">View Services</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default ServicesPage