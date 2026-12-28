import LocationPageTemplate from '@/components/LocationPageTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/erp-development/london/',
  title: 'Custom ERP Development for London SMEs | Trayh',
  description:
    'Custom ERP development for London businesses delivered remotely from Rajkot, India. UK VAT ready with Xero and Sage sync. Book a scoping call.',
  locale: 'en_GB',
});

export default function ErpLondonPage() {
  return (
    <LocationPageTemplate
      path="/erp-development/london/"
      metaTitle="Custom ERP Development for London SMEs | Trayh"
      metaDescription="Custom ERP development for London businesses delivered remotely from Rajkot, India. UK VAT ready with Xero and Sage sync. Book a scoping call."
      locale="en_GB"
      cityName="London"
      isRajkot={false}
      eyebrow="ERP development · Serving London remotely"
      h1="Custom ERP development for London businesses"
      intro="Trayh builds tailored ERP systems for London wholesale, multi-channel retail, and professional services companies—delivered by our engineering team in Rajkot, India under clear UK-friendly overlap hours."
      summary="Growing London SMEs often hit a sharp cost wall with enterprise cloud ERPs: steep annual licence renewals, expensive local implementation consultants, and slow change requests. Working directly with our Rajkot engineers gives you bespoke order, stock, CRM, and Xero/Sage-synced workflows built in clear fixed milestones, with plain UK contracts and GDPR-aligned data handling."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services/' },
        { name: 'ERP development', path: '/services/erp-development/' },
        { name: 'London', path: '/erp-development/london/' },
      ]}
      serviceName="Custom ERP solutions London"
      areaServed={['London', 'United Kingdom']}
      imageLabel="London wholesale and services ERP interface"
      localContextHeading="What ERP bottlenecks do growing London SMEs face?"
      localContextParagraphs={[
        'Across Greater London—from Park Royal food and trade distributors to Shoreditch e-commerce brands and City consultancies—teams typically scale quickly on a patchwork of Shopify, Xero, HubSpot, and spreadsheets. That works at ten staff, then breaks sharply once multiple sales channels, bonded or third-party warehouses, and complex billing terms arrive.',
        'London buyers also face high overhead when evaluating Tier-1 ERP suites or hiring large domestic agencies for relatively straightforward bespoke workflows. Building the exact operational layer you need and keeping Xero or Sage for statutory accounting avoids paying twice.',
        'To be completely transparent: Trayh has no London office or virtual Mayfair address. You work directly with our permanent engineering team in Rajkot, Gujarat during your UK morning hours.',
      ]}
      localProblemExample={{
        title: 'Unifying multi-channel orders and trade accounts in Park Royal',
        detail:
          'A London importer sells wholesale pallets on 30-day credit terms alongside direct retail orders via Shopify. Our custom ERP checks credit holds, reserves shared warehouse stock from one ledger, books courier labels, and pushes reconciled VAT invoices directly into Xero.',
      }}
      relevantSolutions={[
        {
          title: 'Multi-channel stock & 3PL sync',
          detail: 'Keep Shopify, trade portals, and third-party London or Kent warehouses aligned continuously.',
          href: '/services/inventory-management/',
        },
        {
          title: 'Proposal-to-invoice platforms',
          detail: 'Unify retainers, timesheets, milestones, and VAT billing for London agencies and consultancies.',
          href: '/industries/professional-services/',
        },
        {
          title: 'Xero & Sage invoicing automation',
          detail: 'Automate credit notes, GBP/EUR invoices, and debtor ageing without manual re-keying.',
          href: '/services/invoicing-software/',
        },
      ]}
      workingArrangementHeading="How remote delivery works between Rajkot and London"
      workingFacts={[
        { label: 'Time-zone overlap', value: 'Daily 08:30–13:30 GMT / 09:30–14:30 BST' },
        { label: 'Team location', value: '100% built in Rajkot, India (no UK office)' },
        { label: 'Data & privacy', value: 'UK cloud region hosting & UK GDPR aligned' },
        { label: 'Contracts & billing', value: 'Written milestone agreements in GBP' },
      ]}
      pricingFactors={[
        'Integration scope across Xero, Sage, Shopify, 3PL warehouses, or payment gateways.',
        'Multi-currency handling (GBP, EUR, USD) and UK VAT reverse-charge rules.',
        'Data migration volume from spreadsheets or legacy subscriptions.',
        'Ongoing support SLA hours aligned with London working days.',
      ]}
      proofStatement="We do not invent London client logos or claim a local office. Detailed technical walkthroughs and reference checks are arranged directly during scoping calls."
      faqs={[
        {
          question: 'Do you have an office or meeting room in London?',
          answer:
            'No. Trayh is based solely in Rajkot, Gujarat, India. All discovery workshops, weekly demos, and support handovers take place over video call during UK business hours.',
        },
        {
          question: 'Can our ERP database stay hosted inside a UK cloud region?',
          answer:
            'Yes. We deploy inside your own AWS, GCP, or equivalent account with UK (London) region hosting so your company controls data residency and backups.',
        },
        {
          question: 'How do you handle UK GDPR and DPAs?',
          answer:
            'We collect only minimal operational fields, enforce role-based access and encrypted transport, and sign clear data processing terms aligned with UK GDPR expectations prior to staging real records.',
        },
        {
          question: 'Will this replace Xero or Sage?',
          answer:
            'Usually no. Most London clients keep Xero or Sage for statutory accounting and MTD VAT submission while the custom ERP manages quotes, stock, purchasing, and operational billing.',
        },
        {
          question: 'What hours can we reach your engineers during GMT and BST?',
          answer:
            'We provide consistent morning and early-afternoon UK overlap (roughly 4.5 to 5 hours every weekday) for stand-ups, demos, and rapid bug triage.',
        },
        {
          question: 'Can you quote in GBP with fixed phase milestones?',
          answer:
            'Yes. Once discovery clarifies your modules and integrations, we issue a clear GBP milestone schedule so budgets remain predictable.',
        },
      ]}
      ctaHeading="Scope a custom ERP with transparent UK overlap"
      ctaCopy="Book a 30-minute video call from London during your morning hours to review your current workflows and Xero or Sage stack."
      ctaButton="Book a London call"
      siblingCityLinks={[
        { label: 'Software development London', href: '/software-development/london/' },
        { label: 'ERP for Manchester', href: '/erp-development/manchester/' },
        { label: 'ERP for Bristol', href: '/erp-development/bristol/' },
        { label: 'ERP service overview', href: '/services/erp-development/' },
      ]}
    />
  );
}
