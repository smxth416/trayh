import LocationPageTemplate from '@/components/LocationPageTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/erp-development/birmingham/',
  title: 'Custom ERP Development for Birmingham | Trayh',
  description:
    'Custom manufacturing and engineering ERP for Birmingham SMEs, built remotely by Trayh in Rajkot, India with UK overlap. Request a scope.',
  locale: 'en_GB',
});

export default function ErpBirminghamPage() {
  return (
    <LocationPageTemplate
      path="/erp-development/birmingham/"
      metaTitle="Custom ERP Development for Birmingham | Trayh"
      metaDescription="Custom manufacturing and engineering ERP for Birmingham SMEs, built remotely by Trayh in Rajkot, India with UK overlap. Request a scope."
      locale="en_GB"
      cityName="Birmingham"
      isRajkot={false}
      eyebrow="ERP development · Serving Birmingham remotely"
      h1="Custom ERP development for Birmingham businesses"
      intro="Practical manufacturing, fabrication, and trade ERP software built for West Midlands businesses—delivered directly by our engineering team in Rajkot, India, home to a similar industrial engineering culture."
      summary="Many West Midlands manufacturers in automotive components, precision machining, metal finishing, and industrial distribution still rely on ageing desktop tools or disconnected spreadsheets. Trayh designs modern web-based ERPs covering bills of materials, batch traceability, subcontracting, QA inspection, and Sage/Xero sync—built with full code ownership and no escalating per-seat licence fees."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services/' },
        { name: 'ERP development', path: '/services/erp-development/' },
        { name: 'Birmingham', path: '/erp-development/birmingham/' },
      ]}
      serviceName="Custom ERP solutions Birmingham"
      areaServed={['Birmingham', 'West Midlands', 'United Kingdom']}
      imageLabel="Birmingham precision manufacturing ERP workflow"
      localContextHeading="Why does Trayh’s Rajkot engineering background suit Birmingham manufacturers?"
      localContextParagraphs={[
        'Across Birmingham, Sandwell, Solihull, and the wider West Midlands, small and mid-sized factories face familiar pressures: tight OEM lead times, rising energy and alloy costs, subcontracted surface finishing, and strict batch-certificate requests from buyers.',
        'Because our home city of Rajkot shares that precision engineering and subcontracting DNA, our analysts already understand job cards, heat numbers, outside processing losses, and weight-to-piece conversions before the first workshop ends.',
        'We serve Birmingham clients remotely from India—with no Midlands sales office—so your investment goes straight into engineering time, clean UX, and reliable data migration.',
      ]}
      localProblemExample={{
        title: 'Batch traceability for West Midlands metal finishers',
        detail:
          'A precision engineering supplier processes parts through CNC, heat treatment, and plating before sending batches to automotive buyers. Our ERP ties every dispatch certificate back to incoming material certificates, inspection tolerances, and operator sign-offs in seconds.',
      }}
      relevantSolutions={[
        {
          title: 'Manufacturing ERP & job cards',
          detail: 'Manage BOM revisions, work-in-progress, outside subcontracting, and real job margins.',
          href: '/industries/manufacturing/',
        },
        {
          title: 'Inventory & batch traceability',
          detail: 'Raw stock reservations, lot numbers, quarantine holds, and cycle counting on tablets.',
          href: '/services/inventory-management/',
        },
        {
          title: 'Legacy tool replacement',
          detail: 'Move safely off ageing desktop Access or Excel trackers onto cloud-backed web software.',
          href: '/services/custom-software/',
        },
      ]}
      workingArrangementHeading="Practical working facts for Birmingham teams"
      workingFacts={[
        { label: 'Delivery office', value: 'Rajkot, Gujarat, India (no UK office)' },
        { label: 'Call window', value: 'UK morning GMT/BST video reviews & demos' },
        { label: 'Data residency', value: 'Hosted in your chosen UK cloud region' },
        { label: 'Accounts sync', value: 'Sage, Xero, or QuickBooks exports' },
      ]}
      pricingFactors={[
        'Number of production stages, external subcontracting loops, and QA forms.',
        'Legacy database migration complexity (CSV, Access, older SQL, or spreadsheets).',
        'Shop-floor tablet screens and barcode or label printing needs.',
        'Certificate PDF templates required for OEM or trade customers.',
      ]}
      proofStatement="We do not invent West Midlands client logos or quote unverified efficiency percentages. Ask us for a live workflow walkthrough tailored to your plant."
      faqs={[
        {
          question: 'Do you have a branch office in Birmingham?',
          answer:
            'No. Trayh is based in Rajkot, Gujarat, India. We partner with Birmingham and West Midlands companies remotely under written milestone contracts.',
        },
        {
          question: 'Can your ERP generate material or batch compliance certificates?',
          answer:
            'Yes. Quality test results and incoming supplier heat certificates link directly to finished work orders to produce branded PDF dispatch packs.',
        },
        {
          question: 'Will it handle subcontracted finishing or coating steps?',
          answer:
            'Yes. Outgoing works orders track issued quantities, partial returns, scrap rates, and vendor charges before accounts posts the purchase bill.',
        },
        {
          question: 'Can we start by replacing just our stock and job-card spreadsheets?',
          answer:
            'Yes. Starting with one high-friction bottleneck proves value rapidly before extending into purchasing, quoting, and HR.',
        },
        {
          question: 'Does the system work with Sage 50 or Xero?',
          answer:
            'Yes. We build clean ledger exports or API connections so your finance team avoids re-entering sales invoices and supplier bills.',
        },
        {
          question: 'Who owns the finished software?',
          answer:
            'Your business owns the custom application source code, database schema, and backups in your own cloud account.',
        },
      ]}
      ctaHeading="Modernise your Birmingham production workflows"
      ctaCopy="Share the spreadsheet or legacy system causing the most rework and we will outline a staged, fixed-milestone plan."
      ctaButton="Book a Birmingham call"
      siblingCityLinks={[
        { label: 'Software development Birmingham', href: '/software-development/birmingham/' },
        { label: 'ERP for Manchester', href: '/erp-development/manchester/' },
        { label: 'ERP in Rajkot', href: '/erp-development/rajkot/' },
        { label: 'Manufacturing ERP', href: '/industries/manufacturing/' },
      ]}
    />
  );
}
