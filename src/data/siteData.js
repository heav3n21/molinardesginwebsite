// ─── Navigation ──────────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Process',  href: '#process'  },
  { label: 'About',    href: '#about'    },
  { label: 'Contact',  href: '#contact'  },
]

// ─── Stats ────────────────────────────────────────────────────────────────────
export const STATS = [
  { number: '200+', label: 'Projects Completed' },
  { number: '15+',  label: 'Years Experience'   },
  { number: 'A & B',label: 'Contractor License' },
  { number: '100%', label: 'In-House Team'      },
]

// ─── Services ─────────────────────────────────────────────────────────────────
export const SERVICES = [
  {
    id: '01',
    name: 'Design-Build Services',
    description:
      'Integrated design and construction under one roof. We manage every phase — from concept through permit to build — eliminating the coordination gap between architect and contractor.',
  },
  {
    id: '02',
    name: 'ADUs & Garage Conversions',
    description:
      "California's housing opportunity specialists. We handle all ADU pathways: attached, detached, JADU, and garage conversions, maximizing your lot's potential under AB-68 and SB-9.",
  },
  {
    id: '03',
    name: 'Hillside & Structural Engineering',
    description:
      'Licensed engineers experienced in complex Los Angeles topography. Cantilevered decks, deep-pier foundations, retaining walls, and slope stabilization — we know the terrain.',
  },
  {
    id: '04',
    name: 'Permit & Title 24 Packages',
    description:
      'Complete permit-ready drawing sets submitted directly to your municipality. We know LA City and LA County plan check inside out, and we respond to corrections fast.',
  },
  {
    id: '05',
    name: 'Fire & Water Damage Restoration',
    description:
      'From insurance-scope documentation to rebuild, we restore residential and commercial properties with the precision and urgency the situation demands.',
  },
]

// ─── Projects ─────────────────────────────────────────────────────────────────
export const PROJECTS = [
  {
    id: 1,
    tag: 'Residential',
    name: 'Silver Lake Hillside Home',
    location: 'Silver Lake, Los Angeles',
    bgColor: 'linear-gradient(135deg, #3A4A5E 0%, #1a1a1a 100%)',
    featured: true,
  },
  {
    id: 2,
    tag: 'ADU',
    name: 'Highland Park Casita',
    location: 'Highland Park, Los Angeles',
    bgColor: 'linear-gradient(135deg, #2E3F50 0%, #1a1a1a 100%)',
  },
  {
    id: 3,
    tag: 'Commercial',
    name: 'Boyle Heights Retail Build-Out',
    location: 'Boyle Heights, Los Angeles',
    bgColor: 'linear-gradient(135deg, #4B5B74 0%, #1a1a1a 100%)',
  },
  {
    id: 4,
    tag: 'Renovation',
    name: 'Echo Park Bungalow Rebuild',
    location: 'Echo Park, Los Angeles',
    bgColor: 'linear-gradient(135deg, #2C3E50 0%, #1a1a1a 100%)',
  },
]

// ─── Process Steps ────────────────────────────────────────────────────────────
export const PROCESS_STEPS = [
  {
    numeral: 'I',
    title: 'Discovery Call',
    description:
      'We learn your goals, site constraints, and timeline. No fee, no obligation — just clarity on scope and a realistic sense of what your project requires.',
  },
  {
    numeral: 'II',
    title: 'Site Assessment & Proposal',
    description:
      'We evaluate the project on-site, assess feasibility under local zoning, and deliver a transparent fixed-fee proposal with no surprises.',
  },
  {
    numeral: 'III',
    title: 'Design Development',
    description:
      'Schematic design, structural coordination, Title 24 energy compliance, and permit-ready drawings — all produced in-house, no subcontracting.',
  },
  {
    numeral: 'IV',
    title: 'Permit & Build',
    description:
      'We submit, respond to plan check corrections, and transition directly into construction under our General Contractor A & B license.',
  },
]

// ─── Licenses / Credentials ───────────────────────────────────────────────────
export const CREDENTIALS = [
  'Architectural Designer',
  'Licensed Engineer',
  'GC License A & B',
  'ADU Specialists',
  'Title 24 Certified',
]

// ─── Contact Info ─────────────────────────────────────────────────────────────
export const CONTACT_INFO = {
  phone:    '(323) 402-3524',
  phoneRaw: '3234023524',
  email:    'erick@molinardesign.com',
  address:  '1132 Spence Street\nLos Angeles, CA 90023',
  license:  'Molinar Design Inc. #1024641',
}

// ─── Social Links ─────────────────────────────────────────────────────────────
export const SOCIAL_LINKS = [
  { label: 'Facebook',  href: 'https://www.facebook.com/125051391275373', symbol: 'f'  },
  { label: 'Instagram', href: 'https://www.instagram.com/molinardesign',  symbol: 'ig' },
  { label: 'X',         href: 'https://www.x.com/ErickMolinar83',         symbol: 'x'  },
  { label: 'Yelp',      href: 'https://www.yelp.com/biz/molinar-design-los-angeles', symbol: '★' },
]

// ─── Footer Nav ───────────────────────────────────────────────────────────────
export const FOOTER_NAV = {
  services: SERVICES.map((s) => ({ label: s.name, href: '#services' })),
  company: [
    { label: 'About',   href: '#about'   },
    { label: 'Projects',href: '#projects' },
    { label: 'Process', href: '#process'  },
    { label: 'Contact', href: '#contact'  },
  ],
}
