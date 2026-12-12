
export type Experience = {
  id: string | number
  title: string
  category: string
  image: string
  description: string
  location: string
  price: number
}

export type Province = {
  id: string | number
  name: string
  districtCount: number
}

export type Guide = {
  id: string | number
  name: string
  location: string
  avatar: string
  isVerified: boolean
}

export type Provider = {
  id: string | number
  name: string
  location: string
  avatar?: string
  isVerified: boolean
  whatsapp: string
}

export type ExperienceDetail = {
  id: string | number
  title: string
  category: string
  image: string
  gallery: string[]
  location: string
  duration: string
  maxGroupSize: number
  languages: string[]
  description: string
  included: string[]
  goodToKnow: string[]
  mapQuery: string
  price: number
  provider: Provider
}


export const MOCK_EXPERIENCES: Experience[] = [
  {
    id: 1,
    title: 'Nature & Wildlife',
    category: 'Nature & Wildlife',
    image: '/images/nature.png',
    description: 'Explore forests and wildlife with a local guide.',
    location: 'Volcanoes National Park, Musanze',
    price: 10000,
  },
  {
    id: 2,
    title: 'Art & Culture',
    category: 'Art & Culture',
    image: '/images/art.png',
    description: 'Meet local artists and discover Rwandan creativity.',
    location: 'Kacyiru, Kigali',
    price: 15000,
  },
  {
    id: 3,
    title: 'Food & Culinary',
    category: 'Food & Culinary',
    image: '/images/food.png',
    description: 'Taste local dishes and learn how they are made.',
    location: 'Nyamirambo, Kigali',
    price: 20000,
  },

]


export const MOCK_PROVINCES: Province[] = [
  { id: 1, name: 'Kigali City', districtCount: 3 },
  { id: 2, name: 'Northern Province', districtCount: 5 },
  { id: 3, name: 'Southern Province', districtCount: 8 },
  { id: 4, name: 'Eastern Province', districtCount: 7 },
  { id: 5, name: 'Western Province', districtCount: 7 },
]


export const MOCK_GUIDES: Guide[] = [
  {
    id: 1,
    name: 'Ruth NKUBITO',
    location: 'Ruhango, Southern Province',
    avatar: '/images/guide1.jpg',
    isVerified: true,
  },
  {
    id: 2,
    name: 'Aline Cindy',
    location: 'Musanze, Northern Province',
    avatar: '/images/guide2.jpg',
    isVerified: true,
  },
  {
    id: 3,
    name: 'Aime Irak',
    location: 'Gasabo, Kigali City',
    avatar: '/images/guide3.jpg',
    isVerified: true,
  },
  {
    id: 4,
    name: 'Patrick MUHIRE',
    location: 'Rubavu, Western Province',
    avatar: '/images/guide4.jpg',
    isVerified: false,
  },
]


export const MOCK_EXPERIENCE_DETAILS: ExperienceDetail[] = [
  {
    id: 1,
    title: 'Cycling at Nyandungu Eco-Park',
    category: 'Nature & Wildlife',
    image: '/images/nature.png',
    gallery: [
      '/images/art.png',
      '/images/food.png',
      '/images/culture.png',
      '/images/city.jpg',
    ],
    location: 'Gasabo, Kigali',
    duration: '3 hrs',
    maxGroupSize: 8,
    languages: ['English', 'Kinyarwanda'],
    description:
      'A guided ride through wetlands and trails with stops to see birds and learn about the park.',
    included: ['Bicycle and helmet', 'Local guide', 'Water'],
    goodToKnow: [
      'Wear closed shoes',
      'Bring sun protection',
      'Not suitable for under 10s',
    ],
    mapQuery: 'Nyandungu Eco-Park, Kigali',
    price: 15000,
    provider: {
      id: 3,
      name: 'Aime Irak',
      location: 'Gasabo, Kigali City',
      isVerified: true,
      whatsapp: '+250788000001',
    },
  },
  {
    id: 2,
    title: 'Art & Culture',
    category: 'Art & Culture',
    image: '/images/art.png',
    gallery: [
      '/images/nature.png',
      '/images/food.png',
      '/images/culture.png',
      '/images/city.jpg',
    ],
    location: 'Kacyiru, Kigali',
    duration: '2.5 hrs',
    maxGroupSize: 6,
    languages: ['English', 'French', 'Kinyarwanda'],
    description:
      'Meet local artists in Kacyiru, tour independent studios, and discover contemporary Rwandan creativity.',
    included: ['Studio entry fees', 'Local art guide', 'Bottled water'],
    goodToKnow: [
      'Photography allowed in most studios',
      'Artworks available for purchase directly from artists',
    ],
    mapQuery: 'Kacyiru, Kigali',
    price: 15000,
    provider: {
      id: 2,
      name: 'Aline Cindy',
      location: 'Musanze, Northern Province',
      isVerified: true,
      whatsapp: '+250788000002',
    },
  },
  {
    id: 3,
    title: 'Food & Culinary',
    category: 'Food & Culinary',
    image: '/images/food.png',
    gallery: [
      '/images/nature.png',
      '/images/art.png',
      '/images/culture.png',
      '/images/city.jpg',
    ],
    location: 'Nyamirambo, Kigali',
    duration: '4 hrs',
    maxGroupSize: 10,
    languages: ['English', 'Kinyarwanda'],
    description:
      'Shop for fresh ingredients at a local market and learn to cook traditional Rwandan dishes step by step.',
    included: ['All cooking ingredients', 'Full traditional lunch', 'Local host'],
    goodToKnow: [
      'Vegetarian options available on request',
      'Come hungry',
    ],
    mapQuery: 'Nyamirambo, Kigali',
    price: 20000,
    provider: {
      id: 1,
      name: 'Ruth NKUBITO',
      location: 'Ruhango, Southern Province',
      isVerified: true,
      whatsapp: '+250788000003',
    },
  },
  {
    id: 4,
    title: "King's Palace Heritage Tour",
    category: 'Museums & Memory',
    image: '/images/culture.png',
    gallery: [
      '/images/nature.png',
      '/images/art.png',
      '/images/food.png',
      '/images/city.jpg',
    ],
    location: 'Nyanza, Southern Province',
    duration: '2 hrs',
    maxGroupSize: 12,
    languages: ['English', 'French', 'Kinyarwanda'],
    description:
      'Walk through royal Rwandan history at the reconstructed palace in Nyanza and see the sacred Inyambo cattle.',
    included: ['Palace admission ticket', 'Certified heritage guide'],
    goodToKnow: [
      'Comfortable walking shoes recommended',
      'Respectful dress advised',
    ],
    mapQuery: "King's Palace Museum, Nyanza",
    price: 12000,
    provider: {
      id: 1,
      name: 'Ruth NKUBITO',
      location: 'Ruhango, Southern Province',
      isVerified: true,
      whatsapp: '+250788000003',
    },
  },
]


