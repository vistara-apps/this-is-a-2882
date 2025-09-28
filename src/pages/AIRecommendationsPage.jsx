import React, { useState } from 'react'
import { Camera, Upload, Sparkles, RefreshCw } from 'lucide-react'
import { AIRecommendationCard } from '../components/AIRecommendationCard'
import { useApp } from '../context/AppContext'

export const AIRecommendationsPage = ({ onNavigate }) => {
  const { recommendations, addRecommendation } = useApp()
  const [isGenerating, setIsGenerating] = useState(false)
  const [selectedPreferences, setSelectedPreferences] = useState({
    occasion: '',
    style: '',
    maintenance: ''
  })

  const generateRecommendation = async () => {
    setIsGenerating(true)
    
    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const newRecommendation = {
      type: 'style',
      data: {
        title: 'Textured Lob with Balayage',
        description: 'A modern long bob with face-framing highlights that complements your features perfectly',
        confidence: 0.89,
        imageUrl: '/api/placeholder/300/400'
      }
    }
    
    addRecommendation(newRecommendation)
    setIsGenerating(false)
  }

  const occasions = [
    { key: 'everyday', label: 'Everyday' },
    { key: 'special', label: 'Special Event' },
    { key: 'professional', label: 'Professional' },
    { key: 'casual', label: 'Casual' }
  ]

  const styles = [
    { key: 'classic', label: 'Classic' },
    { key: 'trendy', label: 'Trendy' },
    { key: 'edgy', label: 'Edgy' },
    { key: 'romantic', label: 'Romantic' }
  ]

  const maintenance = [
    { key: 'low', label: 'Low Maintenance' },
    { key: 'medium', label: 'Medium' },
    { key: 'high', label: 'High Maintenance' }
  ]

  return (
    <div className="space-y-6 p-4">
      {/* Header */}
      <div className="text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Sparkles size={32} className="text-white" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">AI Style Recommendations</h1>
        <p className="text-gray-600 mt-1">Get personalized beauty recommendations powered by AI</p>
      </div>

      {/* Photo Upload */}
      <div className="card">
        <h3 className="font-semibold text-gray-900 mb-3">Upload Your Photo</h3>
        <div className="border-2 border-dashed border-gray-200 rounded-lg p-8 text-center hover:border-primary transition-colors">
          <div className="space-y-3">
            <div className="flex justify-center space-x-4">
              <button className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:opacity-90 transition-opacity">
                <Camera size={16} />
                <span className="text-sm">Take Photo</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                <Upload size={16} />
                <span className="text-sm">Upload</span>
              </button>
            </div>
            <p className="text-xs text-gray-500">
              Upload a clear photo of yourself for the most accurate recommendations
            </p>
          </div>
        </div>
      </div>

      {/* Preferences */}
      <div className="card">
        <h3 className="font-semibold text-gray-900 mb-4">Style Preferences</h3>
        
        {/* Occasion */}
        <div className="space-y-3 mb-6">
          <label className="text-sm font-medium text-gray-700">Occasion</label>
          <div className="grid grid-cols-2 gap-2">
            {occasions.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setSelectedPreferences(prev => ({ ...prev, occasion: key }))}
                className={`p-3 text-sm rounded-lg border transition-colors ${
                  selectedPreferences.occasion === key
                    ? 'border-primary bg-primary text-white'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Style */}
        <div className="space-y-3 mb-6">
          <label className="text-sm font-medium text-gray-700">Style Preference</label>
          <div className="grid grid-cols-2 gap-2">
            {styles.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setSelectedPreferences(prev => ({ ...prev, style: key }))}
                className={`p-3 text-sm rounded-lg border transition-colors ${
                  selectedPreferences.style === key
                    ? 'border-primary bg-primary text-white'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Maintenance */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-gray-700">Maintenance Level</label>
          <div className="grid grid-cols-3 gap-2">
            {maintenance.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setSelectedPreferences(prev => ({ ...prev, maintenance: key }))}
                className={`p-3 text-sm rounded-lg border transition-colors ${
                  selectedPreferences.maintenance === key
                    ? 'border-primary bg-primary text-white'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Generate Button */}
      <button
        onClick={generateRecommendation}
        disabled={isGenerating}
        className="w-full btn-primary py-4 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
      >
        {isGenerating ? (
          <>
            <RefreshCw size={20} className="animate-spin" />
            <span>Generating Recommendations...</span>
          </>
        ) : (
          <>
            <Sparkles size={20} />
            <span>Get AI Recommendations</span>
          </>
        )}
      </button>

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Your Recommendations</h2>
          <div className="grid gap-4">
            {recommendations.map(recommendation => (
              <AIRecommendationCard
                key={recommendation.recommendationId}
                recommendation={recommendation}
                onSave={() => {}}
              />
            ))}
          </div>
        </div>
      )}

      {recommendations.length === 0 && (
        <div className="text-center py-12">
          <Sparkles size={48} className="text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No recommendations yet</h3>
          <p className="text-gray-600">Upload a photo and set your preferences to get started</p>
        </div>
      )}
    </div>
  )
}