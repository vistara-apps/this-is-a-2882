import React from 'react'
import { Sparkles, Heart } from 'lucide-react'
import clsx from 'clsx'

export const AIRecommendationCard = ({ recommendation, variant = 'style', onSave }) => {
  const isStyle = variant === 'style'

  return (
    <div className="card hover:shadow-lg transition-shadow">
      <div className="relative">
        <div className="w-full h-48 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg mb-3 flex items-center justify-center">
          <Sparkles size={48} className="text-primary/40" />
        </div>
        
        <button 
          onClick={onSave}
          className="absolute top-2 right-2 p-2 bg-surface/80 backdrop-blur-sm rounded-full hover:bg-surface transition-colors"
        >
          <Heart size={16} className="text-gray-600" />
        </button>
      </div>
      
      <div>
        <div className="flex items-center space-x-2 mb-2">
          <Sparkles size={16} className="text-accent" />
          <span className="text-xs font-medium text-accent uppercase tracking-wide">
            AI Recommended
          </span>
          {recommendation.data.confidence && (
            <span className="text-xs text-gray-500">
              {Math.round(recommendation.data.confidence * 100)}% match
            </span>
          )}
        </div>
        
        <h3 className="font-semibold text-gray-900 mb-1">
          {recommendation.data.title}
        </h3>
        
        <p className="text-sm text-gray-600 mb-3">
          {recommendation.data.description}
        </p>
        
        <div className="flex space-x-2">
          <button className="btn-primary text-sm flex-1">
            Try This Look
          </button>
          <button className="btn-secondary text-sm px-4">
            Save
          </button>
        </div>
      </div>
    </div>
  )
}