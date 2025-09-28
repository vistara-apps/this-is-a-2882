import { Sparkles, Heart, ShoppingBag } from 'lucide-react'
import { useState } from 'react'

const AIRecommendationCard = ({ recommendation, variant = 'style' }) => {
  const [liked, setLiked] = useState(false)

  if (variant === 'product') {
    return (
      <div className="card hover:shadow-lg transition-shadow duration-200">
        <div className="aspect-square bg-gray-100 rounded-md mb-4 overflow-hidden">
          <img
            src={recommendation.image}
            alt={recommendation.name}
            className="w-full h-full object-cover"
          />
        </div>
        <h3 className="font-semibold text-gray-900 mb-1">{recommendation.name}</h3>
        <p className="text-sm text-gray-600 mb-2">{recommendation.brand}</p>
        <p className="text-xs text-gray-500 mb-3">{recommendation.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-primary">${recommendation.price}</span>
          <button className="btn-primary px-4 py-2 text-sm">
            <ShoppingBag className="h-4 w-4 mr-1" />
            Add to Cart
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="card hover:shadow-lg transition-shadow duration-200 animate-slide-up">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-2">
          <div className="p-2 bg-accent/10 rounded-full">
            <Sparkles className="h-5 w-5 text-accent" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{recommendation.title}</h3>
            <p className="text-sm text-gray-600">AI Recommended for you</p>
          </div>
        </div>
        <button
          onClick={() => setLiked(!liked)}
          className={`p-2 rounded-full transition-colors ${
            liked ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-400'
          }`}
        >
          <Heart className={`h-4 w-4 ${liked ? 'fill-current' : ''}`} />
        </button>
      </div>

      {recommendation.image && (
        <div className="aspect-video bg-gray-100 rounded-md mb-4 overflow-hidden">
          <img
            src={recommendation.image}
            alt={recommendation.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <p className="text-gray-700 mb-4">{recommendation.description}</p>

      <div className="space-y-2 mb-4">
        {recommendation.tags?.map((tag, index) => (
          <span
            key={index}
            className="inline-block bg-primary/10 text-primary px-2 py-1 rounded-full text-xs font-medium mr-2"
          >
            {tag}
          </span>
        ))}
      </div>

      {recommendation.matchPercentage && (
        <div className="mb-4">
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-600">Match Score</span>
            <span className="font-medium text-accent">{recommendation.matchPercentage}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-accent h-2 rounded-full transition-all duration-500"
              style={{ width: `${recommendation.matchPercentage}%` }}
            />
          </div>
        </div>
      )}

      <div className="flex space-x-2">
        <button className="btn-primary flex-1">Book Service</button>
        <button className="btn-accent flex-1">View Products</button>
      </div>
    </div>
  )
}

export default AIRecommendationCard