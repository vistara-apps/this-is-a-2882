import React from 'react'
import clsx from 'clsx'

export const ProfileAvatar = ({ variant = 'small', src, name = 'Sarah' }) => {
  const sizeClasses = {
    small: 'w-8 h-8',
    large: 'w-16 h-16'
  }

  const textSizeClasses = {
    small: 'text-sm',
    large: 'text-xl'
  }

  return (
    <div className={clsx(
      'rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-semibold',
      sizeClasses[variant]
    )}>
      {src ? (
        <img 
          src={src} 
          alt={name}
          className={clsx('rounded-full object-cover', sizeClasses[variant])}
        />
      ) : (
        <span className={textSizeClasses[variant]}>
          {name.charAt(0)}
        </span>
      )}
    </div>
  )
}