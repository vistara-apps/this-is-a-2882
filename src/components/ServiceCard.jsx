import React from 'react'
import { Clock, MapPin, Star } from 'lucide-react'
import clsx from 'clsx'

export const ServiceCard = ({ service, professional, variant = 'compact', onBook }) => {
  const isCompact = variant === 'compact'

  return (
    <div className={clsx(
      'card hover:shadow-lg transition-shadow cursor-pointer',
      isCompact ? 'p-3' : 'p-4'
    )}>
      <div className="flex items-start space-x-3">
        <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
          <span className="text-white font-semibold text-sm">
            {service.name.charAt(0)}
          </span>
        </div>
        
        <div className="flex-1">
          <h3 className={clsx(
            'font-semibold text-gray-900',
            isCompact ? 'text-sm' : 'text-base'
          )}>
            {service.name}
          </h3>
          
          {professional && (
            <p className="text-sm text-gray-600 mb-1">
              with {professional.name}
            </p>
          )}
          
          <div className="flex items-center space-x-3 text-xs text-gray-500">
            <div className="flex items-center space-x-1">
              <Clock size={12} />
              <span>{service.duration}min</span>
            </div>
            {professional?.location && (
              <div className="flex items-center space-x-1">
                <MapPin size={12} />
                <span>{professional.location}</span>
              </div>
            )}
            {professional?.rating && (
              <div className="flex items-center space-x-1">
                <Star size={12} fill="currentColor" className="text-yellow-400" />
                <span>{professional.rating}</span>
              </div>
            )}
          </div>
          
          {!isCompact && (
            <p className="text-sm text-gray-600 mt-2 line-clamp-2">
              {service.description}
            </p>
          )}
        </div>
        
        <div className="text-right">
          <p className="font-semibold text-gray-900">${service.price}</p>
          {onBook && (
            <button 
              onClick={() => onBook(service, professional)}
              className="btn-primary text-xs px-3 py-1 mt-2"
            >
              Book
            </button>
          )}
        </div>
      </div>
    </div>
  )
}