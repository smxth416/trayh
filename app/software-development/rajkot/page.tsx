import LocationPageTemplate from '@/components/LocationPageTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/software-development/rajkot/',
  title: 'Best Software Development Company in Rajkot | Trayh',
  description:
    'Software development in Rajkot, Gujarat for custom business apps, ERP, CRM, portals, and fast Next.js websites. Visit Trayh at Merrygold Square.',
  locale: 'en_IN',
});

export default function SoftwareRajkotPage() {
  return (
    <LocationPageTemplate
      path="/software-development/rajkot/"
      metaTitle="Best Software Development Company in Rajkot | Trayh"
      metaDescription="Software development in Rajkot, Gujarat for custom business apps, ERP, CRM, portals, and fast Next.js websites. Visit Trayh at Merrygold Square."
      locale="en_IN"
      cityName="Rajkot"
      isRajkot
      eyebrow="Software development · Rajkot, Gujarat"
      h1="Best software development company in Rajkot, Gujarat"
      intro="Trayh designs and engineers custom business software, ERP systems, dealer portals, and fast Next.js websites right from Merrygold Square, 150 Ft Ring Road, Rajkot."
      summary="Saurashtra’s industrial and trading companies increasingly need dependable software beyond desktop billing packages. From mobile-ready dealer ordering portals and HR attendance apps to high-speed export websites and custom ERP systems, our local Rajkot team scopes work clearly in person, builds clean TypeScript software, and supports it directly after launch."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services/' },
        { name: 'Software development Rajkot', path: '/software-development/rajkot/' },
      ]}
      serviceName="Software development company Rajkot"
      areaServed={['Rajkot', 'Saurashtra', 'Gujarat', 'India']}
      imageLabel="Rajkot custom business software and portal preview"
      localContextHeading="What software do growing Rajkot businesses actually need?"
      localContextParagraphs={[
        'Across Rajkot—from Metoda GIDC manufacturers and Shapar-Veraval machine builders to 150 Ft Ring Road retail and service groups—business owners often run on a mix of WhatsApp updates, Excel files, and ageing desktop software that fails on mobile phones.',
        'Slow WordPress templates also fail to convert international buyers researching Indian suppliers online. Moving to fast, cleanly structured Next.js websites and focused internal portals builds trust with both domestic dealers and export customers.',
        'Working with a local team in Madhapar Circle means you can sit down face to face, test prototypes with your actual staff, and avoid endless remote hand-offs.',
      ]}
      localProblemExample={{
        title: 'Replacing WhatsApp dealer orders with a web ordering portal',
        detail:
          'A hardware brand in Rajkot takes repeat orders from 80 distributors across Gujarat and Maharashtra through phone photos and voice notes. We replace that bottleneck with a fast mobile ordering portal showing live pack sizes, approved dealer pricing, order status, and downloadable GST invoices.',
      }}
      relevantSolutions={[
        {
          title: 'Custom business portals',
          detail: 'Dealer ordering, warranty registration, supplier uploads, and internal approval workflows.',
          href: '/services/custom-software/',
        },
        {
          title: 'Fast export & brand websites',
          detail: 'Minimal Next.js and Shopify sites tuned for international buyers and clean technical SEO.',
          href: '/services/web-development/',
        },
        {
          title: 'CRM, HRMS & PMS tools',
          detail: 'Manage leads, quotations, biometric attendance, shifts, and delivery milestones in one place.',
          href: '/services/crm-development/',
        },
      ]}
      workingArrangementHeading="Working with Trayh locally in Rajkot"
      workingFacts={[
        { label: 'Office address', value: '717, Merrygold Square, Madhapar Circle, Rajkot' },
        { label: 'Meetings', value: 'In-person workshops and live staging demos' },
        { label: 'Communication', value: 'English, Gujarati, and Hindi' },
        { label: 'Ownership', value: 'Full source code & cloud handover' },
      ]}
      pricingFactors={[
        'Whether you need a marketing website, a focused internal web app, or a multi-module platform.',
        'Number of user roles (owners, sales reps, dealers, warehouse staff, HR).',
        'Integrations with TallyPrime, WhatsApp notifications, Razorpay, or biometric attendance logs.',
        'Ongoing support SLA and future enhancement cadence.',
      ]}
      proofStatement="We keep all claims grounded and publish case studies only with real client permission. Visit our Rajkot office to review live build standards and discuss your project."
      faqs={[
        {
          question: 'Where is the Trayh office located in Rajkot?',
          answer:
            'You can find us at 717, Merrygold Square, 150 Ft Ring Road, Madhapar Circle, Rajkot, Gujarat, India.',
        },
        {
          question: 'Do you build websites as well as business software?',
          answer:
            'Yes. We build Next.js business websites, Shopify e-commerce stores, and brand identity systems alongside custom ERP and software applications.',
        },
        {
          question: 'Can you replace our old desktop Windows billing or stock app?',
          answer:
            'Yes. We move records safely into a secure web application accessible from office PCs, tablets, and mobile phones with automatic cloud backups.',
        },
        {
          question: 'Will our data remain private and backed up?',
          answer:
            'Yes. Databases run inside encrypted cloud environments you control, with daily automated backups and role-based user access.',
        },
        {
          question: 'How do payments and timelines work?',
          answer:
            'Every project starts with a written scope, fixed milestones, and clear demo checkpoints every two weeks.',
        },
        {
          question: 'Can we start small with one internal tool?',
          answer:
            'Yes. Launching one focused portal or CRM first keeps risk low and lets your team adopt smoothly before expanding.',
        },
      ]}
      ctaHeading="Meet our Rajkot software team"
      ctaCopy="Drop by Merrygold Square or send a note here to discuss your custom web app, portal, or website."
      ctaButton="Start a Rajkot project"
      siblingCityLinks={[
        { label: 'ERP solutions Rajkot', href: '/erp-development/rajkot/' },
        { label: 'Web development', href: '/services/web-development/' },
        { label: 'Custom software', href: '/services/custom-software/' },
        { label: 'About Trayh', href: '/about/' },
      ]}
    />
  );
}
