export interface ServiceDefinition {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  idealFor: string;
}

export const SERVICES: ServiceDefinition[] = [
  {
    id: 'website-development',
    number: '01',
    title: 'Website Development',
    subtitle: 'Digital Flagships & Web Experiences',
    description:
      'Professional, responsive websites designed to present your business clearly and connect effortlessly with customers.',
    deliverables: [
      'Business websites',
      'Landing pages',
      'Personal portfolio websites',
      'Product catalogue websites',
      'Website redesign',
      'WhatsApp integration',
    ],
    idealFor: 'Businesses & growing ventures',
  },
  {
    id: 'business-portfolio',
    number: '02',
    title: 'Business Portfolio',
    subtitle: 'Credentials, Decks & Catalogues',
    description:
      'Present your company, products, services and business capabilities through structured, executive-ready digital documents.',
    deliverables: [
      'Company portfolio',
      'Product catalogue',
      'Business profile',
      'Company presentation',
      'Business proposal',
      'Pitch deck design',
    ],
    idealFor: 'Companies & B2B teams',
  },
  {
    id: 'personal-portfolio',
    number: '03',
    title: 'Personal Portfolio',
    subtitle: 'Individual Identity & Credentials',
    description:
      'Build a polished professional identity with tailored portfolios, refined resumes and modern digital visiting cards.',
    deliverables: [
      'Student portfolio',
      'Professional portfolio',
      'Resume and CV design',
      'Digital visiting card',
      'QR code design',
      'Personal profile design',
    ],
    idealFor: 'Students & professionals',
  },
  {
    id: 'digital-services',
    number: '04',
    title: 'Digital Services',
    subtitle: 'Editorial Collateral & Visual Assets',
    description:
      'Creative digital materials and practical visual design solutions crafted for everyday business communication and events.',
    deliverables: [
      'Poster and flyer design',
      'Brochure design',
      'Presentation design',
      'Invoice and quotation templates',
      'Digital invitation design',
      'QR code materials',
    ],
    idealFor: 'Campaigns & events',
  },
  {
    id: 'startup-discussion',
    number: '05',
    title: 'Startup Idea Discussion',
    subtitle: 'Strategy, Planning & Direction',
    description:
      'Discuss business ideas, startup opportunities, planning frameworks and practical next steps with focused one-on-one clarity.',
    deliverables: [
      'Startup idea discussion',
      'Business model planning',
      'Market research guidance',
      'Business planning',
      'Project brainstorming',
      'Growth strategy discussion',
    ],
    idealFor: 'Early-stage founders',
  },
  {
    id: 'analytics-campus',
    number: '06',
    title: 'Analytics & Campus Solutions',
    subtitle: 'Dashboards, Automation & Institutions',
    description:
      'Practical data analytics, reporting dashboards and digital solutions purpose-built for businesses and educational institutions.',
    deliverables: [
      'Data analytics',
      'Excel automation',
      'Power BI dashboards',
      'Business reporting',
      'College website solutions',
      'Campus digital solutions',
    ],
    idealFor: 'Institutions & operations',
  },
];

export const BRAND_CONTACT = {
  brandName: 'UN Digital Hub',
  tagline: 'Your Digital Growth Partner',
  email: 'undigitalhub13@gmail.com',
  whatsappNumber: '919487838963',
  whatsappDisplay: '+91 94878 38963',
  instagramUrl: 'https://www.instagram.com/jaffer_sujaudeen/',
  linkedinUrl: 'https://www.linkedin.com/in/jaffer-sujaudeen-/',
  location: 'Cumbum, Tamil Nadu, India.',
  udyamRegistration: 'UDYAM-TN-23-0077465',
} as const;
