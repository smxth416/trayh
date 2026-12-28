import LocationPageTemplate from '@/components/LocationPageTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/software-development/manchester/',
  title: 'Software Development for Manchester | Trayh',
  description:
    'Custom software, Shopify commerce, B2B portals, and API tools for Manchester businesses, delivered remotely from Rajkot, India.',
  locale: 'en_GB',
});

export default function SoftwareManchesterPage() {
  return (
    <LocationPageTemplate
      path="/software-development/manchester/"
      metaTitle="Software Development for Manchester | Trayh"
      metaDescription="Custom software, Shopify commerce, B2B portals, and API tools for Manchester businesses, delivered remotely from Rajkot, India."
      locale="en_GB"
      cityName="Manchester"
      isRajkot={false}
      eyebrow="Software development · Serving Manchester remotely"
      h1="Custom software development for Manchester businesses"
      intro="Bespoke web applications, B2B trade portals, Shopify storefronts, and operational integrations built for Greater Manchester firms from our office in Rajkot, India."
      summary="Manchester’s thriving digital retail, wholesale trade, and property sectors rely heavily on fast, uncluttered web tools. Whether you need a custom Shopify experience tied to live stock, a trade buyer portal, or an internal operations tool replacing heavy spreadsheets, Trayh delivers maintainable TypeScript builds with scheduled UK morning calls and zero local-office mark-up."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services/' },
        { name: 'Software development Manchester', path: '/software-development/manchester/' },
      ]}
      serviceName="Software development company Manchester"
      areaServed={['Manchester', 'Greater Manchester', 'United Kingdom']}
      imageLabel="Manchester B2B commerce and portal software screen"
      localContextHeading="What software builds help Manchester growth teams move faster?"
      localContextParagraphs={[
        'Across Manchester, Salford, Stockport, and Trafford, ambitious SMEs frequently outgrow generic WordPress sites and off-the-shelf SaaS plug-ins. Marketing teams struggle with slow mobile pages while operations staff copy order details between apps every morning.',
        'Focused custom software solves the exact bridge that breaks: a fast trade ordering portal, automated courier/order sync, a custom CRM pipeline tied to quoting, or a clean Next.js website built for Core Web Vitals.',
        'Trayh is strictly based in Rajkot, India—no virtual Manchester address—offering direct access to senior builders who document everything in plain English.',
      ]}
      localProblemExample={{
        title: 'Replacing PDF catalogues with a live wholesale portal in Salford',
        detail:
          'A homeware brand emails seasonal PDF price lists to independent shops across the North West and keys orders manually into Shopify. We build a password-protected trade portal with contract discounts, minimum case quantities, live stock flags, and instant bank/invoice checkout.',
      }}
      relevantSolutions={[
        {
          title: 'Shopify & B2B storefronts',
          detail: 'High-speed retail shops and trade portals built to keep product stock honest.',
          href: '/services/ecommerce-development/',
        },
        {
          title: 'Brand & web rebuilds',
          detail: 'Refresh visual identity and migrate legacy sites to fast, SEO-ready Next.js builds.',
          href: '/services/web-development/',
        },
        {
          title: 'API & workflow automation',
          detail: 'Connect couriers, warehouses, CRM leads, and accounting tools cleanly.',
          href: '/services/custom-software/',
        },
      ]}
      workingArrangementHeading="How remote work runs between Rajkot and Manchester"
      workingFacts={[
        { label: 'Team base', value: 'Rajkot, Gujarat, India (no UK office)' },
        { label: 'Meeting window', value: 'Daily UK GMT/BST morning overlap' },
        { label: 'Contracting', value: 'Fixed-milestone written scope in GBP' },
        { label: 'Ownership', value: 'Full code, docs, and cloud ownership' },
      ]}
      pricingFactors={[
        'Storefront versus custom portal or internal integration complexity.',
        'Number of product variants, price lists, and external API endpoints.',
        'Design work required alongside engineering.',
        'URL migration and 301 redirect mapping for website rebuilds.',
      ]}
      proofStatement="We share realistic technical plans and live staging builds during discovery rather than invented Manchester awards or reviews."
      faqs={[
        {
          question: 'Are you based locally in Manchester?',
          answer:
            'No. Our engineering office is in Rajkot, Gujarat, India. We work seamlessly with Manchester clients over weekday morning video calls and shared task boards.',
        },
        {
          question: 'Can you rebuild a slow Shopify or WooCommerce store?',
          answer:
            'Yes. We streamline themes, trim heavy scripts, migrate product data cleanly, and protect existing search rankings with proper 301 redirects.',
        },
        {
          question: 'Do you build internal tools as well as public websites?',
          answer:
            'Yes. Many clients pair a public marketing or commerce site with a custom back-office dashboard or CRM.',
        },
        {
          question: 'Can our Manchester operations team test features during development?',
          answer:
            'Yes. Every two-week sprint deploys to a private staging link so your team can click through real flows before launch.',
        },
        {
          question: 'How do you handle data security for UK customers?',
          answer:
            'Applications use encrypted HTTPS, scoped permissions, validated inputs, and UK cloud region hosting when requested.',
        },
        {
          question: 'Can we also add brand design or logo work?',
          answer:
            'Yes. Our brand identity service aligns logos, typography, and design tokens straight into your new software or website.',
        },
      ]}
      ctaHeading="Build cleaner software for your Manchester team"
      ctaCopy="Send a short brief covering your website, trade portal, or integration goal for a plain-English estimate."
      ctaButton="Discuss Manchester build"
      siblingCityLinks={[
        { label: 'ERP for Manchester', href: '/erp-development/manchester/' },
        { label: 'Software development Leeds', href: '/software-development/leeds/' },
        { label: 'E-commerce development', href: '/services/ecommerce-development/' },
        { label: 'Brand identity', href: '/services/brand-identity/' },
      ]}
    />
  );
}
