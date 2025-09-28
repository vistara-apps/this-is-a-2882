import { useParams, Navigate } from 'react-router-dom'
import { Star, MapPin, Clock } from 'lucide-react'
import BookingForm from '../components/BookingForm'
import { mockServices, mockProfessionals } from '../data/mockData'

const BookingPage = () => {
  const { serviceId } = useParams()
  const service = mockServices.find(s => s.serviceId === serviceId)
  const professional = service ? mockProfessionals.find(p => p.professionalId === service.professionalId) : null

  if (!service || !professional) {
    return <Navigate to="/services" replace />
  }

  return (
    <div className="max-w-4xl mx-auto p-4 lg:p-6">
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Service Details */}
        <div className="space-y-6">
          <div className="card">
            <div className="flex items-start space-x-4 mb-6">
              <img
                src={professional.profileImage}
                alt={professional.name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div className="flex-1">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">{service.name}</h1>
                <p className="text-accent font-medium mb-1">{professional.name}</p>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm text-gray-600">{professional.rating} rating</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-primary">${service.price}</div>
                <div className="text-sm text-gray-500">{service.duration} minutes</div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Service Description</h3>
                <p className="text-gray-700">{service.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center space-x-2 text-gray-600">
                  <Clock className="h-4 w-4" />
                  <span>{service.duration} minutes</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <MapPin className="h-4 w-4" />
                  <span>{service.isAtHome ? 'At-home service' : professional.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Professional Details */}
          <div className="card">
            <h3 className="font-semibold text-gray-900 mb-4">About {professional.name}</h3>
            <p className="text-gray-700 mb-4">{professional.bio}</p>
            
            <div className="space-y-2 text-sm text-gray-600">
              <div><strong>Specialty:</strong> {professional.specialty}</div>
              {professional.salonName && (
                <div><strong>Salon:</strong> {professional.salonName}</div>
              )}
              <div><strong>Location:</strong> {professional.location}</div>
            </div>
          </div>

          {/* Service Includes */}
          <div className="card">
            <h3 className="font-semibold text-gray-900 mb-4">What's Included</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>Professional consultation</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>Premium products included</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>Aftercare recommendations</span>
              </li>
              {service.isAtHome && (
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span>At-home convenience (no travel required)</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Booking Form */}
        <div className="lg:sticky lg:top-6">
          <BookingForm service={service} />
        </div>
      </div>
    </div>
  )
}

export default BookingPage