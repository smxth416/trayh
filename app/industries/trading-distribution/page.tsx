import IndustryPageTemplate from '@/components/IndustryPageTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/industries/trading-distribution/',
  title: 'ERP for Trading & Distribution Firms | Trayh',
  description:
    'Order-to-cash ERP for wholesalers and distributors. Track landed cost, credit limits, purchasing, and multi-warehouse dispatch with Trayh.',
});

export default function TradingDistributionPage() {
  return (
    <IndustryPageTemplate
      path="/industries/trading-distribution/"
      metaTitle="ERP for Trading & Distribution Firms | Trayh"
      metaDescription="Order-to-cash ERP for wholesalers and distributors. Track landed cost, credit limits, purchasing, and multi-warehouse dispatch with Trayh."
      eyebrow="Industry · Trading and distribution"
      h1="Custom ERP for trading and wholesale distribution"
      intro="Control supplier lead times, container landed costs, customer credit holds, and multi-warehouse picking from one connected operational system."
      summary="Wholesalers, importers, and distributors win on thin margins where accuracy and speed decide profit. Trayh builds custom distribution ERP systems that track purchase commitments, freight and duty allocation, customer-specific price tiers, and fast barcode dispatch—without forcing growing warehouse teams onto expensive per-seat licences."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Industries', path: '/industries/' },
        { name: 'Trading and distribution', path: '/industries/trading-distribution/' },
      ]}
      serviceName="ERP for trading and distribution"
      imageLabel="Wholesale order, credit limit, and warehouse dispatch screen"
      sectorProblems={[
        {
          title: 'Hidden landed costs',
          detail: 'Freight, customs duty, clearance, and insurance sit outside unit prices, distorting true margin by SKU.',
        },
        {
          title: 'Late credit limit warnings',
          detail: 'Dispatch ships new orders to overdue accounts before accounts flags the balance.',
        },
        {
          title: 'Slow bulk quoting',
          detail: 'Sales reps look up customer contract discounts and carton quantities in old PDFs and spreadsheets.',
        },
        {
          title: 'Dead stock across branches',
          detail: 'One depot reorders items that sit untouched on another warehouse shelf.',
        },
      ]}
      modules={[
        { name: 'Purchase & import tracking', detail: 'POs, supplier confirmations, shipping ETAs, and landed-cost allocation.' },
        { name: 'Customer pricing & credit', detail: 'Contract price books, volume rebates, and automatic overdue dispatch holds.' },
        { name: 'Warehouse & bin picking', detail: 'Fast barcode pick lists, pallet/carton conversions, and dispatch notes.' },
        { name: 'Inter-branch transfers', detail: 'Move surplus stock cleanly between depots with in-transit visibility.' },
        { name: 'Trade ordering portal', detail: 'Let regular buyers check live availability and submit repeat POs online.' },
        { name: 'Margin & ageing reports', detail: 'See real profit after freight and rebates alongside live debtor ageing.' },
      ]}
      deepSections={[
        {
          heading: 'How does custom ERP calculate landed cost accurately?',
          directAnswer:
            'When freight, duty, insurance, or clearing bills arrive against a shipment, our system distributes those costs across received lines by weight, volume, or invoice value—updating true unit cost before goods sell.',
          body: 'Sales managers then quote against honest replacement margins instead of outdated FOB or ex-works supplier prices.',
        },
        {
          heading: 'Can overdue accounts pause dispatch automatically?',
          directAnswer:
            'Yes. Credit limits and overdue-day rules check every incoming order before it enters the warehouse pick queue. Managers receive a clear approval prompt if they choose to release an exception.',
          body: 'That keeps cash flow healthy while preserving human judgement for long-standing trade relationships.',
        },
      ]}
      compliancePoints={[
        { heading: 'Multi-currency and tax rules', detail: 'Manage GBP, INR, USD, and EUR purchase orders with clean tax reporting.' },
        { heading: 'Batch & expiry FEFO picking', detail: 'First-expired-first-out prompts where shelf life matters.' },
        { heading: 'Price override logs', detail: 'Track every manual discount and credit-hold release with user and timestamp.' },
      ]}
      integrations={[
        'Tally, Xero, Sage, & QuickBooks',
        'Courier & pallet carrier APIs',
        'Barcode & pick-list printers',
        'B2B self-service ordering portal',
        'Automated email statement dispatch',
        'CSV supplier catalogue imports',
      ]}
      faqs={[
        {
          question: 'Can buyers place bulk orders in cartons or pallets instead of units?',
          answer:
            'Yes. Multi-unit conversions let sales sell by box, carton, or pallet while stock stays accurate down to the single unit.',
        },
        {
          question: 'Can we handle backorders automatically?',
          answer:
            'Yes. Short-picked lines remain open as backorders and allocate automatically when the next goods receipt clears inspection.',
        },
        {
          question: 'Does the ERP handle supplier rebates or commission?',
          answer:
            'Yes. Tiered rebates and sales rep commissions calculate cleanly from finalised, paid invoices.',
        },
        {
          question: 'How long does a trading ERP project take?',
          answer:
            'A core purchasing, stock, credit control, and dispatch platform typically reaches live pilot in 8 to 14 weeks.',
        },
        {
          question: 'Can UK importers use this remotely with your Rajkot team?',
          answer:
            'Yes. We run regular UK-morning review calls and build around UK VAT and accounting exports such as Xero and Sage.',
        },
        {
          question: 'Do we get clean CSV/PDF exports for auditors?',
          answer:
            'Yes. Stock valuation, debtor ageing, and shipment cost trails export cleanly on demand.',
        },
      ]}
      relatedLinks={[
        { label: 'Custom ERP development', href: '/services/erp-development/' },
        { label: 'Inventory management', href: '/services/inventory-management/' },
        { label: 'ERP for Manchester', href: '/erp-development/manchester/' },
      ]}
    />
  );
}
