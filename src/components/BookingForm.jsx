import { useState } from 'react'
import { Calendar, Clock, MapPin, CreditCard } from 'lucide-react'
import { useBooking } from '../contexts/BookingContext'
import { useAuth } from '../contexts/AuthContext'
import { mockProfessionals } from '../data/mockData'

const BookingForm = ({ service, variant = 'inline' }) => {
  const { user } = useAuth()
  const { createBooking } = useBooking()
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [location, setLocation] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const professional = mockProfessionals.find(p => p.professionalId === service.professionalId)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const bookingData = {
        userId: user.userId,
        professionalId: service.professionalId,
        serviceId: service.serviceId,
        dateTime: `${selectedDate} ${selectedTime}`,
        location: service.isAtHome ? location : professional?.salonName,
        pricePaid: service.price
      }

      await createBooking(bookingData)
      setSuccess(true)
    } catch (error) {
      console.error('Booking failed:', error)
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="card text-center animate-fade-in">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Booking Confirmed!</h3>
        <p className="text-gray-600 mb-4">
          Your appointment with {professional?.name} has been confirmed for {selectedDate} at {selectedTime}.
        </p>
        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex items-center justify-center space-x-2">
            <Calendar className="h-4 w-4" />
            <span>{selectedDate} at {selectedTime}</span>
          </div>
          <div className="flex items-center justify-center space-x-2">
            <MapPin className="h-4 w-4" />
            <span>{service.isAtHome ? location : professional?.salonName}</span>
          </div>
        </div>
      </div>
    )
  }

  const formContent = (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select Date
        </label>
        <select
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="input-field"
          required
        >
          <option value="">Choose a date</option>
          {professional?.availability.map((day) => (
            <option key={day.date} value={day.date}>
              {new Date(day.date).toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </option>
          ))}
        </select>
      </div>

      {selectedDate && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Time
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {professional?.availability
              .find(day => day.date === selectedDate)?.times
              .map((time) => (
                <button
                  key={time}
                  type="button"
                  onClick={() => setSelectedTime(time)}
                  className={`p-2 text-sm border rounded-md transition-colors ${
                    selectedTime === time
                      ? 'border-primary bg-primary text-white'
                      : 'border-gray-200 hover:border-primary'
                  }`}
                >
                  {time}
                </button>
              ))}
          </div>
        </div>
      )}

      {service.isAtHome && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Your Address
          </label>
          <textarea
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Enter your full address for the at-home service"
            className="input-field"
            rows={3}
            required
          />
        </div>
      )}

      <div className="border-t pt-6">
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg font-semibold">Total:</span>
          <span className="text-2xl font-bold text-primary">${service.price}</span>
        </div>
        
        <button
          type="submit"
          disabled={loading || !selectedDate || !selectedTime || (service.isAtHome && !location)}
          className="btn-primary w-full flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <CreditCard className="h-5 w-5" />
          <span>{loading ? 'Processing...' : 'Confirm & Pay'}</span>
        </button>
      </div>
    </form>
  )

  if (variant === 'modal') {
    return (
      <div className="bg-surface rounded-lg p-6 max-w-md w-full">
        <h3 className="text-xl font-semibold mb-4">Book {service.name}</h3>
        {formContent}
      </div>
    )
  }

  return (
    <div className="card">
      <h3 className="text-xl font-semibold mb-6">Book Your Appointment</h3>
      {formContent}
    </div>
  )
}

export default BookingForm