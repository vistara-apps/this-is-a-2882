import { useState } from 'react'
import { Sparkles } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

const LoginPage = () => {
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    confirmPassword: ''
  })
  const [loading, setLoading] = useState(false)
  const { login, signup } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      if (isLogin) {
        await login(formData.email, formData.password)
      } else {
        if (formData.password !== formData.confirmPassword) {
          alert('Passwords do not match')
          return
        }
        await signup({
          name: formData.name,
          email: formData.email,
          password: formData.password
        })
      }
    } catch (error) {
      console.error('Auth error:', error)
    } finally {
      setLoading(false)
    }
  }

  const demoLogin = () => {
    setFormData({
      ...formData,
      email: 'demo@glowupguild.com',
      password: 'demo123'
    })
  }

  const professionalLogin = () => {
    setFormData({
      ...formData,
      email: 'pro@glowupguild.com',
      password: 'pro123'
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent/20 via-primary/10 to-bg flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Sparkles className="h-8 w-8 text-accent" />
            <h1 className="text-3xl font-bold text-gray-900">GlowUp Guild</h1>
          </div>
          <p className="text-gray-600">Your AI-powered beauty concierge</p>
        </div>

        <div className="card">
          <div className="flex rounded-md bg-gray-100 p-1 mb-6">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 text-center py-2 text-sm font-medium rounded transition-colors ${
                isLogin ? 'bg-white text-primary shadow-sm' : 'text-gray-600'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 text-center py-2 text-sm font-medium rounded transition-colors ${
                !isLogin ? 'bg-white text-primary shadow-sm' : 'text-gray-600'
              }`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input-field"
                  required={!isLogin}
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="input-field"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="input-field"
                required
              />
            </div>

            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Confirm Password
                </label>
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="input-field"
                  required={!isLogin}
                />
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full disabled:opacity-50"
            >
              {loading ? 'Processing...' : isLogin ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          {isLogin && (
            <div className="mt-6 space-y-2">
              <p className="text-sm text-gray-600 text-center mb-3">Quick Demo Access:</p>
              <button
                onClick={demoLogin}
                className="w-full text-sm bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-md transition-colors"
              >
                Demo User Account
              </button>
              <button
                onClick={professionalLogin}
                className="w-full text-sm bg-accent/10 hover:bg-accent/20 text-accent px-4 py-2 rounded-md transition-colors"
              >
                Professional Dashboard
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default LoginPage