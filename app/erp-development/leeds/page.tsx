import LocationPageTemplate from '@/components/LocationPageTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/erp-development/leeds/',
  title: 'Custom ERP Development for Leeds Firms | Trayh',
  description:
    'Custom ERP software for Leeds engineering, print, trade, and service businesses, delivered remotely from Rajkot, India. Book a clear scope call.',
  locale: 'en_GB',
});

export default function ErpLeedsPage() {
  return (
    <LocationPageTemplate
      path="/erp-development/leeds/"
      metaTitle="Custom ERP Development for Leeds Firms | Trayh"
      metaDescription="Custom ERP software for Leeds engineering, print, trade, and service businesses, delivered remotely from Rajkot, India. Book a clear scope call."
      locale="en_GB"
      cityName="Leeds"
      isRajkot={false}
      eyebrow="ERP development · Serving Leeds remotely"
      h1="Custom ERP development for Leeds businesses"
      intro="Clean, custom ERP software for West Yorkshire distributors, engineering contractors, specialist printers, and growing B2B service firms—engineered by Trayh in Rajkot, India."
      summary="Mid-sized Leeds organisations often sit between two poor choices: pay ongoing per-seat fees for heavy ERP suites they barely use, or stitch together five separate apps with manual exports. Trayh builds right-sized web ERPs linking quoting, orders, stock, field jobs, and Xero/Sage invoicing, delivered transparently during UK morning hours."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services/' },
        { name: 'ERP development', path: '/services/erp-development/' },
        { name: 'Leeds', path: '/erp-development/leeds/' },
      ]}
      serviceName="Custom ERP solutions Leeds"
      areaServed={['Leeds', 'West Yorkshire', 'United Kingdom']}
      imageLabel="Leeds service-contract and trade ERP interface"
      localContextHeading="What operational challenges show up most across Leeds SMEs?"
      localContextParagraphs={[
        'Leeds combines dense commercial logistics along the M1 and M62 corridors with specialist engineering, healthcare supply, print/packaging, and regional professional services firms.',
        'Operations managers frequently struggle when project-based quotes, recurring maintenance contracts, and warehouse consumables run on separate trackers. Invoices go out late because signed delivery notes or engineer job sheets sit in email attachments.',
        'Trayh serves Leeds clients directly from our Rajkot office in Gujarat, India—never implying a Yorkshire branch—giving small teams dependable senior engineering with calm, plain-English project tracking.',
      ]}
      localProblemExample={{
        title: 'Connecting site installations and recurring service in West Yorkshire',
        detail:
          'An industrial equipment supplier near Leeds installs units on client sites and manages annual inspection contracts. Our ERP tracks installation milestones, moves finished serial numbers straight into the asset register, schedules technician visits, and drafts renewal invoices automatically.',
      }}
      relevantSolutions={[
        {
          title: 'Field assets & job sheets',
          detail: 'Mobile checklists, spare-part allocation, warranty dates, and AMC contract renewals.',
          href: '/industries/engineering-energy/',
        },
        {
          title: 'CRM & quoting workflows',
          detail: 'Structured tender pricing, approval chains, and one-click conversion into live orders.',
          href: '/services/crm-development/',
        },
        {
          title: 'Invoicing & debtor tracking',
          detail: 'Scheduled retainer invoices, milestone claims, and Xero or Sage ledger sync.',
          href: '/services/invoicing-software/',
        },
      ]}
      workingArrangementHeading="How we deliver remotely for Leeds teams"
      workingFacts={[
        { label: 'Location', value: 'Rajkot, Gujarat, India (no Leeds office)' },
        { label: 'Overlap hours', value: 'UK morning GMT/BST for reviews & demos' },
        { label: 'Billing & terms', value: 'Fixed GBP milestones with written spec' },
        { label: 'Security', value: 'UK cloud hosting & role-scoped access logs' },
      ]}
      pricingFactors={[
        'Blend of stock-based orders versus project or recurring service contracts.',
        'Mobile checklist or offline-friendly needs for visiting engineers.',
        'Number of branded PDF quotes, certificates, and renewal letters.',
        'Accounting and calendar integrations (Xero, Sage, Microsoft 365).',
      ]}
      proofStatement="We publish only real, client-approved case studies. Request a private call to inspect our architecture, testing approach, and delivery schedule."
      faqs={[
        {
          question: 'Do you maintain a physical office in Leeds?',
          answer:
            'No. All software design and engineering happens in our Rajkot, India office, with daily weekday overlap inside UK morning hours.',
        },
        {
          question: 'Can one ERP manage both equipment sales and recurring maintenance?',
          answer:
            'Yes. Sold equipment transitions straight into a serialised asset register with automatic preventive inspection dates and contract billing.',
        },
        {
          question: 'How does pricing compare with large UK ERP consultancies?',
          answer:
            'Because you work directly with a lean engineering team in Rajkot under fixed milestones, you avoid big-agency overhead and open-ended licence mark-ups.',
        },
        {
          question: 'Can staff access the ERP from vans or remote sites?',
          answer:
            'Yes. Responsive browser screens run smoothly on phones and tablets for checking job notes, logging parts, and capturing client signatures.',
        },
        {
          question: 'How are requirements documented before coding starts?',
          answer:
            'You approve plain-English workflow maps, clickable screen wireframes, and a milestone budget before build sprints begin.',
        },
        {
          question: 'Will we get ongoing support after launch?',
          answer:
            'Yes. Every launch includes a stabilisation period followed by optional monthly support hours or ad-hoc feature work.',
        },
      ]}
      ctaHeading="Plan a right-sized ERP for your Leeds business"
      ctaCopy="Send a brief overview of your operations and we will reply with honest recommendations and a clear phase-one outline."
      ctaButton="Book a Leeds call"
      siblingCityLinks={[
        { label: 'Software development Leeds', href: '/software-development/leeds/' },
        { label: 'ERP for Manchester', href: '/erp-development/manchester/' },
        { label: 'ERP for Birmingham', href: '/erp-development/birmingham/' },
        { label: 'Engineering & energy ERP', href: '/industries/engineering-energy/' },
      ]}
    />
  );
}
