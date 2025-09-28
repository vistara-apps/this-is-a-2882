import { User } from 'lucide-react'

const ProfileAvatar = ({ user, variant = 'small', onClick }) => {
  const sizeClasses = {
    small: 'w-8 h-8',
    large: 'w-20 h-20'
  }

  const textSizeClasses = {
    small: 'text-sm',
    large: 'text-2xl'
  }

  const getInitials = (name) => {
    return name
      ?.split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase() || 'U'
  }

  return (
    <button
      onClick={onClick}
      className={`${sizeClasses[variant]} rounded-full bg-accent text-white flex items-center justify-center font-medium ${textSizeClasses[variant]} hover:opacity-90 transition-opacity`}
    >
      {user?.profileImage ? (
        <img
          src={user.profileImage}
          alt={user.name}
          className="w-full h-full rounded-full object-cover"
        />
      ) : user?.name ? (
        getInitials(user.name)
      ) : (
        <User className={`${variant === 'small' ? 'h-4 w-4' : 'h-8 w-8'}`} />
      )}
    </button>
  )
}

export default ProfileAvatar