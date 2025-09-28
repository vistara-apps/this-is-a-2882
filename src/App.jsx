import React, { useState } from 'react'
import { AppShell } from './components/AppShell'
import { HomePage } from './pages/HomePage'
import { ServicesPage } from './pages/ServicesPage'
import { AIRecommendationsPage } from './pages/AIRecommendationsPage'
import { ProfilePage } from './pages/ProfilePage'
import { BookingPage } from './pages/BookingPage'
import { AuthPage } from './pages/AuthPage'
import { AppProvider } from './context/AppContext'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [selectedService, setSelectedService] = useState(null)
  const [selectedProfessional, setSelectedProfessional] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const handleBookService = (service, professional) => {
    setSelectedService(service)
    setSelectedProfessional(professional)
    setCurrentPage('booking')
  }

  if (!isAuthenticated) {
    return (
      <AppProvider>
        <AuthPage onLogin={() => setIsAuthenticated(true)} />
      </AppProvider>
    )
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} onBookService={handleBookService} />
      case 'services':
        return <ServicesPage onNavigate={setCurrentPage} onBookService={handleBookService} />
      case 'ai-recommendations':
        return <AIRecommendationsPage onNavigate={setCurrentPage} />
      case 'profile':
        return <ProfilePage onNavigate={setCurrentPage} />
      case 'booking':
        return (
          <BookingPage 
            service={selectedService}
            professional={selectedProfessional}
            onNavigate={setCurrentPage}
          />
        )
      default:
        return <HomePage onNavigate={setCurrentPage} onBookService={handleBookService} />
    }
  }

  return (
    <AppProvider>
      <AppShell currentPage={currentPage} onNavigate={setCurrentPage}>
        {renderCurrentPage()}
      </AppShell>
    </AppProvider>
  )
}

export default App