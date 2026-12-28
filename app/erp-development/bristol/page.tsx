import LocationPageTemplate from '@/components/LocationPageTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/erp-development/bristol/',
  title: 'Custom ERP Development for Bristol Firms | Trayh',
  description:
    'Custom ERP for Bristol energy, engineering, trade, and specialist manufacturing firms, built remotely by Trayh in Rajkot, India.',
  locale: 'en_GB',
});

export default function ErpBristolPage() {
  return (
    <LocationPageTemplate
      path="/erp-development/bristol/"
      metaTitle="Custom ERP Development for Bristol Firms | Trayh"
      metaDescription="Custom ERP for Bristol energy, engineering, trade, and specialist manufacturing firms, built remotely by Trayh in Rajkot, India."
      locale="en_GB"
      cityName="Bristol"
      isRajkot={false}
      eyebrow="ERP development · Serving Bristol remotely"
      h1="Custom ERP development for Bristol businesses"
      intro="Focused custom ERP platforms for Bristol and South West engineering, clean-energy, specialist food/drink trade, and technical service businesses—engineered by Trayh in Rajkot, India."
      summary="Growing organisations around Bristol, Avonmouth, and Bath often require unusually specific compliance records, batch traceability, or project-costing rules that generic ERP apps fight against. Trayh delivers maintainable web ERPs shaped to those exact workflows, paired with honest UK-hours communication, fixed milestones, and full source-code ownership."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services/' },
        { name: 'ERP development', path: '/services/erp-development/' },
        { name: 'Bristol', path: '/erp-development/bristol/' },
      ]}
      serviceName="Custom ERP solutions Bristol"
      areaServed={['Bristol', 'South West England', 'United Kingdom']}
      imageLabel="Bristol engineering and compliance ERP overview"
      localContextHeading="Why do Bristol technical and trade businesses go custom?"
      localContextParagraphs={[
        'Bristol and the wider South West are home to renewable-energy contractors, aerospace and marine component suppliers, independent wholesalers, and fast-growing technical consultancies.',
        'These businesses rarely fit a one-size retail template. Teams need clean links between project budgets, site inspection logs, serialised parts, expiry-dated goods, and client compliance packs—yet find enterprise suites overly complex for 20 to 150 staff.',
        'Trayh works remotely from Rajkot, Gujarat, India (with no Bristol address or sales branch), helping South West teams replace spreadsheet glue with calm, fast internal software.',
      ]}
      localProblemExample={{
        title: 'Project costing and site compliance for South West energy installers',
        detail:
          'A commercial solar and battery installer runs multi-week site projects alongside ongoing maintenance plans. Our custom ERP tracks procurement against each project BOQ, logs serialised inverters and commissioning certificates, and schedules annual maintenance visits automatically.',
      }}
      relevantSolutions={[
        {
          title: 'Engineering & energy ERP',
          detail: 'Serialised asset registers, commissioning records, site spares, and AMC renewals.',
          href: '/industries/engineering-energy/',
        },
        {
          title: 'Project tracking & timesheets',
          detail: 'Compare quoted hours and materials against live site costs before margin slips.',
          href: '/services/project-management/',
        },
        {
          title: 'Multi-warehouse stock',
          detail: 'Batch, expiry, and van-stock visibility from Avonmouth depots out to client sites.',
          href: '/services/inventory-management/',
        },
      ]}
      workingArrangementHeading="Transparent delivery between Rajkot and Bristol"
      workingFacts={[
        { label: 'Office location', value: 'Rajkot, Gujarat, India (no Bristol office)' },
        { label: 'Working overlap', value: 'Weekday UK mornings GMT/BST' },
        { label: 'Data protection', value: 'UK cloud hosting & UK GDPR aligned' },
        { label: 'Ownership', value: 'Full repository & database ownership' },
      ]}
      pricingFactors={[
        'Number of compliance certificates, checklists, and serial tracking rules.',
        'Integration scope across Xero, Sage, supplier feeds, or customer portals.',
        'Data migration from legacy spreadsheets or older industry apps.',
        'Reporting complexity across projects, assets, and recurring contracts.',
      ]}
      proofStatement="We share realistic technical walkthroughs and milestone plans directly on discovery calls—never invented Bristol logos or synthetic metrics."
      faqs={[
        {
          question: 'Do you operate an office in Bristol or Bath?',
          answer:
            'No. Trayh operates from Rajkot, Gujarat, India. We collaborate remotely with Bristol and South West clients during UK morning working hours.',
        },
        {
          question: 'Can the ERP store safety, calibration, or commissioning PDFs?',
          answer:
            'Yes. Documents attach directly to specific serialised assets, jobs, or batches with timestamps and client-portal sharing permissions.',
        },
        {
          question: 'Is this suitable for small specialist manufacturers?',
          answer:
            'Yes. Small-batch assembly, sub-contracted machining, and custom test records fit naturally into our modular ERP architecture.',
        },
        {
          question: 'Can finance keep working in Xero or Sage?',
          answer:
            'Yes. Most clients keep statutory books inside Xero or Sage while syncing finalised sales invoices, supplier bills, and project cost totals automatically.',
        },
        {
          question: 'How long does a phased build take?',
          answer:
            'Most core builds launch in 8 to 14 weeks for phase one, with fortnightly staging demos so your team shapes each screen early.',
        },
        {
          question: 'How do you handle confidentiality and IP?',
          answer:
            'Written NDAs, clean Git ownership in your cloud account, and UK GDPR-aligned data processing terms are put in place before real data is uploaded.',
        },
      ]}
      ctaHeading="Build an ERP that matches how your Bristol team works"
      ctaCopy="Tell us about your projects, assets, or compliance checklists and we will outline a calm, staged build plan."
      ctaButton="Discuss Bristol ERP"
      siblingCityLinks={[
        { label: 'Software development Bristol', href: '/software-development/bristol/' },
        { label: 'ERP for London', href: '/erp-development/london/' },
        { label: 'ERP for Leeds', href: '/erp-development/leeds/' },
        { label: 'Engineering & energy ERP', href: '/industries/engineering-energy/' },
      ]}
    />
  );
}
