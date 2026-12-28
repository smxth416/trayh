import ServicePageTemplate from '@/components/ServicePageTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/services/invoicing-software/',
  title: 'Custom Invoicing Software Development | Trayh',
  description:
    'GST and UK VAT ready invoicing software with recurring schedules, credit notes, and payment tracking. Built by Trayh in Rajkot.',
});

export default function InvoicingSoftwarePage() {
  return (
    <ServicePageTemplate
      path="/services/invoicing-software/"
      metaTitle="Custom Invoicing Software Development | Trayh"
      metaDescription="GST and UK VAT ready invoicing software with recurring schedules, credit notes, and payment tracking. Built by Trayh in Rajkot."
      eyebrow="Service · Business systems"
      h1="Custom invoicing software linked to real orders"
      intro="Automate quotes, proforma bills, recurring invoices, credit notes, and payment reminders—built for Indian GST and UK VAT workflows without manual re-keying."
      summary="Typing invoice lines twice creates tax errors, delayed billing, and awkward debtor follow-ups. Trayh builds invoicing modules connected directly to your CRM, delivery notes, or project milestones, exporting clean summaries to Tally, Xero, Sage, or QuickBooks for statutory filing."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services/' },
        { name: 'Invoicing software', path: '/services/invoicing-software/' },
      ]}
      serviceName="Invoicing software"
      imageLabel="Invoice generation and payment tracking screen"
      problems={[
        'Accounts staff re-type order lines from dispatch notes or project sheets into billing software.',
        'Recurring maintenance or retainer invoices go out late when tracked on calendars.',
        'Partial payments, credit notes, and TDS or VAT adjustments require spreadsheet reconciliation.',
        'Sales teams chase customers blindly because they cannot see live unpaid balances.',
      ]}
      features={[
        { title: 'One-click order invoicing', detail: 'Turn signed quotes, dispatch notes, or milestones into numbered tax invoices.' },
        { title: 'GST and UK VAT logic', detail: 'Support HSN codes, tax breakdowns, reverse charges, and multi-currency billing.' },
        { title: 'Recurring schedules', detail: 'Generate monthly, quarterly, or annual retainer and AMC bills automatically.' },
        { title: 'Payment tracking and reminders', detail: 'Record part payments, view debtor ageing, and send polite overdue reminders.' },
      ]}
      process={[
        { step: 'Tax and document review', detail: 'Verify numbering series, tax rules, PDF layout, and credit-note steps.' },
        { step: 'Integration mapping', detail: 'Plan data sync with Tally, Xero, Sage, QuickBooks, or payment links.' },
        { step: 'Build and test', detail: 'Engineer invoice math with strict rounding checks and audit trails.' },
        { step: 'Parallel check and launch', detail: 'Compare generated invoices against sample accounting entries before cutover.' },
      ]}
      stack={[
        { layer: 'Frontend', tools: 'Next.js, React, TypeScript, Tailwind CSS' },
        { layer: 'PDF Engine', tools: 'Server-rendered vector PDF invoice templates' },
        { layer: 'Database', tools: 'PostgreSQL with immutable ledger numbering' },
      ]}
      comparisonHeaders={['Factor', 'Custom invoicing (Trayh)', 'Standalone billing app']}
      comparisonRows={[
        { criterion: 'Order connection', customOption: 'Generated directly from orders/dispatch', offShelfOption: 'Re-keyed or synced via plugins' },
        { criterion: 'Approval rules', customOption: 'Custom credit limits and sign-offs', offShelfOption: 'Fixed basic rules' },
        { criterion: 'Document branding', customOption: 'Exact PDF layouts per entity', offShelfOption: 'Limited template choices' },
      ]}
      pricingFactors={[
        'Number of legal entities, invoice series, and tax jurisdictions.',
        'Recurring billing, proforma, credit note, and debit note rules.',
        'Accounting export or live API sync (Tally, Xero, Sage, QuickBooks).',
        'Online payment links and automated email reminder rules.',
      ]}
      proofNote="We verify invoice tax rounding and numbering directly with your accountant during staging rather than publishing synthetic financial claims."
      faqs={[
        {
          question: 'Can this replace our statutory accounting tool?',
          answer:
            'Most clients keep statutory books in Tally, Xero, or Sage and use our invoicing software to generate operational bills automatically and export clean ledger entries.',
        },
        {
          question: 'Does it support both GST and UK VAT?',
          answer:
            'Yes. Separate tax rules, currency formats, and invoice layouts can run cleanly for Indian and UK entities.',
        },
        {
          question: 'Are edits to issued invoices tracked?',
          answer:
            'Yes. Once finalised, invoice numbers stay immutable and adjustments flow through tracked credit or debit notes with user timestamps.',
        },
        {
          question: 'Can customers pay via an online link?',
          answer:
            'Yes. We can embed payment links from providers such as Stripe or Razorpay and mark invoices paid automatically on confirmation.',
        },
        {
          question: 'How long does custom invoicing software take?',
          answer:
            'A focused billing and debtor-tracking build typically takes 4 to 8 weeks depending on accounting integrations.',
        },
        {
          question: 'Can it handle partial shipments and split invoices?',
          answer:
            'Yes. Line-item dispatch tracking ensures you only bill delivered quantities while keeping remaining balances open.',
        },
      ]}
      relatedLinks={[
        { label: 'Custom ERP development', href: '/services/erp-development/' },
        { label: 'Inventory management', href: '/services/inventory-management/' },
        { label: 'Trading and distribution', href: '/industries/trading-distribution/' },
      ]}
    />
  );
}
