import LocationPageTemplate from '@/components/LocationPageTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/erp-development/rajkot/',
  title: 'Custom ERP Solutions in Rajkot, Gujarat | Trayh',
  description:
    'Custom ERP development built in Rajkot for local foundries, CNC units, trading firms, and exporters. Visit Trayh at Merrygold Square.',
  locale: 'en_IN',
});

export default function ErpRajkotPage() {
  return (
    <LocationPageTemplate
      path="/erp-development/rajkot/"
      metaTitle="Custom ERP Solutions in Rajkot, Gujarat | Trayh"
      metaDescription="Custom ERP development built in Rajkot for local foundries, CNC units, trading firms, and exporters. Visit Trayh at Merrygold Square."
      locale="en_IN"
      cityName="Rajkot"
      isRajkot
      eyebrow="ERP development · Rajkot, Gujarat"
      h1="Custom ERP solutions in Rajkot, Gujarat"
      intro="Trayh builds custom ERP software directly from our office at Merrygold Square, 150 Ft Ring Road, Rajkot—tailored for Saurashtra’s engineering plants, foundries, machine makers, and wholesale distributors."
      summary="Local businesses across Metoda GIDC, Shapar-Veraval, and Bhaktinagar industrial estates frequently outgrow paper job-work books and standalone Tally billing. We walk your shop floor or warehouse in person, map real material flows, outside processing challans, and GST invoicing, and deliver a fast browser-based ERP your team owns outright without annual per-seat licence jumps."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services/' },
        { name: 'ERP development', path: '/services/erp-development/' },
        { name: 'Rajkot', path: '/erp-development/rajkot/' },
      ]}
      serviceName="Custom ERP solutions Rajkot"
      areaServed={['Rajkot', 'Gujarat', 'India']}
      imageLabel="Rajkot manufacturing and job-work ERP screen"
      localContextHeading="Why do Rajkot manufacturers outgrow standard accounting packages?"
      localContextParagraphs={[
        'Rajkot’s economy runs on precision castings, CNC turning, hydraulic parts, bearings, agricultural machinery, kitchenware, and industrial fasteners. Most plants depend on a tight network of external job-work vendors for heat treatment, plating, grinding, and coating.',
        'Standard billing packages handle finished invoices well, yet fail to track raw brass or steel issued in kilograms against finished pieces returned across three vendors. Owners end up reconciling challans, scrap loss, and pending balances in notebooks every evening.',
        'Because Trayh is based right in Madhapar Circle, our engineers can visit your unit, sit beside dispatch clerks and storekeepers, and shape screens around how your plant actually operates.',
      ]}
      localProblemExample={{
        title: 'Tracking CNC & plating job-work in Shapar-Veraval',
        detail:
          'A component maker sends 500 machined shafts to an external plater and receives 320 back in lot one with 8 rejected pieces. Our ERP tracks pending vendor balances, rejection reasons, weight tolerances, and vendor labour charges automatically before accounts clears the bill.',
      }}
      relevantSolutions={[
        {
          title: 'Manufacturing ERP & BOM',
          detail: 'Heat numbers, multi-stage job cards, job-work challans, and scrap accounting built for GIDC plants.',
          href: '/industries/manufacturing/',
        },
        {
          title: 'Inventory & godown control',
          detail: 'Manage raw bars, semi-finished WIP, packed cartons, and spare parts across multiple godowns.',
          href: '/services/inventory-management/',
        },
        {
          title: 'GST & TallyPrime sync',
          detail: 'Generate HSN-ready tax invoices, e-way data, and clean voucher exports straight into TallyPrime.',
          href: '/services/invoicing-software/',
        },
      ]}
      workingArrangementHeading="How we work with Rajkot business owners"
      workingFacts={[
        { label: 'Local office', value: 'Merrygold Square, 150 Ft Ring Road, Rajkot' },
        { label: 'Discovery', value: 'In-person shop floor and store walkthroughs' },
        { label: 'Languages', value: 'Plain English, Gujarati, and Hindi support' },
        { label: 'Accounting', value: 'TallyPrime integration & GST readiness' },
      ]}
      pricingFactors={[
        'Whether phase one covers stores, dispatch, and billing only or full multi-stage production and QA.',
        'Number of outside job-work steps, weight-to-piece conversions, and export packing lists.',
        'Existing Excel sheets or Tally masters that need cleanup prior to go-live.',
        'On-site training sessions needed for storekeepers and floor supervisors.',
      ]}
      proofStatement="We welcome Rajkot owners to visit our office to review live architecture demos and discuss local requirements directly. Published case studies appear only after written client sign-off."
      faqs={[
        {
          question: 'Can we meet your ERP team in person in Rajkot?',
          answer:
            'Yes. Our office is at 717, Merrygold Square, 150 Ft Ring Road, Madhapar Circle, Rajkot, and we regularly visit plants in Metoda, Shapar-Veraval, Lodhika, and Bhaktinagar.',
        },
        {
          question: 'Will our staff still keep using TallyPrime for GST filing?',
          answer:
            'Yes. Most Rajkot clients keep TallyPrime with their chartered accountant while running daily orders, godown stock, job-work challans, and dispatch inside the custom ERP.',
        },
        {
          question: 'Can the ERP handle both domestic GST and export shipments?',
          answer:
            'Yes. Export packing lists, multi-currency proforma invoices, LUT tracking, and container schedules can sit alongside normal domestic GST sales.',
        },
        {
          question: 'Is it easy for floor staff who prefer simple screens?',
          answer:
            'Yes. We design clean, high-contrast screens with short forms, dropdown defaults, and barcode options so clerks learn quickly with minimal typing.',
        },
        {
          question: 'How long does a typical Rajkot ERP rollout take?',
          answer:
            'A focused phase one covering purchasing, stores, orders, and dispatch usually goes live within 8 to 12 weeks.',
        },
        {
          question: 'Do you offer annual per-user licence fees?',
          answer:
            'No. You own the custom software build and pay only predictable cloud hosting and optional ongoing support.',
        },
      ]}
      ctaHeading="Plan your plant’s ERP with a local Rajkot team"
      ctaCopy="Book an in-person walkthrough at our Merrygold Square office or your industrial unit to map your first phase."
      ctaButton="Book a Rajkot call"
      siblingCityLinks={[
        { label: 'Software development Rajkot', href: '/software-development/rajkot/' },
        { label: 'ERP for London', href: '/erp-development/london/' },
        { label: 'ERP for Birmingham', href: '/erp-development/birmingham/' },
        { label: 'ERP service overview', href: '/services/erp-development/' },
      ]}
    />
  );
}
