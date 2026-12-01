export interface ServiceItem {
  id: string
  slug: string
  category: 'landscape' | 'hardscape' | 'uplighting' | 'maintenance'
  categories: string[]
  badge: string
  title: string
  shortDesc: string
  fullDesc: string
  image: string
  benefits: string[]
  relatedSlugs: string[]
}

export interface ProjectItem {
  id: string
  slug: string
  category: string
  filterTags: string[]
  title: string
  subtitle: string
  description: string
  image: string
  tall?: boolean
  gallery: string[]
  relatedServices: string[]
}

export interface FaqItem {
  question: string
  answer: string
}

export const IMAGES = {
  welcomeSlide1: '/images/image-1-front-page.jpg',
  homeHero: '/images/residential-tree-lined-driveway.jpg',
  landscapeDesign: '/images/landscape-1.jpg',
  hardscape: '/images/residential-walkway.jpg',
  uplighting: '/images/uplighting-before-and-after.jpg',
  maintenance: '/images/residential-4-striped-grass.jpg',
  residential: '/images/residential-spiral-trees.jpg',
  commercial: '/images/commercial-blue-valley.jpg',
  stonePatio: '/images/stone-retaining-wall.jpg',
  eveningOak: '/images/uplighting-before-and-after.jpg',
  courtyard: '/images/residential-front-walk.jpg',
  officePark: '/images/commercial-playground.jpg',
  tieredWall: '/images/landscape-2.jpg',
  yardUpload1: '/images/residential-mulch-and-clean-up.jpg',
  yardUpload2: '/images/residential-mulching-beds.jpg',
  glennResidence: '/images/glenn-residence.jpg',
  brooksfield: '/images/brooksfield-playground.jpg',
  bobcatTree: '/images/bobcat-tree-trimming.jpg',
  pottedFlower: '/images/residential-2-potted-flower.jpg',
  residential3: '/images/residential-3.jpg',
  image2: '/images/image-2.jpg',
  image4: '/images/image-4.jpg',
  image7: '/images/image-7.jpg',
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'landscape-design',
    slug: 'landscape-design',
    category: 'landscape',
    categories: ['landscape', 'design'],
    badge: 'Landscape',
    title: 'Landscape Design & Installation',
    shortDesc: 'Custom garden beds, native plantings, mulching, and softscape layouts.',
    fullDesc:
      'Custom outdoor planting plans, soil preparation, mulching, and tree and shrub installations tailored for residential and commercial properties.',
    image: IMAGES.landscapeDesign,
    benefits: [
      'Cohesive planting layouts suited to local sun and soil conditions',
      'Clean bed edging, grading, and fresh mulch finishing',
      'Backed by 25+ years of residential and commercial experience',
    ],
    relatedSlugs: ['hardscape-design', 'outdoor-uplighting'],
  },
  {
    id: 'landscape-maintenance',
    slug: 'landscape-maintenance',
    category: 'maintenance',
    categories: ['landscape', 'maintenance'],
    badge: 'Maintenance',
    title: 'Landscape Maintenance',
    shortDesc: 'Routine mowing, edging, pruning, and seasonal property upkeep.',
    fullDesc:
      'Dependable mowing, edging, pruning, and seasonal cleanups to keep residential lawns and commercial grounds crisp year-round.',
    image: IMAGES.maintenance,
    benefits: [
      'Consistent weekly or bi-weekly lawn care schedules',
      'Expert shrub pruning, weeding, and bed maintenance',
      'Spring and fall leaf removal & seasonal cleanups',
    ],
    relatedSlugs: ['landscape-design', 'commercial-landscaping'],
  },
  {
    id: 'hardscape-design',
    slug: 'hardscape-design',
    category: 'hardscape',
    categories: ['hardscape', 'design'],
    badge: 'Hardscape',
    title: 'Hardscape Design & Installation',
    shortDesc: 'Stone patios, paver walkways, and structural retaining walls.',
    fullDesc:
      'Custom stone patios, paver walkways, and structural retaining walls engineered for durability and natural curb appeal.',
    image: IMAGES.hardscape,
    benefits: [
      'Natural flagstone, pavers, and segmental retaining walls',
      'Proper base compaction and drainage engineering',
      'Seamless integration with surrounding landscape beds',
    ],
    relatedSlugs: ['landscape-design', 'outdoor-uplighting'],
  },
  {
    id: 'outdoor-uplighting',
    slug: 'outdoor-uplighting',
    category: 'uplighting',
    categories: ['uplighting', 'design'],
    badge: 'Uplighting',
    title: 'Outdoor Uplighting',
    shortDesc: 'Architectural tree, pathway, and facade illumination for evening appeal.',
    fullDesc:
      'Low-voltage architectural lighting that highlights mature trees, garden beds, and stone walkways after dusk.',
    image: IMAGES.uplighting,
    benefits: [
      'Warm LED fixtures that showcase mature trees & stonework',
      'Improved pathway safety and evening curb appeal',
      'Weather-resistant low-voltage transformers & timers',
    ],
    relatedSlugs: ['hardscape-design', 'landscape-design'],
  },
  {
    id: 'commercial-landscaping',
    slug: 'commercial-landscaping',
    category: 'maintenance',
    categories: ['landscape', 'maintenance'],
    badge: 'Commercial',
    title: 'Commercial Landscaping',
    shortDesc: 'Clean, reliable grounds care and installations for business properties.',
    fullDesc:
      'Comprehensive grounds maintenance, entrance enhancements, and seasonal color for office parks, HOAs, and retail centers.',
    image: IMAGES.commercial,
    benefits: [
      'Polished corporate entrances and high-visibility beds',
      'Reliable crew scheduling with minimal disruption',
      'Tailored annual maintenance & enhancement plans',
    ],
    relatedSlugs: ['landscape-maintenance', 'hardscape-design'],
  },
  {
    id: 'residential-landscaping',
    slug: 'residential-landscaping',
    category: 'landscape',
    categories: ['landscape', 'hardscape'],
    badge: 'Residential',
    title: 'Residential Landscaping',
    shortDesc: 'Complete front and backyard transformations tailored to your home.',
    fullDesc:
      'Full-property residential transformations combining lawn care, foundation plantings, patios, and outdoor lighting.',
    image: IMAGES.residential,
    benefits: [
      'Personalized designs tailored to your home architecture',
      'Year-round curb appeal and backyard living spaces',
      'Single trusted team from design through maintenance',
    ],
    relatedSlugs: ['landscape-design', 'hardscape-design'],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'stone-patio-retreat',
    slug: 'stone-patio-retreat',
    category: 'Hardscape',
    filterTags: ['hardscape', 'residential'],
    title: 'Stone Patio Retreat',
    subtitle: 'Hardscape • Residential',
    description:
      'Sample portfolio entry illustrating a custom natural stone patio, low seating wall, and surrounding perennial garden beds.',
    image: IMAGES.stonePatio,
    tall: true,
    gallery: [IMAGES.hardscape, IMAGES.tieredWall, IMAGES.courtyard],
    relatedServices: ['Hardscape Design', 'Landscape Installation'],
  },
  {
    id: 'evening-oak-canopy',
    slug: 'evening-oak-canopy',
    category: 'Uplighting',
    filterTags: ['uplighting', 'residential'],
    title: 'Evening Oak Canopy',
    subtitle: 'Uplighting • Residential',
    description:
      'Architectural low-voltage uplighting illuminating mature oak trees, stone walkways, and residential facade details after sunset.',
    image: IMAGES.eveningOak,
    gallery: [IMAGES.uplighting, IMAGES.courtyard, IMAGES.homeHero],
    relatedServices: ['Outdoor Uplighting', 'Landscape Design'],
  },
  {
    id: 'courtyard-walkway',
    slug: 'courtyard-walkway',
    category: 'Landscape',
    filterTags: ['landscape', 'residential'],
    title: 'Courtyard Walkway',
    subtitle: 'Landscape • Residential',
    description:
      'Natural flagstone entry path framed by manicured boxwoods, perennial borders, and fresh dark hardwood mulch.',
    image: IMAGES.courtyard,
    gallery: [IMAGES.landscapeDesign, IMAGES.stonePatio, IMAGES.residential],
    relatedServices: ['Landscape Design', 'Hardscape Design'],
  },
  {
    id: 'tiered-garden-wall',
    slug: 'tiered-garden-wall',
    category: 'Hardscape',
    filterTags: ['hardscape', 'residential'],
    title: 'Tiered Garden Wall',
    subtitle: 'Hardscape • Residential',
    description:
      'Multi-level natural stone retaining wall with integrated garden steps and terraced evergreen and perennial plantings.',
    image: IMAGES.tieredWall,
    tall: true,
    gallery: [IMAGES.stonePatio, IMAGES.hardscape, IMAGES.courtyard],
    relatedServices: ['Hardscape Design', 'Landscape Installation'],
  },
  {
    id: 'office-park-entry',
    slug: 'office-park-entry',
    category: 'Commercial',
    filterTags: ['landscape', 'commercial'],
    title: 'Office Park Entry',
    subtitle: 'Landscape • Commercial',
    description:
      'Clean commercial entrance featuring structured hedges, stone paver walkway, and seasonal color beds for a corporate campus.',
    image: IMAGES.officePark,
    gallery: [IMAGES.commercial, IMAGES.maintenance, IMAGES.hardscape],
    relatedServices: ['Commercial Landscaping', 'Landscape Maintenance'],
  },
  {
    id: 'estate-lawn-care',
    slug: 'estate-lawn-care',
    category: 'Residential',
    filterTags: ['landscape', 'residential'],
    title: 'Estate Lawn Care',
    subtitle: 'Landscape • Residential',
    description:
      'Crisp striped turf, clean bed edging, and seasonal shrub care keeping this residential property pristine year-round.',
    image: IMAGES.maintenance,
    gallery: [IMAGES.residential, IMAGES.landscapeDesign, IMAGES.courtyard],
    relatedServices: ['Landscape Maintenance', 'Residential Landscaping'],
  },
]

export const FAQS: FaqItem[] = [
  {
    question: 'What services does Falling Leaf offer?',
    answer:
      'Falling Leaf specializes in Landscape Design & Installation, Landscape Maintenance, Hardscape Design & Installation, and Outdoor Uplighting.',
  },
  {
    question: 'Do you provide residential and commercial services?',
    answer:
      'Yes. Falling Leaf brings over 25 years of expertise serving both residential homes and commercial properties.',
  },
  {
    question: 'How can I request an estimate?',
    answer:
      'Tap the Estimate tab in the bottom navigation, choose Residential or Commercial, fill in your property details, and submit your request.',
  },
  {
    question: 'Can I upload pictures of my yard?',
    answer:
      'Yes. You can attach multiple photos of your yard or commercial property directly inside the estimate request flow.',
  },
  {
    question: 'What information should I provide for a quote?',
    answer:
      'Please share your contact details, property address, selected services, and optional measurements or photos. Specific scheduling or pricing policies require confirmation from the Falling Leaf team.',
  },
  {
    question: 'How can I contact the team?',
    answer: 'Call us at 703-232-1731 or email fallingleafva@gmail.com.',
  },
]

export const BUSINESS_INFO = {
  name: 'Falling Leaf',
  tagline: 'Landscape Maintenance, Design & Installation',
  experience: '25+ Years of Experience',
  phone: '703-232-1731',
  phoneHref: 'tel:7032321731',
  email: 'fallingleafva@gmail.com',
  emailHref: 'mailto:fallingleafva@gmail.com',
  serviceArea: 'Northern Virginia & Surrounding Areas',
  hours: 'Mon – Fri: 7:30 AM – 6:00 PM\nSat: 8:00 AM – 2:00 PM',
}
