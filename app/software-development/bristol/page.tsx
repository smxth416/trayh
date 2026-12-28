import LocationPageTemplate from '@/components/LocationPageTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/software-development/bristol/',
  title: 'Software Development for Bristol Firms | Trayh',
  description:
    'Custom software, technical portals, API builds, and fast Next.js websites for Bristol businesses—built remotely from Rajkot, India.',
  locale: 'en_GB',
});

export default function SoftwareBristolPage() {
  return (
    <LocationPageTemplate
      path="/software-development/bristol/"
      metaTitle="Software Development for Bristol Firms | Trayh"
      metaDescription="Custom software, technical portals, API builds, and fast Next.js websites for Bristol businesses—built remotely from Rajkot, India."
      locale="en_GB"
      cityName="Bristol"
      isRajkot={false}
      eyebrow="Software development · Serving Bristol remotely"
      h1="Custom software development for Bristol businesses"
      intro="Precision web applications, data-sync integrations, customer portals, and fast Next.js websites built for Bristol and South West companies by Trayh in Rajkot, India."
      summary="Bristol blends engineering depth, clean-energy projects, independent brands, and technical consultancies—organisations that value clean architecture over bloated page builders. Trayh partners remotely from Rajkot with transparent fixed milestones, TypeScript and PostgreSQL ownership, and regular UK morning engineering reviews."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services/' },
        { name: 'Software development Bristol', path: '/software-development/bristol/' },
      ]}
      serviceName="Software development company Bristol"
      areaServed={['Bristol', 'Bath', 'South West England', 'United Kingdom']}
      imageLabel="Bristol technical web app and data portal preview"
      localContextHeading="What makes a practical software partner for Bristol technical teams?"
      localContextParagraphs={[
        'Technical founders, sustainability teams, and specialist engineering firms across Bristol and Bath prefer software that is straightforward to inspect, fast to load, and free from proprietary lock-in.',
        'Whether you need a customer-facing compliance portal, an API bridge linking field sensors or supplier feeds into PostgreSQL, or a crisp Next.js site rebuilt for speed and search clarity, Trayh writes clean, readable code your internal leads can review anytime.',
        'We work strictly from Rajkot, Gujarat, India (never claiming a South West office), keeping communication calm, direct, and grounded in working staging builds.',
      ]}
      localProblemExample={{
        title: 'Client inspection portal for a Bristol energy consultancy',
        detail:
          'Engineers collect monthly site performance CSVs and safety PDFs across 40 commercial roofs, then manually email ZIP folders to asset owners. We build a clean web portal where clients inspect site status, filter historical reports, and export audit packs in seconds.',
      }}
      relevantSolutions={[
        {
          title: 'Custom web applications',
          detail: 'Maintainable TypeScript & PostgreSQL portals, tools, and internal dashboards.',
          href: '/services/custom-software/',
        },
        {
          title: 'Fast Next.js & GSAP sites',
          detail: 'Performance-first websites with restrained motion and strong accessibility.',
          href: '/services/web-development/',
        },
        {
          title: 'Brand identity systems',
          detail: 'Clear logos, typography, and digital tokens crafted to match product UX.',
          href: '/services/brand-identity/',
        },
      ]}
      workingArrangementHeading="Delivery clarity between Rajkot and Bristol"
      workingFacts={[
        { label: 'Team base', value: 'Rajkot, Gujarat, India (no Bristol office)' },
        { label: 'UK overlap', value: 'Daily weekday GMT/BST morning window' },
        { label: 'Tech stack', value: 'Next.js, TypeScript, Node.js, PostgreSQL' },
        { label: 'Security', value: 'UK cloud hosting & documented code ownership' },
      ]}
      pricingFactors={[
        'Data ingestion, chart/report views, or third-party API complexity.',
        'Multi-tenant client portal isolation and audit-logging needs.',
        'Design system depth (brand tokens, responsive UI, accessibility checks).',
        'Ongoing support SLA or internal developer handover training.',
      ]}
      proofStatement="We publish only real client-approved case studies. Arrange a scoping call to inspect code structure, test strategy, and milestone planning."
      faqs={[
        {
          question: 'Do you have an office in Bristol?',
          answer:
            'No. Trayh is based in Rajkot, Gujarat, India. All workshops, reviews, and sprint demos take place remotely during UK morning hours.',
        },
        {
          question: 'Can our internal technical lead review your pull requests?',
          answer:
            'Yes. We welcome code reviews inside your Git repository and keep modules small, strongly typed, and well-tested.',
        },
        {
          question: 'Do you build carbon, energy, or asset reporting portals?',
          answer:
            'Yes. Structured ingestion, time-series tables, PDF certificate vaults, and role-scoped client views fit naturally into our stack.',
        },
        {
          question: 'How fast are your Next.js websites?',
          answer:
            'Pages are statically generated wherever possible with lean images, semantic HTML, and zero heavy page-builder scripts.',
        },
        {
          question: 'Can we keep our database inside a UK data centre?',
          answer:
            'Yes. Deployment targets your own cloud account in a UK region such as London.',
        },
        {
          question: 'How do we kick off?',
          answer:
            'Share a concise brief via our form or email and we will arrange a direct 30-minute scoping call with our engineers.',
        },
      ]}
      ctaHeading="Plan clean software for your Bristol organisation"
      ctaCopy="Send over your brief or portal idea and we will respond with a straightforward milestone approach."
      ctaButton="Discuss Bristol build"
      siblingCityLinks={[
        { label: 'ERP for Bristol', href: '/erp-development/bristol/' },
        { label: 'Software development London', href: '/software-development/london/' },
        { label: 'Custom software', href: '/services/custom-software/' },
        { label: 'Brand identity', href: '/services/brand-identity/' },
      ]}
    />
  );
}
