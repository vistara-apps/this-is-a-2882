import { Clock, MapPin, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { mockProfessionals } from '../data/mockData'

const ServiceCard = ({ service, variant = 'default' }) => {
  const professional = mockProfessionals.find(p => p.professionalId === service.professionalId)

  if (variant === 'compact') {
    return (
      <div className="card p-4 hover:shadow-lg transition-shadow duration-200">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-gray-900">{service.name}</h3>
          <span className="text-lg font-bold text-primary">${service.price}</span>
        </div>
        <p className="text-sm text-gray-600 mb-3">{service.description}</p>
        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center space-x-1">
            <Clock className="h-3 w-3" />
            <span>{service.duration}min</span>
          </div>
          {service.isAtHome && (
            <div className="flex items-center space-x-1">
              <MapPin className="h-3 w-3" />
              <span>At-home</span>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="card hover:shadow-lg transition-shadow duration-200 animate-fade-in">
      <div className="flex items-start space-x-4 mb-4">
        <img
          src={professional?.profileImage}
          alt={professional?.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 mb-1">{service.name}</h3>
          <p className="text-sm text-gray-600">{professional?.name}</p>
          <div className="flex items-center space-x-1 mt-1">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="text-sm text-gray-600">{professional?.rating}</span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-lg font-bold text-primary">${service.price}</div>
          <div className="text-sm text-gray-500">{service.duration}min</div>
        </div>
      </div>

      <p className="text-gray-700 mb-4">{service.description}</p>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4 text-sm text-gray-600">
          <div className="flex items-center space-x-1">
            <MapPin className="h-4 w-4" />
            <span>{service.isAtHome ? 'At-home service' : professional?.location}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="h-4 w-4" />
            <span>{service.duration} minutes</span>
          </div>
        </div>
      </div>

      <Link
        to={`/booking/${service.serviceId}`}
        className="btn-primary w-full text-center block"
      >
        Book Now
      </Link>
    </div>
  )
}

export default ServiceCard