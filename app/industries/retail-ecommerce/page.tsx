import IndustryPageTemplate from '@/components/IndustryPageTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/industries/retail-ecommerce/',
  title: 'ERP & Software for Retail & E-commerce | Trayh',
  description:
    'Sync online storefronts, retail outlets, returns, and warehouse inventory in one reliable system built by Trayh in Rajkot.',
});

export default function RetailEcommercePage() {
  return (
    <IndustryPageTemplate
      path="/industries/retail-ecommerce/"
      metaTitle="ERP & Software for Retail & E-commerce | Trayh"
      metaDescription="Sync online storefronts, retail outlets, returns, and warehouse inventory in one reliable system built by Trayh in Rajkot."
      eyebrow="Industry · Retail and e-commerce"
      h1="Software that keeps retail stores and online stock aligned"
      intro="Stop overselling popular SKUs, chasing manual refunds, or reconciling orders across Shopify, counter billing, and spreadsheets every evening."
      summary="Retail and online brands grow fast until channel counts split apart. Trayh connects web storefronts, marketplace orders, stock rooms, purchasing, and GST or VAT invoicing into one dependable ledger—paired with fast Shopify and Next.js websites built to convert mobile visitors."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Industries', path: '/industries/' },
        { name: 'Retail and e-commerce', path: '/industries/retail-ecommerce/' },
      ]}
      serviceName="Retail and e-commerce software"
      imageLabel="Multi-channel retail inventory and order dashboard"
      sectorProblems={[
        {
          title: 'Overselling fast-moving products',
          detail: 'Online checkouts keep selling items that walked out of the physical shop hours earlier.',
        },
        {
          title: 'Slow return and exchange handling',
          detail: 'Refunds, damaged stock, and store credits scatter across email threads and spreadsheets.',
        },
        {
          title: 'Complex variant management',
          detail: 'Size, colour, bundle, and pack combinations create messy duplicate SKU lists.',
        },
        {
          title: 'Delayed margin reporting',
          detail: 'Shipping fees, gateway charges, and promotional discounts hide true product profit until month end.',
        },
      ]}
      modules={[
        { name: 'Central inventory hub', detail: 'Live available-to-sell counts pushed across web stores and branch stock rooms.' },
        { name: 'Order consolidation', detail: 'Pick, pack, and print labels from one clean queue regardless of sales channel.' },
        { name: 'Returns & credit notes', detail: 'Track reason codes, restockable versus damaged goods, and automated refunds.' },
        { name: 'Bundles & kits', detail: 'Deduct individual component items automatically when gift packs or sets sell.' },
        { name: 'Purchase planning', detail: 'Low-stock alerts tuned to supplier lead time and seasonal demand.' },
        { name: 'Tax & payout reconciliation', detail: 'Match Stripe, Razorpay, and COD settlements directly against order invoices.' },
      ]}
      deepSections={[
        {
          heading: 'Can we keep Shopify and still use a custom backend?',
          directAnswer:
            'Yes. Most retail brands keep Shopify for checkout and marketing while using a custom Trayh inventory and ERP layer behind the scenes to coordinate suppliers, warehouses, bundles, and accounting.',
          body: 'You get the reliability of a proven retail checkout without paying for bloated plugin stacks that still leave warehouse staff updating spreadsheets by hand.',
        },
        {
          heading: 'How do returns stay accurate inside inventory and accounts?',
          directAnswer:
            'Every return generates an RMA record tied to the original order line. Warehouse staff decide whether the item returns to sellable stock or quarantine, while accounts issues the matching credit note automatically.',
          body: 'That closes the gap between customer service promises, physical shelf counts, and monthly VAT or GST returns.',
        },
      ]}
      compliancePoints={[
        { heading: 'Tax-inclusive and exclusive pricing', detail: 'Clean UK VAT and Indian GST invoices matched to each customer region.' },
        { heading: 'Customer data minimisation', detail: 'Store only the order and contact records needed for fulfilment, aligned with UK GDPR and DPDP Act.' },
        { heading: 'Settlement audit trails', detail: 'Track fees, chargebacks, and refunds separately from gross sales revenue.' },
      ]}
      integrations={[
        'Shopify Storefront & Webhooks',
        'Stripe & Razorpay payments',
        'Courier & shipping label APIs',
        'Xero, Sage, & Tally sync',
        'Barcode & thermal label printers',
        'B2B wholesale ordering portals',
      ]}
      faqs={[
        {
          question: 'Can one system handle both direct retail and wholesale stock?',
          answer:
            'Yes. Shared warehouse inventory can reserve stock separately for web orders and large B2B purchase orders with automatic safety buffers.',
        },
        {
          question: 'Do you build the online store as well as the backend?',
          answer:
            'Yes. Our team delivers both fast Next.js or Shopify storefronts and the operational ERP tools behind them.',
        },
        {
          question: 'How fast do stock updates reach the website?',
          answer:
            'Webhook and queue updates usually reflect across connected channels within seconds of a confirmed order or goods receipt.',
        },
        {
          question: 'Can we manage multiple store locations?',
          answer:
            'Yes. Each shop or warehouse keeps independent stock counts, transfer vouchers, and dispatch permissions.',
        },
        {
          question: 'How long does a retail backend build take?',
          answer:
            'A core stock, order, and Shopify sync build typically takes 6 to 12 weeks depending on SKU rules and courier integrations.',
        },
        {
          question: 'What if a marketplace or courier API changes?',
          answer:
            'Because we keep integration code modular with clear error alerts, updates are straightforward and never halt unrelated operations.',
        },
      ]}
      relatedLinks={[
        { label: 'E-commerce development', href: '/services/ecommerce-development/' },
        { label: 'Inventory management', href: '/services/inventory-management/' },
        { label: 'Web development', href: '/services/web-development/' },
      ]}
    />
  );
}
