import ServicePageTemplate from '@/components/ServicePageTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/services/erp-development/',
  title: 'Custom ERP Development Company | Trayh',
  description:
    'Custom ERP development for Indian and UK SMEs. Connect sales, stock, purchasing, HR, and accounts in one system built by Trayh in Rajkot.',
});

export default function ErpDevelopmentPage() {
  return (
    <ServicePageTemplate
      path="/services/erp-development/"
      metaTitle="Custom ERP Development Company | Trayh"
      metaDescription="Custom ERP development for Indian and UK SMEs. Connect sales, stock, purchasing, HR, and accounts in one system built by Trayh in Rajkot."
      eyebrow="Priority service · Business systems"
      h1="Custom ERP development shaped around your operations"
      intro="Trayh is a custom ERP development company in Rajkot, India serving Indian and UK businesses. We replace scattered spreadsheets and rigid subscriptions with one fast system covering sales, purchasing, stock, production, HR, and accounts."
      summary="A custom ERP brings quotes, orders, inventory, staff records, and invoicing into a single reliable workspace built around your rules. Instead of paying rising per-user licence fees or forcing your team into awkward workarounds, you own a maintainable web platform tailored to how your business runs. Most clients launch a focused first phase in 8 to 14 weeks, connect accounting tools such as Tally, Xero, or Sage, and expand module by module."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services/' },
        { name: 'ERP development', path: '/services/erp-development/' },
      ]}
      serviceName="Custom ERP development"
      imageLabel="Custom ERP operations workspace and module overview"
      showToc
      problems={[
        'Sales teams wait on warehouse or production spreadsheets before confirming delivery dates or custom prices.',
        'Stock counts drift between online storefronts, physical racks, and monthly accounting reports.',
        'Purchase orders, goods received notes, and supplier bills are matched by hand at month end.',
        'Management spends days assembling margin, debtor ageing, and order-status reports across five separate tools.',
        'Per-seat software licences rise sharply every time you add warehouse, sales, or seasonal staff.',
        'Off-the-shelf ERP screens slow data entry down because they force extra steps your business never uses.',
      ]}
      features={[
        {
          title: 'Sales, quoting, and order management',
          detail:
            'Customer price lists, discount approvals, credit limits, proforma invoices, partial shipments, and dispatch notes tied directly to live inventory.',
        },
        {
          title: 'Purchasing and supplier workflows',
          detail:
            'Reorder alerts, purchase requisitions, vendor comparisons, goods received notes (GRN), quality holds, and three-way bill matching.',
        },
        {
          title: 'Inventory and warehouse control',
          detail:
            'Multi-warehouse bin locations, batch and serial traceability, stock transfers, cycle counts, and landed-cost valuation.',
        },
        {
          title: 'Production and job costing',
          detail:
            'Bills of materials, multi-stage work orders, subcontracting logs, scrap tracking, and actual-versus-planned margin comparison.',
        },
        {
          title: 'Accounts, GST, and VAT integration',
          detail:
            'Sales and purchase ledgers, GST e-invoicing readiness for India, UK VAT handling, and direct sync with Tally, Xero, Sage, or QuickBooks.',
        },
        {
          title: 'HR, attendance, and role access',
          detail:
            'Department permissions, audit trails, approval hierarchies, shift scheduling, leave tracking, and payroll export files.',
        },
      ]}
      process={[
        {
          step: 'Discovery and process mapping',
          detail:
            'We interview operations, sales, stores, and finance leads to document real order flows, exception cases, and data cleanup needs.',
        },
        {
          step: 'Wireframes and data model',
          detail:
            'You review clickable screen plans, user roles, tax logic, and integration endpoints before production coding begins.',
        },
        {
          step: 'Iterative engineering sprints',
          detail:
            'We build the core modules in two-week milestones with recorded demos and live staging access for your stakeholders.',
        },
        {
          step: 'Data migration and parallel run',
          detail:
            'Item masters, opening balances, and customer records are imported and verified alongside your old process before cutover.',
        },
        {
          step: 'Training, launch, and support',
          detail:
            'Teams receive plain-English guides and live handover sessions, followed by agreed bug-fix SLAs and phase-two planning.',
        },
      ]}
      stack={[
        { layer: 'Frontend', tools: 'Next.js, React, TypeScript, Tailwind CSS' },
        { layer: 'Backend & API', tools: 'Node.js, TypeScript REST / server APIs' },
        { layer: 'Database', tools: 'PostgreSQL with strict relational audit trails' },
        { layer: 'Hosting & Security', tools: 'Cloud VPC, TLS encryption, automated backups' },
        { layer: 'Integrations', tools: 'Xero, Sage, Tally, Shopify, payment & shipping APIs' },
        { layer: 'Access control', tools: 'Role-based permissions and activity logs' },
      ]}
      comparisonHeaders={['Evaluation criteria', 'Custom ERP (Trayh)', 'Off-the-shelf ERP']}
      comparisonRows={[
        {
          criterion: 'Fit to daily workflow',
          customOption: 'Screens mirror your real approvals, pricing tiers, and dispatch steps.',
          offShelfOption: 'Teams alter operations or run spreadsheets alongside rigid modules.',
        },
        {
          criterion: 'Licence pricing over time',
          customOption: 'One-time build investment plus predictable hosting and support.',
          offShelfOption: 'Recurring per-user fees and paid module add-ons each year.',
        },
        {
          criterion: 'Ownership of code and data',
          customOption: 'Full ownership of business logic, database schema, and exports.',
          offShelfOption: 'Vendor controls roadmap, API limits, and deprecation timing.',
        },
        {
          criterion: 'External integrations',
          customOption: 'Built directly for your store, courier, machine, or accounting tools.',
          offShelfOption: 'Often requires third-party middleware or custom paid connectors.',
        },
        {
          criterion: 'Time to first release',
          customOption: 'Focused MVP typically goes live in 8 to 14 weeks.',
          offShelfOption: 'Fast signup, but configuration and training still take months.',
        },
      ]}
      sections={[
        {
          id: 'when-custom-makes-sense',
          heading: 'When does a custom ERP make more sense than a subscription tool?',
          directAnswer:
            'Custom ERP makes sense once your team pays for multiple software tools yet still copies data into spreadsheets to quote, dispatch, or invoice. It also pays back when off-the-shelf systems block key rules such as batch pricing, subcontracted manufacturing, or multi-entity reporting.',
          paragraphs: [
            'If a standard accounting package and a simple stock app handle every order smoothly, you probably do not need a custom ERP yet. We say that openly during discovery because the right first move is sometimes a smaller integration or workflow fix.',
            'Where bespoke systems deliver real operational clarity is in companies with distinctive pricing formulas, complex bills of materials, multi-site transfers, or high seasonal user counts. Building the exact screens your staff need removes training friction and reduces costly keying mistakes.',
          ],
          bullets: [
            'You maintain three or more spreadsheets just to reconcile orders against stock.',
            'Sales and accounts disagree on customer credit limits or landed margins.',
            'Adding shop-floor, warehouse, or regional staff pushes subscription bills up steeply.',
            'You need one clean audit trail across India GST or UK VAT reporting.',
          ],
        },
        {
          id: 'how-data-migration-works',
          heading: 'How do you move cleanly off spreadsheets or legacy software?',
          directAnswer:
            'We migrate data in staged dry runs rather than a single risky weekend switch. Master lists such as SKUs, suppliers, customers, and opening stock are cleaned, deduplicated, validated in staging, and checked by your finance team before live go-live.',
          paragraphs: [
            'Poor data causes most failed ERP rollouts, not code defects. During discovery we inspect your existing CSV exports, Tally ledgers, or older SQL tables to spot duplicate product codes, missing tax IDs, and inconsistent units of measure.',
            'Before turning off your old process, we run a short parallel period on real orders. This gives storekeepers and accounts staff confidence that totals, invoices, and stock balances match penny for penny and unit for unit.',
          ],
        },
        {
          id: 'uk-and-india-compliance',
          heading: 'Can one ERP handle both UK and Indian business requirements?',
          directAnswer:
            'Yes. We architect tax engines, currencies, and audit logs cleanly so the same codebase supports UK VAT, Making Tax Digital workflows, and Indian GST e-invoicing or HSN rules without brittle hardcoded formulas.',
          paragraphs: [
            'For UK clients, we keep personal data processing minimal, support role-based access controls aligned with UK GDPR, and integrate cleanly with Xero, Sage, or QuickBooks so statutory accountants stay inside familiar software.',
            'For Indian businesses across Rajkot and Gujarat, we design around GSTIN validation, e-way bill exports, HSN summaries, and Tally reconciliation so plant operations and finance match cleanly.',
          ],
        },
        {
          id: 'security-and-handover',
          heading: 'Who owns the source code, database, and backups?',
          directAnswer:
            'You own the completed application code and business database under our written agreement. Hosting can live in your own cloud account with encrypted daily backups, documented deployment steps, and full role-based audit logging.',
          paragraphs: [
            'We avoid vendor lock-in. Your repository stays cleanly structured in TypeScript with standard PostgreSQL schemas, migration scripts, and environment documentation so an internal developer can maintain it later if you choose.',
            'Security fundamentals are built in from day one: hashed passwords, scoped API routes, server-side input validation, encrypted transport, and immutable history logs for stock adjustments, price overrides, and invoice edits.',
          ],
        },
      ]}
      pricingFactors={[
        'Number of operational modules included in phase one (for example sales, stock, and billing versus full production and HR).',
        'Complexity of pricing tiers, discount approvals, landed-cost math, and multi-currency or multi-entity rules.',
        'Count and quality of external integrations such as Tally, Xero, Sage, Shopify, barcode scanners, or courier APIs.',
        'Volume and cleanliness of historical data requiring deduplication, mapping, and parallel verification.',
        'Reporting requirements, scheduled exports, and custom PDF documents (quotes, packing lists, certificates, invoices).',
        'Post-launch SLA expectations, user training sessions, and ongoing feature roadmap cadence.',
      ]}
      proofNote="We publish named ERP case studies, screenshots, and measured outcomes only when approved by real clients in writing. We do not show invented savings percentages or anonymous reviews. Contact us for a private walkthrough of how we structure custom ERP systems."
      faqs={[
        {
          question: 'How much does custom ERP development cost?',
          answer:
            'We quote fixed milestones after a short scoping call rather than publishing a misleading flat fee. A focused first phase covering core orders, stock, and invoicing costs far less than a full multi-plant enterprise suite. Scoping gives you a clear phase-by-phase budget before you commit.',
        },
        {
          question: 'How long does it take to launch phase one?',
          answer:
            'Most focused custom ERP builds reach live pilot in 8 to 14 weeks, depending on data readiness, approval complexity, and third-party integrations. We deliver testable builds every two weeks so you see progress early.',
        },
        {
          question: 'Can we start with one module and expand later?',
          answer:
            'Yes. Many clients start by fixing their biggest bottleneck—often inventory, quoting, or dispatch—and add purchasing, production, CRM, or HRMS in later phases on the same database.',
        },
        {
          question: 'Does a custom ERP replace Tally, Xero, or Sage?',
          answer:
            'Usually no, unless you ask for a full general ledger. Most businesses keep statutory accounting inside Tally, Xero, or Sage and let the custom ERP handle operational orders, stock, purchasing, and invoices with automated sync.',
        },
        {
          question: 'Can you work smoothly with teams in the UK?',
          answer:
            'Yes. Our engineering office is in Rajkot, India, with structured daily overlap inside UK GMT and BST morning hours for sprint demos, bug triage, and planning calls.',
        },
        {
          question: 'Do you support mobile and tablet use on the warehouse floor?',
          answer:
            'Yes. Web-based ERP screens adapt cleanly to tablets and phones for barcode scanning, goods receipt checks, dispatch confirmation, and manager approvals.',
        },
        {
          question: 'How do you handle software bugs after launch?',
          answer:
            'Every launch includes a stabilisation window to resolve defects quickly as staff use real data. Afterwards, you can choose a lightweight monthly support plan or ad-hoc enhancement hours.',
        },
        {
          question: 'What happens to our data if we stop working together?',
          answer:
            'Because you own your database and repository in your own cloud account, you retain complete access to your software, backups, and records at all times.',
        },
        {
          question: 'Can you automate approval rules by value or department?',
          answer:
            'Yes. Purchase orders, discounts, credit holds, and stock adjustments can route automatically to named approvers with timestamped audit logs.',
        },
        {
          question: 'How do we get started?',
          answer:
            'Send a short note describing your team size, current tools, and biggest operational frustration. We will arrange a 30-minute discovery call and propose a clear first milestone.',
        },
      ]}
      relatedLinks={[
        { label: 'ERP for manufacturing', href: '/industries/manufacturing/' },
        { label: 'ERP in Rajkot', href: '/erp-development/rajkot/' },
        { label: 'ERP for London businesses', href: '/erp-development/london/' },
        { label: 'Inventory management', href: '/services/inventory-management/' },
        { label: 'Invoicing software', href: '/services/invoicing-software/' },
      ]}
    />
  );
}
