import React, { useState } from 'react'
import { ArrowLeft, CheckCircle } from 'lucide-react'
import { BookingForm } from '../components/BookingForm'
import { useApp } from '../context/AppContext'

export const BookingPage = ({ service, professional, onNavigate }) => {
  const { addBooking } = useApp()
  const [isBooked, setIsBooked] = useState(false)
  const [bookingDetails, setBookingDetails] = useState(null)

  const handleBookingSubmit = (bookingData) => {
    addBooking(bookingData)
    setBookingDetails(bookingData)
    setIsBooked(true)
  }

  if (isBooked) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center space-y-6 max-w-sm">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle size={40} className="text-green-600" />
          </div>
          
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Booking Confirmed!</h1>
            <p className="text-gray-600">
              Your appointment has been successfully booked.
            </p>
          </div>

          <div className="card text-left">
            <h3 className="font-semibold text-gray-900 mb-3">Booking Details</h3>
            <div className="space-y-2 text-sm">
              <p><span className="text-gray-600">Service:</span> {service.name}</p>
              <p><span className="text-gray-600">Professional:</span> {professional.name}</p>
              <p><span className="text-gray-600">Date & Time:</span> {new Date(bookingDetails.dateTime).toLocaleString()}</p>
              <p><span className="text-gray-600">Total:</span> ${bookingDetails.pricePaid}</p>
            </div>
          </div>

          <div className="space-y-3">
            <button 
              onClick={() => onNavigate('profile')}
              className="w-full btn-primary"
            >
              View in Profile
            </button>
            <button 
              onClick={() => onNavigate('home')}
              className="w-full btn-secondary"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <div className="bg-surface shadow-sm px-4 py-3 flex items-center space-x-3 sticky top-0 z-10">
        <button 
          onClick={() => onNavigate('services')}
          className="p-2 rounded-full hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft size={20} className="text-gray-600" />
        </button>
        <h1 className="text-lg font-semibold text-gray-900">Book Appointment</h1>
      </div>

      {/* Content */}
      <div className="p-4">
        <BookingForm
          service={service}
          professional={professional}
          onSubmit={handleBookingSubmit}
        />
      </div>
    </div>
  )
}