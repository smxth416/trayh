import ServicePageTemplate from '@/components/ServicePageTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/services/ecommerce-development/',
  title: 'E-commerce Development & ERP Sync | Trayh',
  description:
    'B2B and retail e-commerce stores linked to live warehouse stock and accounts. Built with Shopify and Next.js by Trayh in Rajkot.',
});

export default function EcommerceDevelopmentPage() {
  return (
    <ServicePageTemplate
      path="/services/ecommerce-development/"
      metaTitle="E-commerce Development & ERP Sync | Trayh"
      metaDescription="B2B and retail e-commerce stores linked to live warehouse stock and accounts. Built with Shopify and Next.js by Trayh in Rajkot."
      eyebrow="Service · Web and commerce"
      h1="E-commerce built to stay in sync with stock and accounts"
      intro="Launch fast retail storefronts and B2B trade portals that update inventory, customer-specific pricing, and invoices automatically."
      summary="Online stores break down quickly when inventory, trade discounts, and accounting stay disconnected. Trayh builds Shopify and custom Next.js e-commerce platforms connected straight to your ERP or inventory ledger so buyers see accurate availability, receive clean VAT or GST invoices, and reorder effortlessly."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services/' },
        { name: 'E-commerce development', path: '/services/ecommerce-development/' },
      ]}
      serviceName="E-commerce development"
      imageLabel="B2B trade portal and retail storefront layout"
      problems={[
        'Out-of-stock items sell online because warehouse counts update only once a day.',
        'Trade buyers email orders manually because the storefront lacks customer tier pricing.',
        'Refunds, partial shipments, and tax invoices require manual double entry.',
        'Mobile shoppers abandon checkout due to slow scripts and cluttered product pages.',
      ]}
      features={[
        { title: 'Retail and Shopify stores', detail: 'Clean product discovery, variant filtering, fast checkout, and courier tracking.' },
        { title: 'B2B ordering portals', detail: 'Account logins, contract price lists, credit limits, PO numbers, and quick reorders.' },
        { title: 'Real-time ERP and stock sync', detail: 'Push orders straight into warehouse picking and update live web quantities.' },
        { title: 'Tax and payment flows', detail: 'Support GBP/INR payments, UK VAT, Indian GST, and automated invoice PDFs.' },
      ]}
      process={[
        { step: 'Catalogue and pricing audit', detail: 'Review SKU variants, price tiers, shipping zones, and tax treatment.' },
        { step: 'Store UX design', detail: 'Create uncluttered mobile product, cart, and account screens.' },
        { step: 'Build and ERP integration', detail: 'Connect payments, couriers, webhooks, and stock/order sync.' },
        { step: 'Test orders and launch', detail: 'Verify end-to-end checkout, refund, tax, and dispatch records before go-live.' },
      ]}
      stack={[
        { layer: 'Storefronts', tools: 'Shopify, Next.js, TypeScript, Tailwind CSS' },
        { layer: 'Payments', tools: 'Stripe, Razorpay, bank transfer PO flows' },
        { layer: 'Integrations', tools: 'Webhooks, custom ERP APIs, Xero / Tally sync' },
      ]}
      comparisonHeaders={['Factor', 'Synced commerce (Trayh)', 'Disconnected store']}
      comparisonRows={[
        { criterion: 'Stock accuracy', customOption: 'Live warehouse availability', offShelfOption: 'Manual CSV uploads' },
        { criterion: 'B2B pricing', customOption: 'Per-customer contract tiers', offShelfOption: 'Flat public pricing only' },
        { criterion: 'Order processing', customOption: 'Flows straight into dispatch', offShelfOption: 'Re-keyed from emails' },
      ]}
      pricingFactors={[
        'Shopify build versus bespoke B2B portal or headless Next.js storefront.',
        'SKU count, custom variant logic, and product configurators.',
        'Complexity of live ERP, warehouse, payment, and courier integrations.',
        'Multi-currency, GST, or UK VAT invoicing rules.',
      ]}
      proofNote="Client store metrics and revenue numbers are never fabricated. We walk through real architecture patterns on scoping calls."
      faqs={[
        {
          question: 'Can trade buyers order on account instead of paying by card?',
          answer:
            'Yes. Approved B2B accounts can place orders against credit limits with purchase-order references and scheduled invoice terms.',
        },
        {
          question: 'Can Shopify connect to our existing custom ERP or Tally?',
          answer:
            'Yes. Webhook-driven middleware syncs new orders, customer records, and stock updates automatically with error retry queues.',
        },
        {
          question: 'Do you handle both UK and Indian payment gateways?',
          answer:
            'Yes. We regularly integrate Stripe and standard UK card/bank methods alongside Razorpay and UPI-ready gateways for India.',
        },
        {
          question: 'How long does an e-commerce project take?',
          answer:
            'A standard Shopify launch takes 4 to 7 weeks; a custom B2B portal tied into ERP inventory typically takes 8 to 14 weeks.',
        },
        {
          question: 'Is the storefront mobile-friendly and fast?',
          answer:
            'Yes. Product grids, filters, and checkout flows are built mobile-first with lean image sizing and minimal third-party bloat.',
        },
        {
          question: 'Can we run retail and wholesale on one system?',
          answer:
            'Yes. Public visitors see retail prices while approved trade buyers sign in to see wholesale terms and bulk packs.',
        },
      ]}
      relatedLinks={[
        { label: 'Retail and e-commerce', href: '/industries/retail-ecommerce/' },
        { label: 'Inventory management', href: '/services/inventory-management/' },
        { label: 'Web development', href: '/services/web-development/' },
      ]}
    />
  );
}
