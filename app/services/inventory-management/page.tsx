import ServicePageTemplate from '@/components/ServicePageTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/services/inventory-management/',
  title: 'Custom Inventory Management Software | Trayh',
  description:
    'Multi-warehouse inventory software with batch, serial, barcode, and reorder control. Built by Trayh in Rajkot for Indian and UK operations.',
});

export default function InventoryManagementPage() {
  return (
    <ServicePageTemplate
      path="/services/inventory-management/"
      metaTitle="Custom Inventory Management Software | Trayh"
      metaDescription="Multi-warehouse inventory software with batch, serial, barcode, and reorder control. Built by Trayh in Rajkot for Indian and UK operations."
      eyebrow="Service · Business systems"
      h1="Inventory management built for real warehouse racks"
      intro="Know what is on the shelf, reserved for orders, in transit, or waiting on quality checks—across one storeroom or multiple warehouses."
      summary="Stock errors cost real money through missed dispatches, emergency buying, and dead inventory. Trayh builds custom inventory management software around your units of measure, batch or serial tracking, bin locations, and reorder rules—linked directly to purchasing, sales, and e-commerce."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services/' },
        { name: 'Inventory management', path: '/services/inventory-management/' },
      ]}
      serviceName="Inventory management"
      imageLabel="Warehouse stock levels and batch tracking screen"
      problems={[
        'Sales promises items that are already reserved for another customer order.',
        'Raw material consumption and finished-goods output lag days behind physical reality.',
        'Multiple sites reorder the same SKU independently instead of transferring surplus stock.',
        'Annual stocktakes expose large unexplained gaps between racks and accounting.',
      ]}
      features={[
        { title: 'Real-time multi-warehouse stock', detail: 'Track on-hand, reserved, incoming, and quarantined stock across every site.' },
        { title: 'Batch, lot, and serial tracking', detail: 'Trace expiry dates, supplier lots, and warranty serial numbers end to end.' },
        { title: 'Barcode and tablet workflows', detail: 'Fast goods receipt, put-away, picking, packing, and cycle count screens.' },
        { title: 'Reorder alerts and valuation', detail: 'Automated minimum-level prompts and FIFO or weighted-average stock value.' },
      ]}
      process={[
        { step: 'Warehouse walkthrough', detail: 'Map item codes, unit conversions, racks, and receiving/dispatch steps.' },
        { step: 'Data cleanup', detail: 'Standardise SKU naming, opening balances, and minimum reorder levels.' },
        { step: 'Build and scanner test', detail: 'Deliver fast stock ledgers tested with real barcode or mobile input.' },
        { step: 'Stocktake and go-live', detail: 'Verify opening counts physically and hand over daily cycle-count routines.' },
      ]}
      stack={[
        { layer: 'Frontend', tools: 'Next.js, React, TypeScript, tablet-ready UI' },
        { layer: 'Backend', tools: 'Node.js transactional stock ledger APIs' },
        { layer: 'Database', tools: 'PostgreSQL double-entry stock movement logs' },
      ]}
      comparisonHeaders={['Factor', 'Custom inventory (Trayh)', 'Basic stock app']}
      comparisonRows={[
        { criterion: 'Unit conversions', customOption: 'Handles box, pack, kg, metre, or piece', offShelfOption: 'Single unit per SKU' },
        { criterion: 'Audit trail', customOption: 'Every movement logged with reason/user', offShelfOption: 'Direct editable quantities' },
        { criterion: 'Storefront sync', customOption: 'Direct API link to orders and ERP', offShelfOption: 'Delayed CSV syncs' },
      ]}
      pricingFactors={[
        'Number of warehouses, racks, and stock transfer workflows.',
        'Batch, expiry, or serial traceability requirements.',
        'Barcode label printing and mobile scanner integration.',
        'E-commerce, courier, or ERP connections needed.',
      ]}
      proofNote="We keep stock accuracy honest by building strict movement ledgers—never overwriting counts silently—and sharing walkthroughs directly on scoping calls."
      faqs={[
        {
          question: 'Can it handle both raw materials and finished products?',
          answer:
            'Yes. Separate item groups, bills of materials, and production issue vouchers track both manufacturing inputs and sellable stock.',
        },
        {
          question: 'Does it work with standard USB or Bluetooth barcode scanners?',
          answer:
            'Yes. Most handheld scanners work immediately as keyboard input on our browser-based receiving and dispatch screens.',
        },
        {
          question: 'Can stock sync with Shopify or our custom website?',
          answer:
            'Yes. Available-to-sell quantities sync automatically so online channels stop overselling out-of-stock SKUs.',
        },
        {
          question: 'How are stock adjustments controlled?',
          answer:
            'Manual edits are replaced by reason-coded adjustments (damage, shrinkage, cycle count) with manager approval and full history logs.',
        },
        {
          question: 'How long does custom inventory software take?',
          answer:
            'A core stock, GRN, and dispatch system usually takes 6 to 10 weeks depending on warehouse complexity and data readiness.',
        },
        {
          question: 'Can we run cycle counts without stopping dispatch?',
          answer:
            'Yes. Bin-level cycle counting lets teams verify small sections daily while normal order picking continues.',
        },
      ]}
      relatedLinks={[
        { label: 'Custom ERP development', href: '/services/erp-development/' },
        { label: 'Manufacturing', href: '/industries/manufacturing/' },
        { label: 'Trading and distribution', href: '/industries/trading-distribution/' },
      ]}
    />
  );
}
