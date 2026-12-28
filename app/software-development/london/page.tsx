import LocationPageTemplate from '@/components/LocationPageTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/software-development/london/',
  title: 'Software Development Company London | Trayh',
  description:
    'Remote custom software, Next.js web apps, portals, and integrations for London businesses—built by Trayh in Rajkot, India. Request a scope.',
  locale: 'en_GB',
});

export default function SoftwareLondonPage() {
  return (
    <LocationPageTemplate
      path="/software-development/london/"
      metaTitle="Software Development Company London | Trayh"
      metaDescription="Remote custom software, Next.js web apps, portals, and integrations for London businesses—built by Trayh in Rajkot, India. Request a scope."
      locale="en_GB"
      cityName="London"
      isRajkot={false}
      eyebrow="Software development · Serving London remotely"
      h1="Custom software development for London businesses"
      intro="Clean TypeScript web applications, customer portals, Shopify stores, and fast Next.js websites built for London teams by our engineering studio in Rajkot, India."
      summary="London founders and operations leads often face steep domestic agency retainers when building straightforward client portals, internal dashboards, or high-speed marketing sites. Trayh offers a calm, direct alternative: no London office overhead, clear fixed-milestone contracts, daily UK morning overlap, and maintainable Next.js and PostgreSQL codebases your company owns completely."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services/' },
        { name: 'Software development London', path: '/software-development/london/' },
      ]}
      serviceName="Software development company London"
      areaServed={['London', 'United Kingdom']}
      imageLabel="London custom web application and portal view"
      localContextHeading="When does a London business partner with a remote Rajkot engineering team?"
      localContextParagraphs={[
        'Startups, consultancies, property operators, and growing retail brands in London frequently need dependable software built fast: booking portals, onboarding flows, quoting calculators, or rebuilt Next.js marketing websites that stop losing mobile traffic.',
        'Hiring a full-time London engineering team or retaining a large West End agency adds heavy fixed payroll before the workflow is even proven. A dedicated remote build team in Rajkot delivers focused engineering under written acceptance milestones.',
        'For complete clarity: Trayh has no London office, coworking desk, or local phone forwarding number. You collaborate directly with our team in Gujarat during GMT and BST mornings.',
      ]}
      localProblemExample={{
        title: 'Automating client onboarding for a London advisory firm',
        detail:
          'A boutique financial consultancy manages new client KYC uploads, engagement letters, and billing setup across 14 email threads. We build a calm, GDPR-aligned client portal where prospects upload documents once, review status steps clearly, and trigger Xero setup on approval.',
      }}
      relevantSolutions={[
        {
          title: 'Next.js websites & SEO architecture',
          detail: 'Fast, server-rendered business websites with semantic schema and subtle motion.',
          href: '/services/web-development/',
        },
        {
          title: 'Custom client & ops portals',
          detail: 'Self-service logins, document sign-offs, internal approvals, and API glue.',
          href: '/services/custom-software/',
        },
        {
          title: 'Shopify & custom e-commerce',
          detail: 'Clean storefronts and B2B ordering tied to payments, couriers, and stock.',
          href: '/services/ecommerce-development/',
        },
      ]}
      workingArrangementHeading="Remote delivery transparency for London clients"
      workingFacts={[
        { label: 'Headquarters', value: 'Rajkot, Gujarat, India (no London office)' },
        { label: 'Overlap', value: '08:30–13:30 GMT / 09:30–14:30 BST' },
        { label: 'Stack', value: 'Next.js, TypeScript, Node.js, PostgreSQL' },
        { label: 'Code & data', value: 'Your Git repo, UK cloud region hosting' },
      ]}
      pricingFactors={[
        'Project type: marketing website, custom web app, portal, or API integration.',
        'Authentication, role-permission rules, and third-party services (Stripe, Xero, HubSpot).',
        'Design scope (starting from scratch versus building against approved Figma screens).',
        'Security review, testing depth, and post-launch support agreement.',
      ]}
      proofStatement="We never use placeholder London client names or inflated velocity claims. Ask for a live architecture walkthrough during your discovery call."
      faqs={[
        {
          question: 'Does Trayh have a physical office in London?',
          answer:
            'No. Our entire team works from Rajkot, Gujarat, India. All planning calls, design reviews, and demos happen online during UK business hours.',
        },
        {
          question: 'Can you build from our existing Figma designs?',
          answer:
            'Yes. We routinely turn approved Figma files into crisp, accessible Next.js and Tailwind codebases—or handle UX design and engineering end to end.',
        },
        {
          question: 'Are your builds compliant with UK accessibility and GDPR basics?',
          answer:
            'Yes. We build keyboard-accessible semantic HTML with strong contrast, consent-gated analytics, minimal data capture, and UK cloud hosting options.',
        },
        {
          question: 'Do we get full GitHub repository access from week one?',
          answer:
            'Yes. Code commits go directly into a repository you control so progress stays visible and handovers remain effortless.',
        },
        {
          question: 'Can you integrate Stripe, Xero, Slack, or HubSpot?',
          answer:
            'Yes. Standard REST APIs and webhook workflows integrate cleanly with clear retry handling and audit logs.',
        },
        {
          question: 'How quickly can a new project kick off?',
          answer:
            'Discovery workshops typically happen within the first week of enquiry, with fixed-milestone build sprints starting once the written spec is approved.',
        },
      ]}
      ctaHeading="Start a calm, direct build with our Rajkot team"
      ctaCopy="Share your software brief, portal idea, or website goals for an honest milestone estimate in GBP."
      ctaButton="Book a London scoping call"
      siblingCityLinks={[
        { label: 'ERP for London', href: '/erp-development/london/' },
        { label: 'Software development Manchester', href: '/software-development/manchester/' },
        { label: 'Web development', href: '/services/web-development/' },
        { label: 'Custom software', href: '/services/custom-software/' },
      ]}
    />
  );
}
