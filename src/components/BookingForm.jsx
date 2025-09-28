import React, { useState } from 'react'
import { Calendar, Clock, MapPin, CreditCard } from 'lucide-react'

export const BookingForm = ({ service, professional, onSubmit, variant = 'inline' }) => {
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [location, setLocation] = useState('at-home')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    const bookingData = {
      serviceId: service.serviceId,
      professionalId: professional.professionalId,
      dateTime: `${selectedDate}T${selectedTime}:00Z`,
      location,
      pricePaid: service.price
    }
    
    await new Promise(resolve => setTimeout(resolve, 1000)) // Simulate API call
    onSubmit(bookingData)
    setIsSubmitting(false)
  }

  const availableDates = [
    '2024-01-15',
    '2024-01-16',
    '2024-01-17',
    '2024-01-18',
    '2024-01-19'
  ]

  const availableTimes = [
    '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'
  ]

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Service Summary */}
      <div className="card">
        <h3 className="font-semibold text-gray-900 mb-2">Booking Summary</h3>
        <div className="space-y-2 text-sm">
          <p><span className="text-gray-600">Service:</span> {service.name}</p>
          <p><span className="text-gray-600">Professional:</span> {professional.name}</p>
          <p><span className="text-gray-600">Duration:</span> {service.duration} minutes</p>
          <p><span className="text-gray-600">Price:</span> ${service.price}</p>
        </div>
      </div>

      {/* Date Selection */}
      <div className="space-y-3">
        <label className="flex items-center space-x-2 text-sm font-medium text-gray-700">
          <Calendar size={16} />
          <span>Select Date</span>
        </label>
        <div className="grid grid-cols-3 gap-2">
          {availableDates.map(date => (
            <button
              key={date}
              type="button"
              onClick={() => setSelectedDate(date)}
              className={`p-3 text-sm rounded-lg border transition-colors ${
                selectedDate === date
                  ? 'border-primary bg-primary text-white'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              {new Date(date).toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric' 
              })}
            </button>
          ))}
        </div>
      </div>

      {/* Time Selection */}
      <div className="space-y-3">
        <label className="flex items-center space-x-2 text-sm font-medium text-gray-700">
          <Clock size={16} />
          <span>Select Time</span>
        </label>
        <div className="grid grid-cols-4 gap-2">
          {availableTimes.map(time => (
            <button
              key={time}
              type="button"
              onClick={() => setSelectedTime(time)}
              className={`p-2 text-sm rounded-lg border transition-colors ${
                selectedTime === time
                  ? 'border-primary bg-primary text-white'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              {time}
            </button>
          ))}
        </div>
      </div>

      {/* Location Selection */}
      <div className="space-y-3">
        <label className="flex items-center space-x-2 text-sm font-medium text-gray-700">
          <MapPin size={16} />
          <span>Location</span>
        </label>
        <div className="space-y-2">
          <label className="flex items-center space-x-3">
            <input
              type="radio"
              name="location"
              value="at-home"
              checked={location === 'at-home'}
              onChange={(e) => setLocation(e.target.value)}
              className="text-primary"
            />
            <span className="text-sm">At-home service (+$20 travel fee)</span>
          </label>
          <label className="flex items-center space-x-3">
            <input
              type="radio"
              name="location"
              value="salon"
              checked={location === 'salon'}
              onChange={(e) => setLocation(e.target.value)}
              className="text-primary"
            />
            <span className="text-sm">At salon ({professional.salonName})</span>
          </label>
        </div>
      </div>

      {/* Payment Method */}
      <div className="card">
        <div className="flex items-center space-x-2 mb-3">
          <CreditCard size={16} className="text-gray-600" />
          <span className="text-sm font-medium text-gray-700">Payment Method</span>
        </div>
        <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
          <div className="w-8 h-5 bg-gradient-to-r from-blue-600 to-blue-400 rounded"></div>
          <span className="text-sm">•••• 4242</span>
          <span className="text-xs text-gray-500 ml-auto">Visa</span>
        </div>
      </div>

      {/* Total */}
      <div className="card bg-gray-50">
        <div className="flex justify-between items-center">
          <span className="font-medium text-gray-900">Total</span>
          <span className="text-lg font-semibold text-gray-900">
            ${service.price + (location === 'at-home' ? 20 : 0)}
          </span>
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={!selectedDate || !selectedTime || isSubmitting}
        className="w-full btn-primary py-4 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Booking...' : 'Confirm Booking'}
      </button>
    </form>
  )
}