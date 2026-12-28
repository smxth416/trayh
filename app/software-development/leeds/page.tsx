import LocationPageTemplate from '@/components/LocationPageTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/software-development/leeds/',
  title: 'Software Development for Leeds Businesses | Trayh',
  description:
    'Custom web software, client portals, CRM tools, and fast Next.js sites for Leeds SMEs—built remotely from Rajkot, India. Request a quote.',
  locale: 'en_GB',
});

export default function SoftwareLeedsPage() {
  return (
    <LocationPageTemplate
      path="/software-development/leeds/"
      metaTitle="Software Development for Leeds Businesses | Trayh"
      metaDescription="Custom web software, client portals, CRM tools, and fast Next.js sites for Leeds SMEs—built remotely from Rajkot, India. Request a quote."
      locale="en_GB"
      cityName="Leeds"
      isRajkot={false}
      eyebrow="Software development · Serving Leeds remotely"
      h1="Custom software development for Leeds businesses"
      intro="Straightforward, well-engineered web applications, project trackers, client portals, and fast websites built for Leeds organisations by Trayh in Rajkot, India."
      summary="Growing services, logistics, and regional B2B businesses across Leeds and West Yorkshire need software that cuts manual admin instead of adding new subscriptions to babysit. Trayh delivers clean TypeScript apps, CRM and PMS tools, and SEO-ready Next.js sites with transparent fixed milestones, written documentation, and dependable UK morning collaboration."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services/' },
        { name: 'Software development Leeds', path: '/software-development/leeds/' },
      ]}
      serviceName="Software development company Leeds"
      areaServed={['Leeds', 'West Yorkshire', 'United Kingdom']}
      imageLabel="Leeds client portal and project workflow dashboard"
      localContextHeading="What digital gaps slow down Leeds SMEs today?"
      localContextParagraphs={[
        'From financial and legal practices in central Leeds to equipment suppliers and specialist contractors around Bradford, Wakefield, and Harrogate, teams spend surprising hours chasing documents, manually compiling weekly updates, and maintaining sluggish legacy websites.',
        'Focused custom software removes those repetitive loops: secure self-service portals, automated approval flows, lean project/timesheet tracking, and modern websites structured cleanly for both Google and buyer readability.',
        'Trayh operates honestly from Rajkot, Gujarat, India—with no Leeds address—so you work directly with the engineers writing your application.',
      ]}
      localProblemExample={{
        title: 'Self-service document & ticket portal for a Yorkshire B2B team',
        detail:
          'Account managers answer dozens of calls each week asking for certificate copies, project updates, or invoice history. Our portal gives every client a clean login showing active jobs, downloadable files, and direct request submission synced straight to the internal team.',
      }}
      relevantSolutions={[
        {
          title: 'Project & timesheet tools',
          detail: 'Align proposals, tasks, billable hours, and milestone invoices in one calm workspace.',
          href: '/services/project-management/',
        },
        {
          title: 'Client & staff portals',
          detail: 'Structured document uploads, approvals, HR leave, and request tracking.',
          href: '/services/hrms-hris/',
        },
        {
          title: 'Fast Next.js websites',
          detail: 'Minimal, high-contrast marketing websites built for Core Web Vitals and clear leads.',
          href: '/services/web-development/',
        },
      ]}
      workingArrangementHeading="Remote collaboration facts for Leeds teams"
      workingFacts={[
        { label: 'Office base', value: 'Rajkot, Gujarat, India (no Leeds office)' },
        { label: 'UK overlap', value: 'Weekday GMT/BST morning calls & demos' },
        { label: 'Agreements', value: 'Fixed GBP milestones & NDA ready' },
        { label: 'Privacy', value: 'UK cloud hosting & GDPR-aligned setup' },
      ]}
      pricingFactors={[
        'Portal permissions, external client accounts, and approval workflow depth.',
        'Integrations with Microsoft 365, Google Workspace, Xero, or Sage.',
        'Custom reporting dashboards and scheduled PDF/CSV exports.',
        'Whether brand refresh or marketing website build is bundled.',
      ]}
      proofStatement="No invented Leeds testimonials or generic case-study metrics are used here. Request a live technical walkthrough to judge our engineering quality directly."
      faqs={[
        {
          question: 'Does Trayh have a local team inside Leeds?',
          answer:
            'No. All engineers work from our Rajkot office in Gujarat, India, with regular morning overlap for Leeds and West Yorkshire clients.',
        },
        {
          question: 'Can you integrate with Microsoft 365 or SharePoint?',
          answer:
            'Yes. Single sign-on, email notifications, and document workflows connect smoothly using standard Microsoft APIs.',
        },
        {
          question: 'Will our marketing team be able to grow pages easily?',
          answer:
            'Yes. Our clean Next.js architecture makes adding well-structured service, guide, or landing pages straightforward without plugin clutter.',
        },
        {
          question: 'Can we launch a small MVP before investing more?',
          answer:
            'Yes. We break projects into small, testable milestones so you validate adoption before funding phase two.',
        },
        {
          question: 'Do you support mobile browsers for remote staff?',
          answer:
            'Yes. Every screen adapts cleanly to phones and tablets with large tap targets and fast load times.',
        },
        {
          question: 'How is billing handled for UK companies?',
          answer:
            'Clear milestone invoices are issued in GBP against written acceptance criteria.',
        },
      ]}
      ctaHeading="Start a calm software project from Leeds"
      ctaCopy="Tell us which repetitive admin task or website bottleneck you want to solve and we will propose a clear starting step."
      ctaButton="Book a Leeds scoping call"
      siblingCityLinks={[
        { label: 'ERP for Leeds', href: '/erp-development/leeds/' },
        { label: 'Software development Manchester', href: '/software-development/manchester/' },
        { label: 'Project management software', href: '/services/project-management/' },
        { label: 'Web development', href: '/services/web-development/' },
      ]}
    />
  );
}
