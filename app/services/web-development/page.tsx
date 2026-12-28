import ServicePageTemplate from '@/components/ServicePageTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/services/web-development/',
  title: 'Next.js, GSAP & Shopify Web Development | Trayh',
  description:
    'Fast, search-ready websites built with Next.js, GSAP, and Shopify by Trayh in Rajkot. Clean UX engineered for UK and Indian enquiries.',
});

export default function WebDevelopmentPage() {
  return (
    <ServicePageTemplate
      path="/services/web-development/"
      metaTitle="Next.js, GSAP & Shopify Web Development | Trayh"
      metaDescription="Fast, search-ready websites built with Next.js, GSAP, and Shopify by Trayh in Rajkot. Clean UX engineered for UK and Indian enquiries."
      eyebrow="Service · Web and commerce"
      h1="Fast websites built with Next.js, GSAP, and Shopify"
      intro="Clear, minimal, accessible websites designed to load quickly, rank cleanly in search engines, and turn qualified visitors into real enquiries."
      summary="Slow, cluttered templates hurt both buyer trust and search rankings. Trayh builds modern business websites using Next.js static generation, restrained GSAP motion, and clean Shopify setups when commerce is the goal. Every page ships with semantic HTML, unique metadata, structured schema, and mobile-first layout clarity."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services/' },
        { name: 'Web development', path: '/services/web-development/' },
      ]}
      serviceName="Web development"
      imageLabel="Minimal Next.js marketing website preview"
      problems={[
        'Bloated page-builder sites fail Core Web Vitals on mobile connections.',
        'Confusing navigation and heavy animations bury the main service message.',
        'Poor heading structure, missing canonicals, and client-only text weaken SEO.',
        'Forms break silently or lack clear consent notices for UK and Indian visitors.',
      ]}
      features={[
        { title: 'Next.js App Router builds', detail: 'Statically generated HTML with fast routing, clean URLs, and sharp image handling.' },
        { title: 'Restrained GSAP and Lenis motion', detail: 'Smooth, subtle polish that respects reduced-motion preferences and never hides text.' },
        { title: 'Technical SEO foundations', detail: 'Unique titles, meta descriptions, self-referencing canonicals, JSON-LD, and sitemaps.' },
        { title: 'Shopify storefront setup', detail: 'Clean, maintainable themes, product structures, and payment/shipping flows.' },
      ]}
      process={[
        { step: 'Structure and SEO map', detail: 'Agree page hierarchy, buyer questions, metadata, and enquiry journeys.' },
        { step: 'Visual design system', detail: 'Establish typography, colour tokens, spacing, and mobile layouts.' },
        { step: 'Engineering and motion', detail: 'Code semantic components, forms, schema, and subtle motion.' },
        { step: 'Performance and launch QA', detail: 'Check accessibility, redirects, speed, and analytics consent before going live.' },
      ]}
      stack={[
        { layer: 'Framework', tools: 'Next.js App Router, React, TypeScript' },
        { layer: 'Styling & Motion', tools: 'Tailwind CSS, GSAP, ScrollTrigger, Lenis' },
        { layer: 'Commerce', tools: 'Shopify Liquid / headless Storefront API' },
      ]}
      comparisonHeaders={['Factor', 'Custom Next.js build (Trayh)', 'Heavy page-builder theme']}
      comparisonRows={[
        { criterion: 'Speed & Core Web Vitals', customOption: 'Minimal HTML/JS shipped', offShelfOption: 'Loaded with unused plugins' },
        { criterion: 'SEO & schema control', customOption: 'Full semantic markup control', offShelfOption: 'Cluttered div wrappers' },
        { criterion: 'Long-term maintenance', customOption: 'Clean TypeScript repository', offShelfOption: 'Fragile plugin updates' },
      ]}
      pricingFactors={[
        'Total number of unique page templates and copywriting depth.',
        'Whether Shopify commerce, CMS editing, or multi-language support is needed.',
        'Custom interactive tools, diagrams, or motion choreography.',
        'Technical SEO migration and 301 redirect mapping from an older site.',
      ]}
      proofNote="We measure real page performance on staging before launch and publish portfolio items only with client approval."
      faqs={[
        {
          question: 'Should we choose Next.js or Shopify?',
          answer:
            'Use Next.js for B2B service sites, custom web apps, and high-control content sites. Choose Shopify when managing a product catalogue, checkout, and shipping rates is your core need—or combine both.',
        },
        {
          question: 'Will our site rank well in Google and AI search?',
          answer:
            'We build the technical foundations properly: server-rendered text, semantic headings, structured data, clean URLs, and fast mobile speeds. Rankings then grow with useful, honest content and real external mentions.',
        },
        {
          question: 'Do animations slow down mobile phones?',
          answer:
            'No. We use restrained GPU-friendly transitions and honour reduced-motion system settings so core text is always readable immediately.',
        },
        {
          question: 'Can you migrate our existing URLs without losing traffic?',
          answer:
            'Yes. We map every old URL to its new destination with permanent 301 redirects before switching DNS.',
        },
        {
          question: 'How long does a new website take?',
          answer:
            'Most marketing sites launch in 4 to 8 weeks once content, images, and approvals are ready.',
        },
        {
          question: 'Do you include UK GDPR cookie consent?',
          answer:
            'Yes. Optional analytics load only after explicit visitor consent, paired with clear privacy and cookie notices.',
        },
      ]}
      relatedLinks={[
        { label: 'E-commerce development', href: '/services/ecommerce-development/' },
        { label: 'Brand identity', href: '/services/brand-identity/' },
        { label: 'Software development Rajkot', href: '/software-development/rajkot/' },
      ]}
    />
  );
}
