import LocationPageTemplate from '@/components/LocationPageTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/software-development/birmingham/',
  title: 'Software Development for Birmingham | Trayh',
  description:
    'Custom business software, quote portals, and fast websites for Birmingham firms—engineered by Trayh in Rajkot, India. Book a scoping call.',
  locale: 'en_GB',
});

export default function SoftwareBirminghamPage() {
  return (
    <LocationPageTemplate
      path="/software-development/birmingham/"
      metaTitle="Software Development for Birmingham | Trayh"
      metaDescription="Custom business software, quote portals, and fast websites for Birmingham firms—engineered by Trayh in Rajkot, India. Book a scoping call."
      locale="en_GB"
      cityName="Birmingham"
      isRajkot={false}
      eyebrow="Software development · Serving Birmingham remotely"
      h1="Custom software development for Birmingham businesses"
      intro="Replace fragile Excel trackers, ageing desktop utilities, and slow brochure websites with crisp web software built for West Midlands businesses by Trayh in Rajkot, India."
      summary="Many established family-owned manufacturers, wholesalers, and trade contractors across Birmingham and the Black Country still run vital quotes, schedules, and customer records inside outdated Windows tools or shared drives. Trayh modernises those workflows safely into responsive browser software, paired with fast websites that turn industrial expertise into qualified UK enquiries."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services/' },
        { name: 'Software development Birmingham', path: '/software-development/birmingham/' },
      ]}
      serviceName="Software development company Birmingham"
      areaServed={['Birmingham', 'West Midlands', 'United Kingdom']}
      imageLabel="Birmingham quoting tool and legacy app modernisation"
      localContextHeading="Why modernise ageing internal software in the West Midlands?"
      localContextParagraphs={[
        'Industrial suppliers and specialist contractors around Birmingham, Dudley, Coventry, and Wolverhampton often depend on custom spreadsheets or decades-old desktop databases created by a single former employee. When that laptop fails or remote staff need access, daily work stalls.',
        'Rather than forcing an abrupt rip-and-replace, Trayh extracts the exact pricing, job, and customer rules your team trusts and rebuilds them as clean, backed-up TypeScript web applications.',
        'We operate purely from Rajkot, Gujarat, India—never claiming a Birmingham office—offering pragmatic engineering and clear weekday UK-morning communication.',
      ]}
      localProblemExample={{
        title: 'Turning an engineering quote spreadsheet into a shared web app',
        detail:
          'A fabrication shop calculates steel weights, cutting times, finishing rates, and margin inside a locked Excel workbook emailed between estimators. We move that formula logic into a shared web quoting tool with version history, manager sign-off, and instant branded PDF quotes.',
      }}
      relevantSolutions={[
        {
          title: 'Legacy spreadsheet rebuilds',
          detail: 'Preserve proven calculation rules inside secure, multi-user cloud web apps.',
          href: '/services/custom-software/',
        },
        {
          title: 'CRM & quote tracking',
          detail: 'Follow every industrial enquiry, RFQ revision, and customer PO in one place.',
          href: '/services/crm-development/',
        },
        {
          title: 'Modern B2B websites',
          detail: 'Fast Next.js sites presenting technical capabilities clearly to UK procurement teams.',
          href: '/services/web-development/',
        },
      ]}
      workingArrangementHeading="Delivery standards for Birmingham clients"
      workingFacts={[
        { label: 'Location', value: 'Rajkot, Gujarat, India (no UK office)' },
        { label: 'Overlap', value: 'Weekday UK GMT/BST mornings' },
        { label: 'Code handover', value: 'Clean TypeScript & PostgreSQL you own' },
        { label: 'Testing', value: 'Automated checks on pricing & workflow math' },
      ]}
      pricingFactors={[
        'Complexity of calculation rules carried over from legacy Excel or Access tools.',
        'Required PDF quote, job-sheet, or compliance certificate layouts.',
        'Number of integrations with Sage, Xero, email, or stock lists.',
        'Optional website refresh or SEO architecture work.',
      ]}
      proofStatement="Every project claim we make is grounded in real work. We share workflow walkthroughs and technical plans privately upon request."
      faqs={[
        {
          question: 'Do you have a sales office in Birmingham?',
          answer:
            'No. Trayh operates strictly from Rajkot, India. We collaborate directly with West Midlands directors and operations leads over UK-morning video calls.',
        },
        {
          question: 'Can you rebuild an Access database without losing historical jobs?',
          answer:
            'Yes. We export and verify historical tables carefully in staging so staff retain past quotes, drawings, and customer history.',
        },
        {
          question: 'Will our estimators still understand the new screens?',
          answer:
            'Yes. We design clean, direct forms following your existing terminology and run hands-on walkthroughs before switching over.',
        },
        {
          question: 'Can our new website integrate straight into our CRM?',
          answer:
            'Yes. RFQ forms and technical enquiries can create assigned leads automatically with instant email alerts.',
        },
        {
          question: 'How long does a focused quoting or portal app take?',
          answer:
            'Most single-workflow internal web tools reach live staging within 5 to 9 weeks.',
        },
        {
          question: 'What happens to backups and uptime?',
          answer:
            'Hosting runs inside standard managed cloud infrastructure in your chosen UK region with automated daily database backups.',
        },
      ]}
      ctaHeading="Turn fragile trackers into dependable web software"
      ctaCopy="Send a short note about the spreadsheet, legacy app, or B2B website you want to upgrade in Birmingham."
      ctaButton="Discuss Birmingham project"
      siblingCityLinks={[
        { label: 'ERP for Birmingham', href: '/erp-development/birmingham/' },
        { label: 'Software development Bristol', href: '/software-development/bristol/' },
        { label: 'Custom software', href: '/services/custom-software/' },
        { label: 'CRM development', href: '/services/crm-development/' },
      ]}
    />
  );
}
