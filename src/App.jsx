import { Routes, Route } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'
import AppShell from './components/AppShell'
import HomePage from './pages/HomePage'
import ServicesPage from './pages/ServicesPage'
import BookingPage from './pages/BookingPage'
import AIRecommendationsPage from './pages/AIRecommendationsPage'
import ProfilePage from './pages/ProfilePage'
import LoginPage from './pages/LoginPage'
import ProfessionalDashboard from './pages/ProfessionalDashboard'

function App() {
  const { user } = useAuth()

  if (!user) {
    return <LoginPage />
  }

  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/booking/:serviceId" element={<BookingPage />} />
        <Route path="/recommendations" element={<AIRecommendationsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/professional" element={<ProfessionalDashboard />} />
      </Routes>
    </AppShell>
  )
}

export default App