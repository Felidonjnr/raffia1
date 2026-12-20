import { Pillar, LegacyYearStage, FestivalExperience } from '../types';

export const PILLARS: Pillar[] = [
  {
    number: '01',
    title: 'CULTURE',
    tagline: 'Stories, traditions and identity.',
    description: 'Stories, traditions and identity rooted in raffia heritage.',
    details: ['Stories, traditions and identity'],
    accentColor: '#B84A28',
  },
  {
    number: '02',
    title: 'CREATIVITY',
    tagline: 'Fashion, art, design, music and performance.',
    description: 'Fashion, art, design, music and performance inspired by raffia.',
    details: ['Fashion, art, design, music and performance'],
    accentColor: '#8C7355',
  },
  {
    number: '03',
    title: 'OPPORTUNITY',
    tagline: 'Skills, markets, investment and enterprise.',
    description: 'Skills, markets, investment and enterprise built around raffia.',
    details: ['Skills, markets, investment and enterprise'],
    accentColor: '#1F1A17',
  },
  {
    number: '04',
    title: 'TOURISM',
    tagline: 'Experiences that give people a reason to visit and stay.',
    description: 'Experiences that give people a reason to visit and stay.',
    details: ['Experiences that give people a reason to visit and stay'],
    accentColor: '#C8B28B',
  },
  {
    number: '05',
    title: 'LEGACY',
    tagline: 'Knowledge and opportunities passed from one generation to the next.',
    description: 'Knowledge and opportunities passed from one generation to the next.',
    details: ['Knowledge and opportunities passed from one generation to the next'],
    accentColor: '#B84A28',
  },
];

export const LEGACY_YEAR_STAGES: LegacyYearStage[] = [
  {
    step: '01',
    title: 'DISCOVER',
    program: 'Raffia School Programme',
    timeframe: 'Programme 01',
    summary: 'Children discover raffia, heritage, craft, Utta, music, storytelling, nature and creativity.',
    outcomes: [
      'Children discover raffia, heritage and craft',
      'Utta, music and storytelling',
      'Connecting nature and creativity',
    ],
  },
  {
    step: '02',
    title: 'IMAGINE',
    program: 'Young Raffia Innovators',
    timeframe: 'Programme 02',
    summary: 'Young people ask: "What can raffia become in the future?"',
    outcomes: [
      'Empowering young people to explore new possibilities',
      'Innovating with raffia for the future',
    ],
  },
  {
    step: '03',
    title: 'CREATE',
    program: 'Raffia Design Challenge',
    timeframe: 'Programme 03',
    summary: 'Artisans, designers and creatives turn heritage into new products, fashion, art, performance and design.',
    outcomes: [
      'Artisans, designers and creatives turn heritage into new products',
      'Fashion, art, performance and design',
    ],
  },
  {
    step: '04',
    title: 'BUILD',
    program: 'Raffia Incubation and Training Program',
    timeframe: 'Programme 04',
    summary: 'Strong ideas become products, businesses, partnerships and livelihoods.',
    outcomes: [
      'Developing strong ideas into viable products and businesses',
      'Fostering partnerships and sustainable livelihoods',
    ],
  },
  {
    step: '05',
    title: 'CELEBRATE',
    program: 'Raffia Festival',
    timeframe: 'Flagship Event',
    summary: 'The community and the world experience the culture, creativity, products and opportunities created throughout the year.',
    outcomes: [
      'The community and the world experience raffia culture and creativity',
      'Showcasing products and opportunities created throughout the year',
    ],
  },
  {
    step: '06',
    title: 'PASS IT ON',
    program: 'The Next Legacy Year',
    timeframe: 'Cycle Continues',
    summary: 'New students, artisans, designers and entrepreneurs enter the ecosystem. The cycle continues.',
    outcomes: [
      'New students, artisans, designers and entrepreneurs enter the ecosystem',
      'The continuous cycle of generational transfer',
    ],
  },
];

export const FESTIVAL_EXPERIENCES: FestivalExperience[] = [
  {
    number: '01',
    title: 'RAFFIA PARADE',
    category: 'Public Celebration',
    description: 'A colourful public celebration of culture and creativity.',
    highlights: ['A colourful public celebration of culture and creativity'],
  },
  {
    number: '02',
    title: 'RAFFIA ECONOMY SUMMIT',
    category: 'Economic Dialogue',
    description: 'Conversations around business, investment, policy, innovation and opportunity.',
    highlights: ['Business and investment', 'Policy, innovation and opportunity'],
  },
  {
    number: '03',
    title: 'INNOVATION LAB',
    category: 'Future of Raffia',
    description: 'Explore what raffia could become next.',
    highlights: ['Exploring new applications and possibilities for raffia'],
  },
  {
    number: '04',
    title: 'ART & DESIGN BIENNALE',
    category: 'Exhibition',
    description: 'New ideas, new materials and creative interpretations of raffia.',
    highlights: ['New ideas and new materials', 'Creative interpretations of raffia'],
  },
  {
    number: '05',
    title: 'FASHION SHOW',
    category: 'Fashion',
    description: 'Where traditional techniques meet contemporary fashion.',
    highlights: ['Traditional techniques meeting contemporary fashion'],
  },
  {
    number: '06',
    title: 'DANCE & PERFORMANCE',
    category: 'Performance',
    description: 'Utta, traditional performance and contemporary expression.',
    highlights: ['Utta', 'Traditional performance and contemporary expression'],
  },
  {
    number: '07',
    title: 'RAFFIA MARKETPLACE',
    category: 'Marketplace',
    description: 'Buy, sell, discover and connect with makers and brands.',
    highlights: ['Buy, sell and discover', 'Connect with makers and brands'],
  },
  {
    number: '08',
    title: 'RAFFIA VILLAGE',
    category: 'Cultural Space',
    description: 'Step into the world of raffia—from palm to craft.',
    highlights: ['Step into the world of raffia—from palm to craft'],
  },
];

export const ARCHIVE_AREAS = [
  {
    number: '01',
    title: 'CULTURAL',
    description: 'Utta performances, oral histories, songs, stories and traditional techniques.',
  },
  {
    number: '02',
    title: 'CREATIVE',
    description: 'Fashion collections, artworks, dance, music, theatre and product designs.',
  },
  {
    number: '03',
    title: 'EDUCATIONAL',
    description: 'School resources, learning materials, workshops and youth training.',
  },
  {
    number: '04',
    title: 'COMMERCIAL',
    description: 'New products, prototypes, brands and a directory of businesses and makers.',
  },
  {
    number: '05',
    title: 'DIGITAL',
    description: 'Photography, documentaries, artist profiles, artisan stories and digital catalogues.',
  },
  {
    number: '06',
    title: 'TOURISM',
    description: 'Raffia tours, cultural experiences and festival packages.',
  },
];

export const VALUE_CREATION_LEVELS = [
  {
    number: '01',
    beneficiary: 'FOR YOUNG PEOPLE',
    description: 'Skills, confidence, creativity and new opportunities.',
  },
  {
    number: '02',
    beneficiary: 'FOR ARTISANS',
    description: 'Visibility, new markets, skills and better access to customers.',
  },
  {
    number: '03',
    beneficiary: 'FOR FARMERS',
    description: 'New conversations around the value and future of raffia.',
  },
  {
    number: '04',
    beneficiary: 'FOR CREATIVES',
    description: 'A platform to experiment, collaborate and reach new audiences.',
  },
  {
    number: '05',
    beneficiary: 'FOR BUSINESSES',
    description: 'New products, customers, partnerships and markets.',
  },
  {
    number: '06',
    beneficiary: 'FOR THE COMMUNITY',
    description: 'Pride, participation, opportunity and stronger connections.',
  },
  {
    number: '07',
    beneficiary: 'FOR THE HOST DESTINATION',
    description: 'A distinctive cultural identity and a reason for people to visit.',
  },
  {
    number: '08',
    beneficiary: 'FOR THE WIDER ECONOMY',
    description: 'A chance to turn indigenous knowledge and materials into sustainable creative enterprise.',
  },
];

export const PARTNERSHIP_AREAS = [
  {
    number: '01',
    title: 'FESTIVAL SPONSORS',
    description: 'Support the flagship Raffia Festival and connect your brand with culture, creativity, community and innovation.',
  },
  {
    number: '02',
    title: 'PROGRAMME SPONSORS',
    description: 'Support a specific area such as: Raffia School Programme, Young Raffia Innovators, Design Challenge, Fashion Show, Art & Design Biennale, Dance & Performance, Innovation Lab, Raffia Economy Summit, Marketplace, Youth Programmes.',
  },
  {
    number: '03',
    title: 'LEGACY PARTNERS',
    description: 'Support the year-round ecosystem and help us build the Raffia Academy, Lab, Market, Experiences, Research and Network.',
  },
  {
    number: '04',
    title: 'KNOWLEDGE PARTNERS',
    description: 'Bring expertise, research, training, technology or mentorship.',
  },
  {
    number: '05',
    title: 'MEDIA & CREATIVE PARTNERS',
    description: 'Help tell the story through film, photography, publishing, digital media and storytelling.',
  },
  {
    number: '06',
    title: 'TOURISM & DESTINATION PARTNERS',
    description: 'Help develop experiences that bring visitors into the world of raffia.',
  },
];

export const SPONSORSHIP_LEVELS = [
  {
    number: '01',
    tier: 'TITLE PARTNER',
    tagline: 'LEAD THE LEGACY',
    description: 'For organisations looking for the strongest association with the Raffia Festival and the wider Legacy Project.',
    benefits: [
      'Naming association',
      'Premium festival branding',
      'Main-stage visibility',
      'VIP and hospitality opportunities',
      'Brand activation',
      'Media and digital visibility',
      'Speaking opportunities',
      'Year-round partnership visibility',
    ],
  },
  {
    number: '02',
    tier: 'GOLD PARTNER',
    tagline: 'AMPLIFY THE LEGACY',
    description: 'Strong visibility across the festival and selected year-round activities.',
    benefits: [
      'Prominent branding',
      'Activation space',
      'Programme visibility',
      'Media and social recognition',
      'VIP access',
      'Audience engagement',
    ],
  },
  {
    number: '03',
    tier: 'SILVER PARTNER',
    tagline: 'SUPPORT THE LEGACY',
    description: 'A meaningful way to participate and support the festival.',
    benefits: [
      'Event branding',
      'Festival presence',
      'Social media recognition',
      'Guest access',
      'Community engagement',
    ],
  },
  {
    number: '04',
    tier: 'COMMUNITY PARTNER',
    tagline: 'BE PART OF IT',
    description: 'For organisations, groups and individuals who want to support a particular community activity or programme.',
    benefits: [
      'Support community activity or programme',
      'Community participation',
    ],
  },
];
