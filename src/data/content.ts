export const ASSET_BASE_URL =
  'https://api.getlayers.ai/storage/v1/object/public/public/assets/lumora-e8b711fc68';

/**
 * IMPORTANT mapping preserved verbatim from specification:
 * beforeSrc (always-visible base / LCP image) = .../hero/after.jpg
 * afterSrc (brush-revealed image painted on cursor trail) = .../hero/before.jpg
 */
export const HERO_MEDIA = {
  beforeSrc: `${ASSET_BASE_URL}/hero/after.jpg`,
  afterSrc: `${ASSET_BASE_URL}/hero/before.jpg`,
} as const;

export const LIQUID_REVEAL_PARAMS = {
  brushRadius: 143,
  decay: 0.016,
  maxDpr: 2,
  fadeFrames: 120,
  idleFadeRamp: 0.004,
  idleFadeCap: 0.5,
  maxInterpPoints: 60,
} as const;

export const LOADER_FILL_MS = 1300;

export const CLOCK_FALLBACK = {
  time: '9:41am',
  date: '12 March, 2025',
} as const;

export interface NavItem {
  label: string;
  target: string;
  isContact?: boolean;
  hasDropdown?: boolean;
  isCurrent?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', target: 'home', isCurrent: true },
  { label: 'Work', target: 'works' },
  { label: 'Services', target: 'services', hasDropdown: true },
  { label: 'Studio', target: 'about' },
  { label: 'Careers', target: 'careers' },
  { label: 'Contact', target: 'contact', isContact: true },
];

export interface HeroCardItem {
  caption: string;
  title: string;
}

export const HERO_CARD_ITEMS: HeroCardItem[] = [
  { caption: 'Conversion design', title: 'Crafted to convert.' },
  { caption: 'Engineering', title: 'Built to scale.' },
  { caption: 'Brand systems', title: 'Designed to last.' },
];

export const PARTNERS: string[] = [
  'Kaido',
  'Northpeak',
  'Vellum',
  'Orbit',
  'Brightline',
  'Cobalt',
  'Mesa',
];

export interface CreatePillItem {
  label: string;
  variant: 'light' | 'accent' | 'dark' | 'ghost';
  isArrow?: boolean;
}

export const CREATE_BAND_ITEMS: CreatePillItem[] = [
  { label: 'We', variant: 'light' },
  { label: 'Build', variant: 'accent' },
  { label: 'Forward', variant: 'dark', isArrow: true },
  { label: 'Better', variant: 'ghost' },
];

export interface PortfolioItem {
  id: string;
  name: string;
  category: string;
  year: string;
  description: string;
  tags: string[];
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'aster-labs',
    name: 'Aster Labs',
    category: 'Branding',
    year: '2025',
    description:
      'A complete identity and go-to-market system for a fast-moving research startup.',
    tags: ['Branding', 'Strategy', 'Design'],
  },
  {
    id: 'nova-finance',
    name: 'Nova Finance',
    category: 'Product',
    year: '2024',
    description:
      'A finance platform reimagined — clear data, calm interfaces, and effortless flows.',
    tags: ['Product Design', 'Web App', 'QA'],
  },
  {
    id: 'helio-studio',
    name: 'Helio Studio',
    category: 'Identity',
    year: '2023',
    description:
      'A bold visual identity and art direction system built to scale across every surface.',
    tags: ['Brand Identity', 'Art Direction'],
  },
  {
    id: 'pulse-health',
    name: 'Pulse Health',
    category: 'Mobile',
    year: '2023',
    description:
      'A wellness app grounded in research, shipped end to end from concept to release.',
    tags: ['Mobile App', 'UX Research', 'Development'],
  },
];

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  href: string;
}

export const SERVICE_ITEMS: ServiceItem[] = [
  {
    index: '01',
    title: 'Software Development',
    description: 'Scalable web & mobile products built to last.',
    href: '#development',
  },
  {
    index: '02',
    title: 'Product Design',
    description: 'Interfaces that feel effortless and look sharp.',
    href: '#design',
  },
  {
    index: '03',
    title: 'Quality Assurance',
    description: 'Rigorous testing for flawless, confident releases.',
    href: '#qa',
  },
  {
    index: '04',
    title: 'Consulting',
    description: 'Strategy and direction for ambitious teams.',
    href: '#consulting',
  },
];

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export const STAT_ITEMS: StatItem[] = [
  { value: 150, suffix: '+', label: 'Projects delivered' },
  { value: 98, suffix: '%', label: 'Client retention' },
  { value: 12, suffix: '', label: 'Years of craft' },
  { value: 40, suffix: '+', label: 'Team members' },
];

export interface FooterLink {
  label: string;
  href: string;
  scrollTarget?: string;
  isContact?: boolean;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#about', scrollTarget: 'about' },
      { label: 'Careers', href: '#careers', scrollTarget: 'careers' },
      { label: 'Partners', href: '#partners', scrollTarget: 'partners' },
      { label: 'Contact', href: '#contact', isContact: true },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Development', href: '#development', scrollTarget: 'services' },
      { label: 'Design', href: '#design', scrollTarget: 'services' },
      { label: 'Quality Assurance', href: '#qa', scrollTarget: 'services' },
      { label: 'Consulting', href: '#consulting', scrollTarget: 'services' },
    ],
  },
  {
    title: 'Social',
    links: [
      { label: 'X / Twitter', href: '#social-x' },
      { label: 'Behance', href: '#social-behance' },
      { label: 'Dribbble', href: '#social-dribbble' },
      { label: 'LinkedIn', href: '#social-linkedin' },
    ],
  },
];
