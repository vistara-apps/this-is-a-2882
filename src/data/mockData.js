export const mockProfessionals = [
  {
    professionalId: '1',
    name: 'Elena Rodriguez',
    specialty: 'Hair Styling & Color',
    bio: 'Expert colorist with 8+ years experience. Specializing in balayage and creative cuts.',
    salonName: 'Luxe Beauty Studio',
    location: 'Downtown',
    rating: 4.9,
    profileImage: 'https://images.unsplash.com/photo-1594736797933-d0f11ba8e6e1?w=150&h=150&fit=crop&crop=face',
    availability: [
      { date: '2024-01-15', times: ['9:00 AM', '11:00 AM', '2:00 PM'] },
      { date: '2024-01-16', times: ['10:00 AM', '1:00 PM', '3:00 PM'] }
    ]
  },
  {
    professionalId: '2',
    name: 'Marcus Chen',
    specialty: 'Men\'s Grooming & Beard Care',
    bio: 'Premium men\'s grooming specialist. Classic cuts with modern flair.',
    salonName: 'The Gentleman\'s Den',
    location: 'Midtown',
    rating: 4.8,
    profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    availability: [
      { date: '2024-01-15', times: ['8:00 AM', '10:00 AM', '4:00 PM'] },
      { date: '2024-01-16', times: ['9:00 AM', '12:00 PM', '2:00 PM'] }
    ]
  },
  {
    professionalId: '3',
    name: 'Aria Thompson',
    specialty: 'Nails & Spa Services',
    bio: 'Certified nail artist and esthetician. Luxury spa treatments at your location.',
    salonName: 'Mobile Serenity Spa',
    location: 'Mobile Service',
    rating: 4.9,
    profileImage: 'https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=150&h=150&fit=crop&crop=face',
    availability: [
      { date: '2024-01-15', times: ['11:00 AM', '1:00 PM', '3:00 PM'] },
      { date: '2024-01-16', times: ['10:00 AM', '2:00 PM', '4:00 PM'] }
    ]
  }
]

export const mockServices = [
  {
    serviceId: '1',
    name: 'Signature Haircut & Style',
    description: 'Professional cut and styling consultation with premium products',
    price: 85,
    duration: 90,
    category: 'Hair',
    professionalId: '1',
    isAtHome: false
  },
  {
    serviceId: '2',
    name: 'Balayage Color Treatment',
    description: 'Hand-painted highlights for natural, sun-kissed color',
    price: 180,
    duration: 180,
    category: 'Hair',
    professionalId: '1',
    isAtHome: false
  },
  {
    serviceId: '3',
    name: 'Classic Men\'s Cut',
    description: 'Precision cut with hot towel treatment and styling',
    price: 65,
    duration: 60,
    category: 'Hair',
    professionalId: '2',
    isAtHome: false
  },
  {
    serviceId: '4',
    name: 'Luxury Manicure',
    description: 'Complete nail care with premium polish and hand treatment',
    price: 45,
    duration: 60,
    category: 'Nails',
    professionalId: '3',
    isAtHome: true
  },
  {
    serviceId: '5',
    name: 'Mobile Blowout',
    description: 'Professional blowout service at your location',
    price: 75,
    duration: 45,
    category: 'Hair',
    professionalId: '1',
    isAtHome: true
  }
]

export const mockProducts = [
  {
    productId: '1',
    name: 'Olaplex Hair Perfector',
    description: 'Bond building treatment for stronger, healthier hair',
    brand: 'Olaplex',
    price: 28,
    category: 'Hair Care',
    image: 'https://images.unsplash.com/photo-1631730486887-4d4e0e1f3ad5?w=200&h=200&fit=crop'
  },
  {
    productId: '2',
    name: 'Fenty Beauty Foundation',
    description: 'Full coverage foundation in 50 shades',
    brand: 'Fenty Beauty',
    price: 36,
    category: 'Makeup',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=200&h=200&fit=crop'
  },
  {
    productId: '3',
    name: 'CeraVe Hydrating Cleanser',
    description: 'Gentle cleanser for normal to dry skin',
    brand: 'CeraVe',
    price: 16,
    category: 'Skincare',
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=200&h=200&fit=crop'
  }
]