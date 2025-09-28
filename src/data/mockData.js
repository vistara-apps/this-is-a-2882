export const professionals = [
  {
    professionalId: '1',
    name: 'Emma Rodriguez',
    specialty: 'Hair Stylist & Colorist',
    bio: 'Specializing in modern cuts and natural-looking color. 8+ years experience.',
    salonName: 'Glow Studio',
    location: 'Downtown',
    rating: 4.9,
    reviews: 127,
    availability: ['2024-01-15T14:00:00Z', '2024-01-16T10:00:00Z'],
    isAtHome: true,
    profileImage: '/api/placeholder/100/100'
  },
  {
    professionalId: '2',
    name: 'Marcus Chen',
    specialty: 'Barber & Men\'s Grooming',
    bio: 'Expert in classic and modern men\'s cuts. Precision and style guaranteed.',
    salonName: 'The Gentleman\'s Cut',
    location: 'Midtown',
    rating: 4.8,
    reviews: 89,
    availability: ['2024-01-15T16:00:00Z', '2024-01-17T11:00:00Z'],
    isAtHome: false,
    profileImage: '/api/placeholder/100/100'
  },
  {
    professionalId: '3',
    name: 'Isabella Thompson',
    specialty: 'Facial & Skincare Specialist',
    bio: 'Licensed esthetician focused on healthy, glowing skin for all skin types.',
    salonName: 'Radiance Spa',
    location: 'Uptown',
    rating: 4.9,
    reviews: 156,
    availability: ['2024-01-16T13:00:00Z', '2024-01-18T09:00:00Z'],
    isAtHome: true,
    profileImage: '/api/placeholder/100/100'
  }
]

export const services = [
  {
    serviceId: '1',
    name: 'Haircut & Style',
    description: 'Professional cut and styling tailored to your face shape and lifestyle',
    price: 85,
    duration: 90,
    category: 'Hair',
    isAtHome: true
  },
  {
    serviceId: '2',
    name: 'Hair Color & Highlights',
    description: 'Color consultation and application with premium products',
    price: 150,
    duration: 180,
    category: 'Hair',
    isAtHome: false
  },
  {
    serviceId: '3',
    name: 'Deep Cleansing Facial',
    description: 'Custom facial treatment for your specific skin needs',
    price: 120,
    duration: 60,
    category: 'Skincare',
    isAtHome: true
  },
  {
    serviceId: '4',
    name: 'Eyebrow Shaping',
    description: 'Precision eyebrow shaping and styling',
    price: 45,
    duration: 30,
    category: 'Beauty',
    isAtHome: true
  },
  {
    serviceId: '5',
    name: 'Makeup Application',
    description: 'Professional makeup for events or photo shoots',
    price: 95,
    duration: 45,
    category: 'Beauty',
    isAtHome: true
  }
]

export const products = [
  {
    productId: '1',
    name: 'Hydrating Hair Mask',
    description: 'Intensive moisture treatment for dry and damaged hair',
    brand: 'Olaplex',
    price: 28,
    category: 'Hair Care',
    rating: 4.7,
    imageUrl: '/api/placeholder/200/200'
  },
  {
    productId: '2',
    name: 'Vitamin C Serum',
    description: 'Brightening serum with 20% vitamin C for radiant skin',
    brand: 'SkinCeuticals',
    price: 165,
    category: 'Skincare',
    rating: 4.8,
    imageUrl: '/api/placeholder/200/200'
  },
  {
    productId: '3',
    name: 'Long-Wear Foundation',
    description: 'Full coverage foundation that lasts all day',
    brand: 'Estée Lauder',
    price: 52,
    category: 'Makeup',
    rating: 4.6,
    imageUrl: '/api/placeholder/200/200'
  }
]