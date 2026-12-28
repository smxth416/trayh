import ServicePageTemplate from '@/components/ServicePageTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/services/custom-software/',
  title: 'Custom Software Development Company | Trayh',
  description:
    'Bespoke internal portals, automation tools, and API integrations built with TypeScript and PostgreSQL by Trayh in Rajkot for Indian and UK firms.',
});

export default function CustomSoftwarePage() {
  return (
    <ServicePageTemplate
      path="/services/custom-software/"
      metaTitle="Custom Software Development Company | Trayh"
      metaDescription="Bespoke internal portals, automation tools, and API integrations built with TypeScript and PostgreSQL by Trayh in Rajkot for Indian and UK firms."
      eyebrow="Service · Software"
      h1="Custom software development for workflows that do not fit templates"
      intro="When off-the-shelf SaaS falls short, we design and build focused web applications, customer portals, and integrations tailored to your exact rules."
      summary="Not every operational gap needs a full ERP. Sometimes you need one reliable portal for dealer orders, supplier compliance uploads, field-service job sheets, or automated data sync between legacy tools. Trayh engineers clean, maintainable TypeScript applications owned entirely by your business."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services/' },
        { name: 'Custom software', path: '/services/custom-software/' },
      ]}
      serviceName="Custom software development"
      imageLabel="Custom web portal and workflow tool preview"
      problems={[
        'Critical processes run on fragile macro-heavy spreadsheets shared by email.',
        'Two expensive SaaS platforms refuse to share data without manual CSV exports.',
        'Customers or dealers call constantly for order status, certificates, or copies of invoices.',
        'Existing legacy desktop software blocks remote teams and tablet access.',
      ]}
      features={[
        { title: 'Customer and dealer portals', detail: 'Secure self-service logins for orders, documents, approvals, and status tracking.' },
        { title: 'Workflow automation tools', detail: 'Multi-step sign-offs, reminders, calculations, and exception queues.' },
        { title: 'API and legacy integrations', detail: 'Reliable connectors linking accounting, commerce, logistics, and internal databases.' },
        { title: 'Legacy system rebuilds', detail: 'Carefully replace ageing desktop or spreadsheet tools without losing historical records.' },
      ]}
      process={[
        { step: 'Technical scoping', detail: 'Clarify users, edge cases, existing data, and integration constraints.' },
        { step: 'Prototype and spec', detail: 'Approve clickable workflows, database design, and milestone estimates.' },
        { step: 'Incremental build', detail: 'Deliver working software every two weeks with automated checks and review.' },
        { step: 'Handover and care', detail: 'Deploy cleanly into your cloud account with full documentation and support options.' },
      ]}
      stack={[
        { layer: 'Web App', tools: 'Next.js, React, TypeScript, Tailwind CSS' },
        { layer: 'APIs & Jobs', tools: 'Node.js, REST APIs, background queues' },
        { layer: 'Storage', tools: 'PostgreSQL, object storage, automated backups' },
      ]}
      comparisonHeaders={['Factor', 'Custom software (Trayh)', 'Patchwork spreadsheets + SaaS']}
      comparisonRows={[
        { criterion: 'Reliability', customOption: 'Validated database rules & logs', offShelfOption: 'Broken formulas and version conflicts' },
        { criterion: 'Security', customOption: 'Scoped logins and audit trails', offShelfOption: 'Files emailed and copied freely' },
        { criterion: 'Scalability', customOption: 'Built to grow with volume', offShelfOption: 'Slows down under larger records' },
      ]}
      pricingFactors={[
        'Number of distinct user roles and workflow screens.',
        'External API reliability and data-mapping complexity.',
        'Security, compliance, and audit-logging requirements.',
        'Migration volume from legacy databases or spreadsheets.',
      ]}
      proofNote="We explain how we structure code, tests, and cloud ownership openly during scoping rather than relying on unverified awards or invented stats."
      faqs={[
        {
          question: 'Can you replace an old Access or Excel-based internal tool?',
          answer:
            'Yes. We preserve the business logic your team relies on while moving records into a backed-up, multi-user web database.',
        },
        {
          question: 'Will we own the source code?',
          answer:
            'Yes. Upon milestone payment, all custom source code and database schemas belong to your company under our written agreement.',
        },
        {
          question: 'Do you work with UK companies directly from India?',
          answer:
            'Yes. All engineering is performed by our team in Rajkot, Gujarat with planned daily overlap for UK meetings and support.',
        },
        {
          question: 'Can you take over and improve an existing codebase?',
          answer:
            'We start with a short technical audit to verify code health, dependencies, and security before recommending fixes or a rebuild.',
        },
        {
          question: 'How do you handle testing before release?',
          answer:
            'Core business logic is verified with automated tests alongside structured staging walkthroughs with your real operational scenarios.',
        },
        {
          question: 'What if our requirements change mid-project?',
          answer:
            'Small tweaks fit inside sprint reviews; larger additions are estimated transparently as a separate change request or phase two.',
        },
      ]}
      relatedLinks={[
        { label: 'Custom ERP development', href: '/services/erp-development/' },
        { label: 'Software development Rajkot', href: '/software-development/rajkot/' },
        { label: 'Software development London', href: '/software-development/london/' },
      ]}
    />
  );
}
