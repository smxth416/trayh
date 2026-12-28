export const SITE_URL = 'https://trayh.com';
export const SITE_NAME = 'Trayh';
export const LOGO_PATH = '/assets/aistudio/trayh-pdf-logo_page-0001_c18ab827.jpg';
export const LAST_UPDATED_ISO = '2026-12-28';
export const LAST_UPDATED_LABEL = '28 December 2026';

export const COMPANY = {
  name: 'Trayh',
  streetAddress: '717, Merrygold Square, 150 Ft Ring Road, Madhapar Circle',
  locality: 'Rajkot',
  region: 'Gujarat',
  country: 'India',
  countryCode: 'IN',
  addressLine:
    '717, Merrygold Square, 150 Ft Ring Road, Madhapar Circle, Rajkot, Gujarat, India',
  phoneDisplay: '+91 97235 21345',
  phoneHref: 'tel:+919723521345',
  email: 'info@trayh.com',
  emailHref: 'mailto:info@trayh.com',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=717+Merrygold+Square+150+Ft+Ring+Road+Madhapar+Circle+Rajkot+Gujarat+India',
} as const;

export const AUTHOR_PROFILE = {
  name: 'Trayh Engineering Team',
  role: 'Custom ERP and Web Systems Practice',
  linkedinUrl: 'https://www.linkedin.com/company/trayh',
} as const;

export const REVIEWER_PROFILE = {
  name: 'Trayh Architecture Review',
  role: 'Technical Review Desk, Rajkot',
  linkedinUrl: 'https://www.linkedin.com/company/trayh',
} as const;

export const PRIMARY_NAV = [
  { label: 'Services', href: '/services/' },
  { label: 'Industries', href: '/industries/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
] as const;

export interface ServiceLinkItem {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  group: 'Business systems' | 'Web and commerce' | 'Software' | 'Brand';
  summary: string;
}

export const SERVICE_LINKS: readonly ServiceLinkItem[] = [
  {
    slug: 'erp-development',
    href: '/services/erp-development/',
    title: 'Custom ERP development',
    shortTitle: 'Custom ERP',
    group: 'Business systems',
    summary: 'Sales, purchasing, stock, production, HR, and accounts connected around your rules.',
  },
  {
    slug: 'crm-development',
    href: '/services/crm-development/',
    title: 'CRM development',
    shortTitle: 'CRM',
    group: 'Business systems',
    summary: 'Lead tracking, quotes, follow-ups, and handover to delivery without spreadsheet drift.',
  },
  {
    slug: 'project-management',
    href: '/services/project-management/',
    title: 'Project management software',
    shortTitle: 'PMS',
    group: 'Business systems',
    summary: 'Milestones, time sheets, resource planning, and billing status in one place.',
  },
  {
    slug: 'invoicing-software',
    href: '/services/invoicing-software/',
    title: 'Invoicing software',
    shortTitle: 'Invoicing',
    group: 'Business systems',
    summary: 'VAT and GST ready billing, recurring schedules, credit notes, and payment reminders.',
  },
  {
    slug: 'inventory-management',
    href: '/services/inventory-management/',
    title: 'Inventory management',
    shortTitle: 'Inventory',
    group: 'Business systems',
    summary: 'Batch, serial, warehouse, and reorder control across single or multiple sites.',
  },
  {
    slug: 'hrms-hris',
    href: '/services/hrms-hris/',
    title: 'HRMS and HRIS',
    shortTitle: 'HRMS',
    group: 'Business systems',
    summary: 'Employee records, attendance, leave, shifts, payroll inputs, and onboarding.',
  },
  {
    slug: 'web-development',
    href: '/services/web-development/',
    title: 'Web development',
    shortTitle: 'Websites',
    group: 'Web and commerce',
    summary: 'Fast Next.js, GSAP, and Shopify websites built for search visibility and clear enquiries.',
  },
  {
    slug: 'ecommerce-development',
    href: '/services/ecommerce-development/',
    title: 'E-commerce development',
    shortTitle: 'E-commerce',
    group: 'Web and commerce',
    summary: 'B2B trade portals and retail stores linked directly to live stock and accounts.',
  },
  {
    slug: 'custom-software',
    href: '/services/custom-software/',
    title: 'Custom software development',
    shortTitle: 'Custom software',
    group: 'Software',
    summary: 'Internal portals, workflow tools, and integrations when off-the-shelf software falls short.',
  },
  {
    slug: 'brand-identity',
    href: '/services/brand-identity/',
    title: 'Brand identity and logo design',
    shortTitle: 'Brand identity',
    group: 'Brand',
    summary: 'Logos, typography, colour rules, and digital design systems for growing businesses.',
  },
] as const;

export const INDUSTRY_LINKS = [
  {
    slug: 'manufacturing',
    href: '/industries/manufacturing/',
    title: 'Manufacturing',
    shortTitle: 'Manufacturing',
  },
  {
    slug: 'retail-ecommerce',
    href: '/industries/retail-ecommerce/',
    title: 'Retail and e-commerce',
    shortTitle: 'Retail',
  },
  {
    slug: 'trading-distribution',
    href: '/industries/trading-distribution/',
    title: 'Trading and distribution',
    shortTitle: 'Trading',
  },
  {
    slug: 'engineering-energy',
    href: '/industries/engineering-energy/',
    title: 'Engineering and energy',
    shortTitle: 'Energy',
  },
  {
    slug: 'professional-services',
    href: '/industries/professional-services/',
    title: 'Professional services',
    shortTitle: 'Services',
  },
] as const;

export const LOCATION_ROUTES = [
  { city: 'Rajkot', country: 'India', erpHref: '/erp-development/rajkot/', swHref: '/software-development/rajkot/' },
  { city: 'London', country: 'UK', erpHref: '/erp-development/london/', swHref: '/software-development/london/' },
  { city: 'Manchester', country: 'UK', erpHref: '/erp-development/manchester/', swHref: '/software-development/manchester/' },
  { city: 'Birmingham', country: 'UK', erpHref: '/erp-development/birmingham/', swHref: '/software-development/birmingham/' },
  { city: 'Leeds', country: 'UK', erpHref: '/erp-development/leeds/', swHref: '/software-development/leeds/' },
  { city: 'Bristol', country: 'UK', erpHref: '/erp-development/bristol/', swHref: '/software-development/bristol/' },
] as const;

export const ALL_SITEMAP_PATHS = [
  '/',
  '/about/',
  '/services/',
  ...SERVICE_LINKS.map((s) => s.href),
  '/industries/',
  ...INDUSTRY_LINKS.map((i) => i.href),
  ...LOCATION_ROUTES.map((l) => l.swHref),
  ...LOCATION_ROUTES.map((l) => l.erpHref),
  '/contact/',
  '/privacy/',
  '/cookies/',
  '/terms/',
] as const;
