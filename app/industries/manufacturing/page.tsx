import IndustryPageTemplate from '@/components/IndustryPageTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/industries/manufacturing/',
  title: 'ERP for Manufacturing Businesses | Trayh',
  description:
    'Custom manufacturing ERP for BOMs, job cards, subcontracting, quality checks, and raw-material stock. Built by Trayh in Rajkot.',
});

export default function ManufacturingIndustryPage() {
  return (
    <IndustryPageTemplate
      path="/industries/manufacturing/"
      metaTitle="ERP for Manufacturing Businesses | Trayh"
      metaDescription="Custom manufacturing ERP for BOMs, job cards, subcontracting, quality checks, and raw-material stock. Built by Trayh in Rajkot."
      eyebrow="Industry · Manufacturing"
      h1="Custom ERP software for manufacturing operations"
      intro="Replace paper job cards and late Excel reconciliations with one production system tracking raw materials, multi-stage machining, outside job-work, quality checks, and dispatch."
      summary="Manufacturing businesses in Rajkot, Gujarat and the UK lose margin when quoting relies on outdated raw-material costs or when floor teams work off yesterday’s stock sheet. Trayh builds custom manufacturing ERP platforms linking bills of materials, work orders, subcontracting challans, batch inspection, and GST or VAT invoicing in one clear workflow."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Industries', path: '/industries/' },
        { name: 'Manufacturing', path: '/industries/manufacturing/' },
      ]}
      serviceName="ERP for manufacturing"
      imageLabel="Manufacturing BOM and work-order tracking screen"
      sectorProblems={[
        {
          title: 'Blind job costing',
          detail: 'Scrap, rework, energy, and subcontracting fees reach finance after quotes are already locked and goods have shipped.',
        },
        {
          title: 'Unreliable raw-material counts',
          detail: 'Purchasing rushes emergency orders because off-cuts, reservations, and work-in-progress sit outside the stock register.',
        },
        {
          title: 'Lost subcontracting stock',
          detail: 'Parts sent out for heat treatment, plating, or CNC job-work are tracked in paper books instead of live pending balances.',
        },
        {
          title: 'Slow dispatch and traceability',
          detail: 'Customer complaints trigger hours of digging through folders to match finished batches back to incoming material heats.',
        },
      ]}
      modules={[
        { name: 'Multi-level BOM', detail: 'Define raw materials, sub-assemblies, scrap allowances, and revision versions.' },
        { name: 'Work orders & job cards', detail: 'Issue stage-wise floor targets, machine loads, and shift output logs.' },
        { name: 'Subcontracting & job-work', detail: 'Track outgoing challans, vendor returns, wastage, and pending balances.' },
        { name: 'Quality inspection', detail: 'Record incoming, in-process, and final checks with hold/release status.' },
        { name: 'Purchase & GRN', detail: 'Reorder raw materials automatically against live open sales and BOM demand.' },
        { name: 'Packing & dispatch', detail: 'Generate packing lists, batch certificates, e-way data, and tax invoices.' },
      ]}
      deepSections={[
        {
          heading: 'How does custom ERP handle subcontracted processes?',
          directAnswer:
            'Each external operation generates a tracked job-work challan linked to the parent work order. Returned pieces reconcile automatically against issued quantities, flagging scrap or shortage before vendor bills are approved.',
          body: 'Many engineering and precision-component plants outsource plating, grinding, heat treatment, or casting stages. Generic ERP software rarely handles partial vendor returns or mixed weight-and-piece counts cleanly, so teams revert to paper registers. Our schema treats outside processing as a first-class step with full balance visibility.',
        },
        {
          heading: 'Can floor supervisors update production without slow desktop screens?',
          directAnswer:
            'Yes. Job-card screens are designed for shared shop-floor tablets or rugged terminals with large buttons, barcode scans, and minimal typing so operators log completions during the shift rather than at day end.',
          body: 'Fast floor capture gives planners honest work-in-progress status and cuts the afternoon phone calls chasing whether a batch has cleared inspection or packing.',
        },
      ]}
      compliancePoints={[
        { heading: 'Batch and heat traceability', detail: 'Link finished serials or lots straight back to supplier test certificates and raw-material invoices.' },
        { heading: 'GST & UK VAT readiness', detail: 'HSN codes, job-work registers, e-way exports, and UK VAT reverse-charge or export documentation.' },
        { heading: 'Audit logs', detail: 'Every BOM change, stock write-off, and quality override keeps user, timestamp, and reason.' },
      ]}
      integrations={[
        'TallyPrime export & sync',
        'Xero and Sage accounting',
        'USB/Bluetooth barcode scanners',
        'Label and packing PDF printers',
        'Weighing scale serial inputs',
        'B2B dealer ordering portals',
      ]}
      faqs={[
        {
          question: 'Does this fit make-to-order and batch manufacturing?',
          answer:
            'Yes. We support both custom engineered orders linked directly to customer drawings and repeat batch runs stocked in finished-goods warehouses.',
        },
        {
          question: 'Can we handle weight-based and piece-based units together?',
          answer:
            'Yes. Raw materials bought in kilograms or metres convert cleanly into piece-based sub-assemblies and packed finished cartons.',
        },
        {
          question: 'Do we have to roll out every shop-floor module at once?',
          answer:
            'No. Most plants begin with inventory, purchasing, BOMs, and dispatch, then bring live machine logging and QA inspection online in phase two.',
        },
        {
          question: 'Can overseas UK buyers share specifications with our plant?',
          answer:
            'Yes. We can add secure customer portals for drawing approvals, order progress checks, and inspection certificate downloads.',
        },
        {
          question: 'How long does manufacturing ERP implementation take?',
          answer:
            'A core production, stock, and dispatch release typically reaches pilot within 10 to 16 weeks depending on BOM complexity and data cleanup.',
        },
        {
          question: 'Will it sync with our accountant’s software?',
          answer:
            'Yes. Approved sales invoices, purchase bills, and stock totals sync cleanly with Tally, Xero, Sage, or QuickBooks.',
        },
      ]}
      relatedLinks={[
        { label: 'Custom ERP development', href: '/services/erp-development/' },
        { label: 'Inventory management', href: '/services/inventory-management/' },
        { label: 'ERP in Rajkot', href: '/erp-development/rajkot/' },
        { label: 'ERP for Birmingham', href: '/erp-development/birmingham/' },
      ]}
    />
  );
}
