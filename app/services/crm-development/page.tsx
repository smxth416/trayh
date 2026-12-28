import ServicePageTemplate from '@/components/ServicePageTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/services/crm-development/',
  title: 'Custom CRM Development Company | Trayh',
  description:
    'Custom CRM development tailored to your quotes, follow-ups, and handover to operations. Built by Trayh in Rajkot for Indian and UK sales teams.',
});

export default function CrmDevelopmentPage() {
  return (
    <ServicePageTemplate
      path="/services/crm-development/"
      metaTitle="Custom CRM Development Company | Trayh"
      metaDescription="Custom CRM development tailored to your quotes, follow-ups, and handover to operations. Built by Trayh in Rajkot for Indian and UK sales teams."
      eyebrow="Service · Business systems"
      h1="Custom CRM development built for real sales handovers"
      intro="Track enquiries, quotes, follow-ups, and account history in one fast CRM shaped around how your team sells—without clutter or expensive per-seat tiers."
      summary="Generic CRMs often turn into neglected databases filled with unused fields and costly seat charges. Trayh designs lean custom CRM platforms that mirror your actual sales stages, connect directly to quoting and ERP order creation, and keep follow-ups visible for managers and reps alike."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services/' },
        { name: 'CRM development', path: '/services/crm-development/' },
      ]}
      serviceName="CRM development"
      imageLabel="Custom CRM pipeline and quote screen"
      problems={[
        'Leads arrive by phone, website form, email, and WhatsApp with no single follow-up owner.',
        'Sales reps build quotes in separate documents, hiding margin and discount approvals.',
        'When a deal closes, operations re-types customer details into the ERP or billing app.',
        'Managers cannot see stalled deals or upcoming renewals without asking reps for spreadsheets.',
      ]}
      features={[
        { title: 'Lead and enquiry inbox', detail: 'Capture web forms, referrals, and manual calls with assignment rules and reminders.' },
        { title: 'Custom deal pipelines', detail: 'Define stages, mandatory fields, and win/loss reasons that match your buyers.' },
        { title: 'Quoting and revision history', detail: 'Generate branded PDF quotes with tier pricing, tax calculation, and approval routing.' },
        { title: 'ERP and accounts handover', detail: 'Convert accepted quotes into sales orders and customer records with one click.' },
      ]}
      process={[
        { step: 'Sales audit', detail: 'Review how leads arrive, how quotes are priced, and where deals stall.' },
        { step: 'Pipeline design', detail: 'Create simple screens reps can update in seconds from desk or phone.' },
        { step: 'Build and connect', detail: 'Engineer the CRM with email alerts, quote PDFs, and ERP sync.' },
        { step: 'Rollout and import', detail: 'Clean and import existing contacts, train the team, and go live.' },
      ]}
      stack={[
        { layer: 'Interface', tools: 'Next.js, React, TypeScript, Tailwind CSS' },
        { layer: 'Backend', tools: 'Node.js APIs with role-based permissions' },
        { layer: 'Data', tools: 'PostgreSQL with activity timeline logs' },
      ]}
      comparisonHeaders={['Factor', 'Custom CRM (Trayh)', 'Subscription CRM']}
      comparisonRows={[
        { criterion: 'User pricing', customOption: 'No per-rep seat tax', offShelfOption: 'Monthly fee per active user' },
        { criterion: 'Quote-to-order link', customOption: 'Built directly into your ERP', offShelfOption: 'Needs paid connector plugins' },
        { criterion: 'Screen simplicity', customOption: 'Only fields your reps actually use', offShelfOption: 'Crowded generic tabs and menus' },
      ]}
      pricingFactors={[
        'Number of sales pipelines, quote templates, and approval levels.',
        'Email, calendar, WhatsApp, or telephony integrations required.',
        'Volume of legacy contact and deal records to deduplicate and import.',
        'Direct link to custom ERP, invoicing, or inventory modules.',
      ]}
      proofNote="Client CRM examples and workflow walkthroughs are shared privately on request once confidentiality terms are agreed. We never fabricate conversion gains or client reviews."
      faqs={[
        {
          question: 'When should a business build a custom CRM?',
          answer:
            'A custom CRM works best when quoting logic, ERP handover, or growing sales seat fees make standard subscriptions clunky or expensive. If you only need basic contact tracking for three reps, an off-the-shelf tool may be simpler.',
        },
        {
          question: 'Can the CRM connect to our website enquiry forms?',
          answer:
            'Yes. Enquiries from your website can create leads automatically, assign an owner, and notify the team immediately.',
        },
        {
          question: 'Will reps be able to update deals on mobile?',
          answer:
            'Yes. Screens are responsive so field sales staff can log calls, check customer history, and approve quotes from a phone or tablet.',
        },
        {
          question: 'Can you migrate contacts from Excel or another CRM?',
          answer:
            'Yes. We import CSV exports, merge duplicate records, and map past notes onto the right company profiles.',
        },
        {
          question: 'How long does a custom CRM build take?',
          answer:
            'A clean core CRM with quoting and reporting typically takes 5 to 9 weeks depending on integrations and data cleanup.',
        },
        {
          question: 'Can we control what junior reps are allowed to see?',
          answer:
            'Yes. Role-based permissions limit records by territory, owner, or department while keeping full visibility for managers.',
        },
      ]}
      relatedLinks={[
        { label: 'Custom ERP development', href: '/services/erp-development/' },
        { label: 'Invoicing software', href: '/services/invoicing-software/' },
        { label: 'Professional services', href: '/industries/professional-services/' },
      ]}
    />
  );
}
