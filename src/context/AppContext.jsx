import React, { createContext, useContext, useState } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState({
    userId: '1',
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    preferences: {
      hairType: 'Wavy',
      skinTone: 'Medium',
      preferredServices: ['Haircut', 'Color', 'Facial'],
      budgetRange: '$50-100'
    },
    styleHistory: [],
    favoriteServices: [],
    favoriteProfessionals: []
  })

  const [bookings, setBookings] = useState([
    {
      bookingId: '1',
      userId: '1',
      professionalId: '1',
      serviceId: '1',
      dateTime: '2024-01-15T14:00:00Z',
      status: 'upcoming',
      pricePaid: 85
    }
  ])

  const [recommendations, setRecommendations] = useState([
    {
      recommendationId: '1',
      userId: '1',
      type: 'style',
      data: {
        title: 'Layered Bob with Highlights',
        description: 'Perfect for your face shape and hair texture',
        confidence: 0.92,
        imageUrl: '/api/placeholder/300/400'
      },
      timestamp: new Date().toISOString()
    }
  ])

  const addBooking = (booking) => {
    const newBooking = {
      ...booking,
      bookingId: Date.now().toString(),
      userId: user.userId,
      status: 'upcoming'
    }
    setBookings(prev => [...prev, newBooking])
  }

  const addRecommendation = (recommendation) => {
    const newRecommendation = {
      ...recommendation,
      recommendationId: Date.now().toString(),
      userId: user.userId,
      timestamp: new Date().toISOString()
    }
    setRecommendations(prev => [...prev, newRecommendation])
  }

  const value = {
    user,
    setUser,
    bookings,
    addBooking,
    recommendations,
    addRecommendation
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}