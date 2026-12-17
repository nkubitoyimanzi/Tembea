
export type Experience = {
  id: string | number
  title: string
  category: string
  image: string
  description: string
  location: string
  duration:string
  price: number
  district: string
  languages: string[]
  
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
    title: 'Cycling at Nyandungu Eco-Park',
    category: 'Nature & Wildlife',
    district: 'Gasabo',
    languages: ['English', 'Kinyarwanda'],
    image: '/images/nature.png',
    description: 'A guided ride through wetlands and trails with stops to see birds and learn about the park.',
    location: 'Gasabo, Kigali',
    duration: '3 hrs',
    price: 15000,
  },
  {
    id: 2,
    title: 'Nyamirambo walking tour',
    category: 'Art & Culture',
    district: 'Gasabo',
    languages: ['English', 'Français', 'Kinyarwanda'],
    image: '/images/art.png',
    description: 'Meet local artists and discover contemporary Rwandan creativity across Kacyiru studios.',
    location: 'nyamirambo, Gasabo',
    duration: '2 hrs',
    price: 15000,
  },
  {
    id: 3,
    title: 'Rwandan coffee tasting',
    category: 'Food & Culinary',
    district: 'Nyarugenge',
    languages: ['English', 'Kinyarwanda'],
    image: '/images/food.png',
    description: 'Taste local dishes, visit the market, and learn how Rwandan meals are prepared.',
    location: 'Nyamirambo, Nyarugenge',
    duration: '1 hrs',
    price: 20000,
  },
  {
    id: 4,
    title: "Nyamirambo walking tour",
    category: 'Art & Culture',
    district: 'Nyanza',
    languages: ['English', 'Français', 'Kinyarwanda'],
    image: '/images/food.png',
    description: 'Walk through royal Rwandan history and meet the traditional Inyambo cattle.',
    location: 'Nyanza, Southern Province',
    duration: '3 hrs',
    price: 12000,
  },
  {
    id: 5,
    title: 'Zip-lining and horseback riding',
    category: 'Adventure',
    district: 'Musanze',
    languages: ['English', 'Français'],
    image: '/images/nature.png',
    description: 'Trek volcanic trails and spot golden monkeys with an experienced local tracker.',
    location: 'Kinigi, Musanze',
    duration: '1.5 hrs',
    price: 35000,
  },
  {
    id: 6,
    title: 'Family Picnic',
    category: 'Family',
    district: 'Rubavu',
    languages: ['English', 'Kinyarwanda'],
    image: '/images/city.jpg',
    description: 'Paddle calm shoreline waters and enjoy a lakeside picnic suitable for all ages.',
    location: 'Gisenyi, Rubavu',
    duration: '3 hrs',
    price: 18000,
  },
  {
    id: 7,
    title: 'Nyamirambo walking tour',
    category: 'Art & Culture',
    district: 'Kicukiro',
    languages: ['English', 'Kinyarwanda'],
    image: '/images/art.png',
    description: 'Create your own traditional geometric Imigongo artwork alongside master artisans.',
    location: 'Kicukiro, Kigali',
    duration: '2 hrs',
    price: 22000,
  },
  {
    id: 8,
    title: 'Rwandan coffee tasting',
    category: 'Food & Culinary',
    district: 'Huye',
    languages: ['English', 'Français', 'Kinyarwanda'],
    image: '/images/food.png',
    description: 'Tour mountain coffee washing stations and taste freshly roasted Rwandan bourbon coffee.',
    location: 'Huye, Southern Province',
    duration: '2.5 hrs',
    price: 14000,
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
    avatar: '',
    isVerified: true,
  },
  {
    id: 2,
    name: 'Aline Cindy',
    location: 'Musanze, Northern Province',
    avatar: '',
    isVerified: true,
  },
  {
    id: 3,
    name: 'Aime Irak',
    location: 'Gasabo, Kigali City',
    avatar: '',
    isVerified: true,
  },
  {
    id: 4,
    name: 'Patrick MUHIRE',
    location: 'Rubavu, Western Province',
    avatar: '',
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
      '/images/nature.png',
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
      '/images/art.png',
      '/images/city.jpg',
    ],
    location: 'Kacyiru, Kigali',
    duration: '2.5 hrs',
    maxGroupSize: 6,
    languages: ['English', 'French', 'Kinyarwanda'],
   description:
      'A guided ride through wetlands and trails with stops to see birds and learn about the park.',
    included: ['Bicycle and helmet', 'Local guide', 'Water'],
    goodToKnow: [
      'Wear closed shoes',
      'Bring sun protection',
      'Not suitable for under 10s',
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
      '/images/food.png',
      '/images/city.jpg',
    ],
    location: 'Nyamirambo, Kigali',
    duration: '4 hrs',
    maxGroupSize: 10,
    languages: ['English', 'Kinyarwanda'],
   description:
      'A guided ride through wetlands and trails with stops to see birds and learn about the park.',
    included: ['Bicycle and helmet', 'Local guide', 'Water'],
    goodToKnow: [
      'Wear closed shoes',
      'Bring sun protection',
      'Not suitable for under 10s',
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
    image: '/images/nature.png',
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
      'Walk through royal Rwandan history at the reconstructed palace in Nyanza .',
    included: ['Bicycle and helmet', 'Local guide', 'Water'],
    goodToKnow: [
      'Wear closed shoes',
      'Bring sun protection',
      'Not suitable for under 10s',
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



