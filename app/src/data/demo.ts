// DEMO DATA: fictional, for local development only. Replace with API data in Phase 3.
export const categories = [
  { slug: 'web', name: 'Web Development', icon: 'Code2', blurb: 'Websites, web apps, and integrations.' },
  { slug: 'mobile', name: 'Mobile App Development', icon: 'Smartphone', blurb: 'iOS, Android, and cross-platform apps.' },
  { slug: 'design', name: 'UI/UX Design', icon: 'PenTool', blurb: 'Research, interfaces, and prototypes.' },
  { slug: 'graphic', name: 'Graphic Design', icon: 'Palette', blurb: 'Brand identity, illustration, and print.' },
  { slug: 'writing', name: 'Content Writing', icon: 'FileText', blurb: 'Articles, copy, and documentation.' },
  { slug: 'marketing', name: 'Digital Marketing', icon: 'Megaphone', blurb: 'SEO, campaigns, and growth.' },
  { slug: 'video', name: 'Video Editing', icon: 'Clapperboard', blurb: 'Editing, motion, and post-production.' },
  { slug: 'data', name: 'Data and AI', icon: 'BrainCircuit', blurb: 'Analytics, machine learning, and automation.' },
  { slug: 'business', name: 'Business Services', icon: 'Briefcase', blurb: 'Consulting, finance, and operations.' },
] as const

export type CategorySlug = (typeof categories)[number]['slug']
export const categoryName = (slug: CategorySlug) => categories.find((c) => c.slug === slug)!.name

export interface DemoProject {
  id: string
  title: string
  summary: string
  category: CategorySlug
  skills: string[]
  budgetMin: number
  budgetMax: number
  duration: string
  client?: string // fictional client name
  description?: string[] // paragraphs
  deliverables?: string[]
  sampleApplicants?: number // demo-only baseline added to the real application count
  references?: { src: string; caption: string }[] // simple layout references
  proposals?: number // only present for API-served projects
  applied?: boolean // true if the signed-in user has applied
}

export const projects: DemoProject[] = [
  {
    id: 'p1',
    title: 'Simple coffee shop website (HTML & CSS)',
    summary: 'A clean, mobile-friendly static website for a small neighbourhood coffee shop, built with plain HTML and CSS.',
    category: 'web',
    skills: ['HTML', 'CSS', 'Responsive design'],
    budgetMin: 2000,
    budgetMax: 3000,
    duration: '30 days',
    client: 'Arjun Mehta',
    sampleApplicants: 10,
    description: [
      "I run a small neighbourhood coffee shop and need a simple website so customers can see what we serve, find us, and get in touch. I'd like it built with plain HTML and CSS only, with no frameworks and no CMS, so it's easy for me to host and edit later.",
      'The look should feel warm and welcoming: earthy browns and cream, a clean readable font, and large photos of our drinks and cafe. It should be quick to load and just as easy to use on a phone as on a laptop, since most of our customers will open it on their phones.',
      'You will have 30 days from the day we agree. I will share our logo, photos, menu and opening hours in the first week, and I would like a short progress update each week.',
    ],
    references: [
      { src: '/references/coffee-home.svg', caption: 'Home: one hero, three simple cards' },
      { src: '/references/coffee-menu.svg', caption: 'Menu: two clean columns with prices' },
      { src: '/references/coffee-contact.svg', caption: 'Contact: details, map and a short form' },
    ],
    deliverables: [
      'Home page with a hero photo, a short welcome, and our opening hours',
      'Menu page listing drinks and snacks with prices, grouped by category',
      'About page with our story and a few photos',
      'Contact page with address, a map link, phone number and an enquiry form layout',
      'Fully responsive layout (mobile first), tested on phone, tablet and desktop',
      'Clean, commented HTML and CSS files, plus a short note on how to edit the menu',
    ],
  },
  { id: 'p2', title: 'Onboarding redesign for a budgeting app', summary: 'Improve first-run experience. Deliverables: flows, high-fidelity screens, clickable prototype.', category: 'design', skills: ['Figma', 'Prototyping', 'User research'], budgetMin: 96000, budgetMax: 176000, duration: '3 weeks', client: 'Priya Nair' },
  { id: 'p3', title: 'Product explainer video (60–90 seconds)', summary: 'Edit supplied footage and screen recordings, add captions, music, and light motion graphics.', category: 'video', skills: ['Premiere Pro', 'After Effects', 'Captioning'], budgetMin: 40000, budgetMax: 72000, duration: '2 weeks', client: 'Rohan Iyer' },
  { id: 'p4', title: 'Cross-platform app for a local delivery startup', summary: 'Customer ordering app with order tracking. Backend API already exists.', category: 'mobile', skills: ['React Native', 'TypeScript', 'REST APIs'], budgetMin: 320000, budgetMax: 560000, duration: '8–10 weeks', client: 'Ananya Krishnan' },
  { id: 'p5', title: 'Weekly blog posts for a B2B accounting tool', summary: 'Four 900-word articles per month on small-business finance. SEO brief provided.', category: 'writing', skills: ['SEO writing', 'Finance', 'Editing'], budgetMin: 32000, budgetMax: 52000, duration: 'Ongoing monthly', client: 'Vikram Desai' },
  { id: 'p6', title: 'Demand forecasting prototype', summary: 'Build a baseline forecasting model from two years of sales exports and document the approach.', category: 'data', skills: ['Python', 'Pandas', 'Forecasting'], budgetMin: 160000, budgetMax: 280000, duration: '4 weeks', client: 'Kavya Reddy' },
  { id: 'p7', title: 'Brand identity for a specialty coffee roaster', summary: 'Logo, colour palette, packaging labels, and a short brand guide.', category: 'graphic', skills: ['Logo design', 'Packaging', 'Illustrator'], budgetMin: 72000, budgetMax: 128000, duration: '3–4 weeks', client: 'Siddharth Rao' },
  { id: 'p8', title: 'Paid search setup for a new online shop', summary: 'Account structure, keyword research, ad copy, and conversion tracking.', category: 'marketing', skills: ['Google Ads', 'Analytics', 'Copywriting'], budgetMin: 48000, budgetMax: 88000, duration: '2 weeks', client: 'Neha Gupta' },
]

export interface DemoFreelancer {
  id: string
  name: string
  headline: string
  category: CategorySlug
  skills: string[]
  location: string
  rate: number
  availability: string
}

export const freelancers: DemoFreelancer[] = [
  { id: 'f1', name: 'Amara Okafor', headline: 'Full-stack developer for early-stage products', category: 'web', skills: ['React', 'TypeScript', 'Node.js'], location: 'Lagos, Nigeria', rate: 4400, availability: 'Available from January' },
  { id: 'f2', name: 'Mateo Silva', headline: 'Product designer focused on mobile experiences', category: 'design', skills: ['Figma', 'Design systems', 'User research'], location: 'São Paulo, Brazil', rate: 4800, availability: 'Available now' },
  { id: 'f3', name: 'Priya Raman', headline: 'Data scientist: forecasting and analytics', category: 'data', skills: ['Python', 'SQL', 'Forecasting'], location: 'Chennai, India', rate: 3840, availability: 'Part-time' },
  { id: 'f4', name: 'Lena Hoffmann', headline: 'Brand and packaging designer', category: 'graphic', skills: ['Logo design', 'Packaging', 'Illustrator'], location: 'Hamburg, Germany', rate: 5200, availability: 'Available now' },
  { id: 'f5', name: 'Kofi Mensah', headline: 'Video editor for product and SaaS content', category: 'video', skills: ['Premiere Pro', 'After Effects', 'Captioning'], location: 'Accra, Ghana', rate: 3200, availability: 'Available from February' },
  { id: 'f6', name: 'Hannah Lee', headline: 'B2B content writer for finance and software', category: 'writing', skills: ['SEO writing', 'Finance', 'Editing'], location: 'Toronto, Canada', rate: 3600, availability: 'Available now' },
]
