import LocationPageTemplate from '@/components/LocationPageTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/erp-development/manchester/',
  title: 'Custom ERP Development for Manchester | Trayh',
  description:
    'Custom ERP for Manchester wholesalers, e-commerce brands, and logistics teams, delivered remotely from Rajkot, India. Request a scoping call.',
  locale: 'en_GB',
});

export default function ErpManchesterPage() {
  return (
    <LocationPageTemplate
      path="/erp-development/manchester/"
      metaTitle="Custom ERP Development for Manchester | Trayh"
      metaDescription="Custom ERP for Manchester wholesalers, e-commerce brands, and logistics teams, delivered remotely from Rajkot, India. Request a scoping call."
      locale="en_GB"
      cityName="Manchester"
      isRajkot={false}
      eyebrow="ERP development · Serving Manchester remotely"
      h1="Custom ERP development for Manchester businesses"
      intro="Built for Greater Manchester wholesale importers, fashion and homeware e-commerce teams, and light industrial suppliers—engineered by Trayh in Rajkot, India with scheduled UK morning collaboration."
      summary="Businesses around Trafford Park, Salford, and the Northern Quarter frequently juggle high SKU counts, seasonal container arrivals, and demanding wholesale buyers. Trayh replaces brittle spreadsheet order trackers with custom ERP platforms that manage landed costs, variant-heavy stock, barcode picking, and Xero or Sage invoicing in one fast browser workspace."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services/' },
        { name: 'ERP development', path: '/services/erp-development/' },
        { name: 'Manchester', path: '/erp-development/manchester/' },
      ]}
      serviceName="Custom ERP solutions Manchester"
      areaServed={['Manchester', 'Greater Manchester', 'United Kingdom']}
      imageLabel="Manchester distribution and variant stock ERP view"
      localContextHeading="How do Greater Manchester wholesalers stay ahead of SKU sprawl?"
      localContextParagraphs={[
        'Greater Manchester remains one of the UK’s busiest hubs for textile, apparel, homeware, and consumer-goods distribution, anchored by large warehousing corridors near Trafford Park and the M60 ring.',
        'Importers face constant swings in freight, customs duty, and supplier lead times across thousands of size, colour, and pack variants. When purchasing sheets sit separately from Shopify or trade portals, warehouses pick the wrong carton pack or oversell incoming container stock.',
        'Trayh operates exclusively from Rajkot, India—we do not pretend to run a Manchester branch. Instead, we offer senior custom ERP architecture and practical day-to-day UK morning communication at sensible fixed milestones.',
      ]}
      localProblemExample={{
        title: 'Container ETAs and multi-variant wholesale in Trafford Park',
        detail:
          'A distributor imports seasonal stock across 120 SKUs with pre-allocated trade orders. Our custom ERP lets buyers allocate incoming container quantities against backorders, distribute freight and duty into true landed unit costs, and print accurate carton pick lists the moment goods clear the bay.',
      }}
      relevantSolutions={[
        {
          title: 'Trading & distribution ERP',
          detail: 'Supplier POs, landed-cost math, credit holds, and carton-to-unit stock conversions.',
          href: '/industries/trading-distribution/',
        },
        {
          title: 'Shopify & B2B trade sync',
          detail: 'Keep public retail channels and login-protected wholesale price books synced to live warehouse counts.',
          href: '/services/ecommerce-development/',
        },
        {
          title: 'Barcode inventory screens',
          detail: 'Tablet-friendly receiving, bin put-away, and pick/pack confirmation built for fast dispatch.',
          href: '/services/inventory-management/',
        },
      ]}
      workingArrangementHeading="Delivery facts for Manchester operations teams"
      workingFacts={[
        { label: 'Team base', value: 'Rajkot, Gujarat, India (no Manchester office)' },
        { label: 'UK overlap', value: 'Weekday mornings GMT/BST for demos & triage' },
        { label: 'Data handling', value: 'UK cloud hosting & strict role permissions' },
        { label: 'Support model', value: 'Direct Slack/email channel & agreed SLAs' },
      ]}
      pricingFactors={[
        'Complexity of SKU matrices (sizes, colours, cartons, pallets, pre-packs).',
        'Number of carrier integrations, warehouse depots, and online storefronts.',
        'Custom B2B wholesale portal and trade credit-limit rules.',
        'Volume of legacy order history and customer pricing lists to migrate.',
      ]}
      proofStatement="Every reference we share is verified and shared privately on request. We publish zero invented Manchester testimonials or synthetic ROI statistics."
      faqs={[
        {
          question: 'Are your developers physically in Manchester?',
          answer:
            'No. Trayh operates from Rajkot, India. We work closely with Manchester businesses remotely over scheduled morning calls, shared staging links, and direct messaging.',
        },
        {
          question: 'Can the ERP handle size-and-colour grids for apparel wholesale?',
          answer:
            'Yes. Variant matrix ordering lets trade reps and buyers enter entire size runs in one screen rather than clicking line by line.',
        },
        {
          question: 'Does it integrate with UK courier labels and pallet networks?',
          answer:
            'Yes. We connect carrier APIs for label generation, manifest creation, and tracking links emailed straight to buyers.',
        },
        {
          question: 'Can incoming sea-freight containers update available-to-sell stock?',
          answer:
            'Yes. Incoming purchase shipments show estimated arrival dates and allow controlled pre-allocation against confirmed wholesale backorders.',
        },
        {
          question: 'How do we test the system before moving live warehouse dispatch?',
          answer:
            'We run staged dry runs with real SKU exports and test pick/pack flows alongside your warehouse supervisor before switching live orders.',
        },
        {
          question: 'What contract protections apply to UK clients?',
          answer:
            'Projects run under written milestone agreements specifying code ownership, confidentiality, data handling, and acceptance criteria before each payment.',
        },
      ]}
      ctaHeading="Streamline Manchester warehouse and trade orders"
      ctaCopy="Tell us about your SKU count, current stock apps, and biggest dispatch bottleneck to receive a practical phase-one scope."
      ctaButton="Discuss Manchester ERP"
      siblingCityLinks={[
        { label: 'Software development Manchester', href: '/software-development/manchester/' },
        { label: 'ERP for Leeds', href: '/erp-development/leeds/' },
        { label: 'ERP for London', href: '/erp-development/london/' },
        { label: 'ERP service overview', href: '/services/erp-development/' },
      ]}
    />
  );
}
