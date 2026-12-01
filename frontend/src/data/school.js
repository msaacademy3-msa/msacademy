export const SCHOOL_INFO = {
  name: 'M.S. Academy',
  shortName: 'MSA',
  locationTag: 'Musaila Khurd • Khukhundu • Deoria',
  motto: 'Courage • Fortitude • Patience',
  curriculum: 'CBSE-Pattern English Medium School',
  fullAddress:
    'Musaila Khurd (Khukhundu), Padri Bazaar–Khukhundu Road, Deoria, Uttar Pradesh – 274401',
  shortAddress: 'Musaila Khurd, Khukhundu, Deoria (U.P.)',
  email: 'businesswithmsa@gmail.com',
  phone: '',
  officeHours: 'Mon – Sat: 8:00 AM – 2:30 PM',
  admissionBannerText: 'Admissions Open for Nursery, L.K.G., U.K.G. & Classes I – XII',
  justdialRating: '4.9',
  links: {
    justdial: 'https://jsdl.in/DT-9966AAM6EQ2',
    instagram: 'https://www.instagram.com/msacademyy/?hl=en',
    youtube: 'https://www.youtube.com/@msacademyschool',
    facebook: 'https://www.facebook.com/M-S-Academy-232960910161682/',
  },
  mission:
    'M.S. Academy is a CBSE-based English Medium School in Musaila Khurd, Deoria, dedicated to bringing quality, value-rooted education to students across rural and semi-urban Deoria without having to travel far from home.',
  images: {
    logo: '/images/msa-logo.jpg',
    campus: '/images/msa-campus.jpg',
  },
};

export const MOTTO_PILLARS = [
  {
    title: 'Courage',
    subtitle: 'Confidence to Question & Lead',
    description:
      'Encouraging every child in rural & semi-urban Deoria to speak fluently, participate on stage, and embrace new challenges fearlessly.',
    color: '#0E8A46',
    badgeBg: 'rgba(14, 138, 70, 0.1)',
  },
  {
    title: 'Fortitude',
    subtitle: 'Resilience in Study & Character',
    description:
      'Building disciplined study habits, moral integrity, and steady determination through structured CBSE-aligned academics.',
    color: '#C81E2B',
    badgeBg: 'rgba(200, 30, 43, 0.1)',
  },
  {
    title: 'Patience',
    subtitle: 'Thoughtful Growth & Empathy',
    description:
      'Nurturing curious minds step-by-step with caring teachers, collaborative classrooms, and respect for family and community values.',
    color: '#1E1656',
    badgeBg: 'rgba(30, 22, 86, 0.1)',
  },
];

export const ACADEMIC_STAGES = [
  {
    id: 'foundational',
    stage: 'Foundational Wing',
    grades: 'Nursery • L.K.G. • U.K.G.',
    tagline: 'Joyful First Steps in English Medium Learning',
    description:
      'Play-way phonics, English conversation, early numeracy, handwriting readiness, and creative expression in a warm, protective environment.',
    highlights: [
      'Phonics & Spoken English',
      'Activity-Based Counting & Art',
      'Guided Homework & Sample Assessments',
    ],
    accent: 'emerald',
  },
  {
    id: 'primary',
    stage: 'Primary Wing',
    grades: 'Classes I – V',
    tagline: 'Strong Conceptual & Language Foundations',
    description:
      'Structured CBSE-pattern curriculum spanning English, Hindi, Mathematics, Environmental Studies, and foundational computer literacy.',
    highlights: [
      'Core Language Fluency',
      'Mental Math & Science Curiosity',
      'Weekly Practice & Parent Updates',
    ],
    accent: 'indigo',
  },
  {
    id: 'middle',
    stage: 'Middle School',
    grades: 'Classes VI – VIII',
    tagline: 'Analytical Thinking & Practical Exploration',
    description:
      'Deeper subject mastery across Science, Mathematics, Social Studies, and English communication with project-led learning.',
    highlights: [
      'CBSE-Aligned Subject Depth',
      'Science & Social Projects',
      'Stage Confidence & Olympiads',
    ],
    accent: 'gold',
  },
  {
    id: 'secondary',
    stage: 'Senior & Higher Wing',
    grades: 'Classes IX – XII',
    tagline: 'Board Readiness & Future Pathways',
    description:
      'Focused academic mentoring, regular diagnostic testing, and disciplined exam preparation so students excel right in Khukhundu, Deoria.',
    highlights: [
      'Board Exam Preparation',
      'Dedicated Doubt-Clearing',
      'Career & Holistic Guidance',
    ],
    accent: 'crimson',
  },
];

export const CAMPUS_FACILITIES = [
  {
    id: 'building',
    title: 'Three-Story Architectural Campus',
    category: 'Infrastructure',
    description:
      'Well-ventilated, sunlit classrooms across a modern three-story white-and-slate academic building designed for calm, focused study.',
    accentColor: '#1E1656',
  },
  {
    id: 'transport',
    title: 'Dedicated School Transport',
    category: 'Safe Commute',
    description:
      'Bright yellow M.S. Academy school vans connecting Khukhundu, Musaila Khurd, Bahadurpur, and nearby Deoria routes safely.',
    accentColor: '#F5B700',
  },
  {
    id: 'lawn',
    title: 'Green Campus & Activity Grounds',
    category: 'Outdoors',
    description:
      'Lush green front lawns and landscaped walkways for morning assemblies, physical education, and Independence Day parades.',
    accentColor: '#0E8A46',
  },
  {
    id: 'stage',
    title: 'Cultural & Co-Curricular Stage',
    category: 'Holistic Growth',
    description:
      'Annual functions, Navratri programs, inter-school dance performances, and educational tours that build lifelong confidence.',
    accentColor: '#C81E2B',
  },
  {
    id: 'english',
    title: 'English Medium Instruction',
    category: 'Academics',
    description:
      'Accessible, high-standard English-medium schooling built specifically so local families do not need to send children far away.',
    accentColor: '#1E1656',
  },
  {
    id: 'community',
    title: 'Trusted by Deoria Families',
    category: '4.9 ★ on Justdial',
    description:
      'Recognized locally in Khukhundu & Deoria for attentive faculty, transparent parent engagement, and disciplined campus culture.',
    accentColor: '#0E8A46',
  },
];

export const DEFAULT_NOTICES = [
  {
    _id: 'default-1',
    title: 'Admissions Open: Nursery, L.K.G., U.K.G. & Classes I – XII',
    description:
      'English-medium CBSE-pattern admissions open at Musaila Khurd, Khukhundu campus.',
    category: 'Admissions',
    isActive: true,
    isPinned: true,
  },
  {
    _id: 'default-2',
    title: 'Dedicated School Transport Routes Active',
    description: 'Safe daily van service across Khukhundu, Musaila Khurd, and adjoining Deoria routes.',
    category: 'General',
    isActive: true,
    isPinned: false,
  },
];

export const DEFAULT_ACTIVITIES = [
  {
    _id: 'act-1',
    title: 'Independence Day Flag & Cultural Assembly',
    category: 'National Pride',
    description:
      'Patriotic marches, speeches, and student performances uniting the entire Musaila Khurd campus.',
    videoUrl: 'https://www.youtube.com/watch?v=QRUZZdCBVgs',
  },
  {
    _id: 'act-2',
    title: 'Navratri & Festive Stage Celebrations',
    category: 'Culture & Heritage',
    description:
      'Vibrant traditional attire, group dances, and community celebrations fostering joy and togetherness.',
    videoUrl: 'https://www.youtube.com/watch?v=yaoabR26L44',
  },
  {
    _id: 'act-3',
    title: 'Educational Tours & School Picnics',
    category: 'Experiential Learning',
    description:
      'Guided outdoor excursions giving students hands-on curiosity, teamwork, and memorable friendships.',
    videoUrl: 'https://www.youtube.com/watch?v=qRvgJ0HnLyQ',
  },
  {
    _id: 'act-4',
    title: 'Inter-School Annual Dance & Stage Showcases',
    category: 'Student Talent',
    description:
      'M.S. Academy students representing our school proudly at regional annual functions across Deoria.',
    videoUrl: 'https://www.youtube.com/watch?v=kEgU6vLCQno',
  },
];

export const CAMPUS_STATS = [
  { value: 3, decimals: 0, suffix: ' Branches', label: 'M.S. & Hillwoods Network' },
  { value: 4.9, decimals: 1, suffix: '★', label: 'Justdial Community Rating' },
  { value: 12, decimals: 0, suffix: '+', label: 'Grade Levels (Nursery – XII)' },
  { value: 100, decimals: 0, suffix: '%', label: 'English Medium CBSE Pattern' },
];

export const SCHOOL_BRANCHES = [
  {
    id: 'mother-branch',
    branchLabel: 'Branch 1',
    badge: 'CBSE English-Medium School',
    roleTag: 'Mother Branch',
    name: 'M. S. Academy',
    locationTag: 'Musaila Khurd',
    description:
      'M. S. Academy is a CBSE-based English-medium school located in Deoria, Uttar Pradesh, that provides quality education to students in rural and surrounding areas with dedicated educators and strong foundational academics.',
    address: 'Musaila Khurd, Deoria, Uttar Pradesh',
    features: [
      'CBSE-Based English Medium',
      'Quality Education in Rural & Surrounding Areas',
      'Dedicated & Caring Faculty',
      'Comprehensive Academic & Moral Growth',
    ],
    phones: ['+91 94530 17200'],
    email: 'msacademy200@gmail.com',
    websiteUrl: 'https://msacademy-ms.vercel.app/',
    websiteLabel: 'msacademy-ms.vercel.app',
    accent: '#1E1656',
    badgeClass: 'border-academy-indigo/25 bg-academy-indigo/5 text-academy-indigo',
    optionValue: 'M.S. Academy — Musaila Khurd (Mother Branch)',
  },
  {
    id: 'cc-road-branch',
    branchLabel: 'Branch 2',
    badge: 'Prominent School Branch',
    roleTag: '2nd Branch',
    name: 'Hillwoods Academy',
    locationTag: 'C.C. Road (Uma Nagar)',
    description:
      'Hillwoods Academy on C.C. Road (Uma Nagar) is one of the prominent school branches in Deoria, Uttar Pradesh. It offers complete schooling from Nursery to Class VIII with modern computer labs, regular games periods, and vibrant sports meets.',
    address: 'C.C. Road, Uma Nagar, Deoria, Uttar Pradesh 274001',
    features: [
      'Classes Nursery to 8th',
      'Modern Computer Lab',
      'Daily Games Period',
      'Annual Sports Meet (Udaan)',
      'Festive & Cultural Events',
    ],
    phones: ['+91 77030 17100', '+91 77030 17200', '+91 77030 17300'],
    email: 'info@hillwoodsacademy.in',
    websiteUrl: 'https://hillwoodacademy.vercel.app/',
    websiteLabel: 'hillwoodacademy.vercel.app',
    accent: '#F5B700',
    badgeClass: 'border-amber-300 bg-amber-50 text-amber-900',
    optionValue: 'Hillwoods Academy — C.C. Road (2nd Branch)',
  },
  {
    id: 'saket-nagar-branch',
    branchLabel: 'Branch 3',
    badge: 'Newly Opened Branch',
    roleTag: '3rd Branch',
    name: 'Hillwoods Academy',
    locationTag: 'Saket Nagar',
    description:
      'Hillwoods Academy in Saket Nagar, Deoria, is a newly opened branch of Hillwoods Academy, expanding one of the prominent school networks in Deoria, Uttar Pradesh with state-of-the-art classrooms and individualized student care.',
    address: 'Saket Nagar, Deoria, Uttar Pradesh 274001',
    features: [
      'Newly Opened Modern Campus',
      'Montessori & Play-Way Wing',
      'Creative Arts & Indoor Games',
      'Expanding Prominent School Network',
    ],
    phones: ['+91 77030 17200', '+91 8601007103'],
    email: 'info@hillwoodsacademy.in',
    websiteUrl: 'https://hillwoodsacademy2.vercel.app/',
    websiteLabel: 'hillwoodsacademy2.vercel.app',
    accent: '#C81E2B',
    badgeClass: 'border-rose-300 bg-rose-50 text-academy-crimson',
    optionValue: 'Hillwoods Academy — Saket Nagar (3rd Branch)',
  },
];
