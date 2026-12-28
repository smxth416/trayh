import ServicePageTemplate from '@/components/ServicePageTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/services/brand-identity/',
  title: 'Brand Identity & Logo Design | Trayh Rajkot',
  description:
    'Logo design, typography, colour rules, and digital design systems crafted by Trayh in Rajkot for clear, trustworthy business brands.',
});

export default function BrandIdentityPage() {
  return (
    <ServicePageTemplate
      path="/services/brand-identity/"
      metaTitle="Brand Identity & Logo Design | Trayh Rajkot"
      metaDescription="Logo design, typography, colour rules, and digital design systems crafted by Trayh in Rajkot for clear, trustworthy business brands."
      eyebrow="Service · Brand"
      h1="Brand identity and logo design built for digital clarity"
      intro="Sharp logos, readable typography, restrained colour systems, and reusable interface guidelines that look consistent on web, invoices, and print."
      summary="A practical business identity does more than look neat on a slide—it scales cleanly from a small app icon and website header to quotes, packaging, and exhibition signage. Trayh builds calm, enduring visual identities aligned directly with your website and software products."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services/' },
        { name: 'Brand identity', path: '/services/brand-identity/' },
      ]}
      serviceName="Brand identity and logo design"
      imageLabel="Logo mark, type scale, and brand guidelines spread"
      problems={[
        'Outdated logos blur or break on small mobile screens, favicons, and invoice PDFs.',
        'Website, sales decks, and software tools use clashing fonts and inconsistent colours.',
        'Lack of clear brand guidelines forces staff to improvise layouts for every new document.',
        'Over-decorated trends age quickly and undermine B2B credibility.',
      ]}
      features={[
        { title: 'Logo mark and wordmark', detail: 'Scalable vector marks tested at tiny app-icon sizes and large print formats.' },
        { title: 'Colour and typography rules', detail: 'Accessible contrast pairs and clear type hierarchies built for screen readability.' },
        { title: 'Digital design tokens', detail: 'Spacing, radius, button, and card rules ready for direct use in Next.js or Figma.' },
        { title: 'Practical brand guide', detail: 'Concise usage rules covering do/don’t examples, stationery, and document headers.' },
      ]}
      process={[
        { step: 'Positioning brief', detail: 'Clarify audience, sector tone, competitors, and where the brand appears daily.' },
        { step: 'Concept exploration', detail: 'Present two focused visual directions grounded in real web and document mockups.' },
        { step: 'Refinement', detail: 'Fine-tune geometry, spacing, dark/light lockups, and colour accessibility.' },
        { step: 'Final handover', detail: 'Deliver SVG, EPS, PNG, PDF assets, and a clear usage guide.' },
      ]}
      stack={[
        { layer: 'Vector & Brand', tools: 'SVG / print-ready master artwork' },
        { layer: 'UI Systems', tools: 'Design tokens, Tailwind v4 variables, component specs' },
        { layer: 'Documentation', tools: 'Concise PDF and web-ready style guides' },
      ]}
      comparisonHeaders={['Factor', 'Brand system (Trayh)', 'Standalone logo only']}
      comparisonRows={[
        { criterion: 'Web & UI readiness', customOption: 'Tokens match your live website/app', offShelfOption: 'Logo clashes with generic templates' },
        { criterion: 'Contrast & legibility', customOption: 'Checked against WCAG AA rules', offShelfOption: 'Often fails on light/dark backgrounds' },
        { criterion: 'Consistency', customOption: 'Clear guide for decks and invoices', offShelfOption: 'Staff guess colours and fonts' },
      ]}
      pricingFactors={[
        'Whether you need a targeted logo refresh or full visual identity system.',
        'Number of collateral items (decks, invoices, packaging, social templates).',
        'Inclusion of web UI component library or Figma handoff.',
        'Number of sub-brands or product lines to organise.',
      ]}
      proofNote="Approved identity case studies are added only after client launch and written sign-off."
      faqs={[
        {
          question: 'Can you refresh our logo without losing recognition?',
          answer:
            'Yes. Many established companies keep the core spirit of their mark while cleaning geometry, improving small-size legibility, and modernising typography.',
        },
        {
          question: 'Do we receive editable master files?',
          answer:
            'Yes. Final handover includes vector SVG, PDF, and high-resolution PNG files in full colour, light, and dark variations.',
        },
        {
          question: 'Can brand work run straight into our new website build?',
          answer:
            'Yes. Pairing identity and web development ensures typography, spacing, colour contrast, and UI components feel unified from day one.',
        },
        {
          question: 'How long does a brand identity project take?',
          answer:
            'A focused logo and core brand guide typically takes 3 to 5 weeks depending on revision rounds and collateral scope.',
        },
        {
          question: 'Do you check colour contrast for accessibility?',
          answer:
            'Yes. Body text and button pairings are verified for strong readability on desktop and mobile screens.',
        },
        {
          question: 'Will we own full rights to the finished artwork?',
          answer:
            'Yes. Full usage rights transfer to your business upon final milestone payment.',
        },
      ]}
      relatedLinks={[
        { label: 'Web development', href: '/services/web-development/' },
        { label: 'E-commerce development', href: '/services/ecommerce-development/' },
        { label: 'About Trayh', href: '/about/' },
      ]}
    />
  );
}
