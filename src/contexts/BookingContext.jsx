import { createContext, useContext, useState } from 'react'

const BookingContext = createContext()

export const useBooking = () => {
  const context = useContext(BookingContext)
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider')
  }
  return context
}

export const BookingProvider = ({ children }) => {
  const [bookings, setBookings] = useState([])
  const [currentBooking, setCurrentBooking] = useState(null)

  const createBooking = async (bookingData) => {
    try {
      const newBooking = {
        bookingId: Date.now().toString(),
        ...bookingData,
        status: 'confirmed',
        timestamp: new Date().toISOString()
      }
      
      setBookings(prev => [...prev, newBooking])
      setCurrentBooking(newBooking)
      return newBooking
    } catch (error) {
      console.error('Booking creation failed:', error)
      throw error
    }
  }

  const cancelBooking = async (bookingId) => {
    try {
      setBookings(prev => 
        prev.map(booking => 
          booking.bookingId === bookingId 
            ? { ...booking, status: 'cancelled' }
            : booking
        )
      )
      return true
    } catch (error) {
      console.error('Booking cancellation failed:', error)
      return false
    }
  }

  const value = {
    bookings,
    currentBooking,
    createBooking,
    cancelBooking,
    setCurrentBooking
  }

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  )
}