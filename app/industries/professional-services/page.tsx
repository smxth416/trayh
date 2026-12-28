import IndustryPageTemplate from '@/components/IndustryPageTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/industries/professional-services/',
  title: 'Software for Professional Services Firms | Trayh',
  description:
    'Unify CRM proposals, projects, timesheets, approvals, and invoicing in one clean platform for consultancies and agencies. Built by Trayh.',
});

export default function ProfessionalServicesPage() {
  return (
    <IndustryPageTemplate
      path="/industries/professional-services/"
      metaTitle="Software for Professional Services Firms | Trayh"
      metaDescription="Unify CRM proposals, projects, timesheets, approvals, and invoicing in one clean platform for consultancies and agencies. Built by Trayh."
      eyebrow="Industry · Professional services"
      h1="Connected software from proposal to paid invoice"
      intro="Replace separate CRM, task board, timesheet, and billing subscriptions with one calm workspace built around retainers, milestones, and billable time."
      summary="Consultancies, studios, accountancy practices, and specialist agencies lose billable margin between signed proposals and month-end billing. Trayh builds unified internal platforms that carry scoped work from CRM straight into tasks, timesheets, client sign-offs, and automated invoices—without rising per-seat SaaS costs."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Industries', path: '/industries/' },
        { name: 'Professional services', path: '/industries/professional-services/' },
      ]}
      serviceName="Software for professional services"
      imageLabel="Agency proposal, timesheet, and billing workspace"
      sectorProblems={[
        {
          title: 'Leakage between scope and billing',
          detail: 'Extra client requests slip past project managers because task trackers sit apart from contracted budgets.',
        },
        {
          title: 'Painful month-end invoicing',
          detail: 'Partners wait on overdue timesheets and export multiple CSVs before sending retainer or milestone bills.',
        },
        {
          title: 'Disconnected client files',
          detail: 'Signed agreements, feedback notes, and deliverables scatter across chat apps and personal drives.',
        },
        {
          title: 'Low utilisation visibility',
          detail: 'Leadership sees who is overloaded only after deadlines slip or team morale drops.',
        },
      ]}
      modules={[
        { name: 'CRM & proposals', detail: 'Track leads, fee estimates, engagement letters, and signed scopes.' },
        { name: 'Project & retainer boards', detail: 'Turn signed proposals into repeatable phases, tasks, and monthly hour buckets.' },
        { name: 'Fast timesheets', detail: 'Simple weekly or daily entry with automatic reminders for missing hours.' },
        { name: 'Client approval portal', detail: 'Structured milestones, shared deliverables, and timestamped sign-offs.' },
        { name: 'Automated billing drafts', detail: 'Roll approved hours and completed milestones straight into VAT or GST invoices.' },
        { name: 'Margin & capacity views', detail: 'Compare planned versus logged hours and upcoming team workload.' },
      ]}
      deepSections={[
        {
          heading: 'Why consolidate separate agency tools into one system?',
          directAnswer:
            'Every tool hop requires manual copying and breaks the link between promised scope, actual hours, and billed revenue. One connected build gives partners live margin visibility while cutting overlapping seat subscriptions.',
          body: 'Teams spend less time reconciling spreadsheets on the last Friday of the month and more time serving clients cleanly.',
        },
        {
          heading: 'Can clients review deliverables without internal clutter?',
          directAnswer:
            'Yes. External portals show only approved milestones, active requests, uploaded files, and invoices—while internal comments, staff costs, and utilisation rates stay strictly private.',
          body: 'That keeps communication calm, searchable, and traceable inside one link rather than buried in long email threads.',
        },
      ]}
      compliancePoints={[
        { heading: 'Confidential client separation', detail: 'Strict role-based access ensures teams only open matters or clients assigned to them.' },
        { heading: 'UK GDPR & DPDP alignment', detail: 'Minimal personal data collection, retention schedules, and clear audit trails.' },
        { heading: 'Document sign-off logs', detail: 'Keep clear timestamps on approved scopes, change orders, and deliverables.' },
      ]}
      integrations={[
        'Xero, Sage, QuickBooks, & Tally',
        'Stripe & bank payment links',
        'Google Workspace & Microsoft 365',
        'Slack / email notifications',
        'Branded PDF proposals & invoices',
        'CSV imports from legacy trackers',
      ]}
      faqs={[
        {
          question: 'Can we run fixed-fee, retainer, and hourly projects together?',
          answer:
            'Yes. Each contract selects its own billing model while sharing the same timesheet and project workspace.',
        },
        {
          question: 'Will staff adopt a custom timesheet quickly?',
          answer:
            'Yes. Screens stay minimal and fast—most users log an entire week in under two minutes from desktop or phone.',
        },
        {
          question: 'Can we track out-of-scope change requests separately?',
          answer:
            'Yes. Extra work flags as a billable variation requiring client sign-off before joining the invoice queue.',
        },
        {
          question: 'How long does a unified services platform take?',
          answer:
            'A core CRM-to-timesheet-to-billing platform typically reaches live pilot in 7 to 12 weeks.',
        },
        {
          question: 'Does it replace our statutory accounting tool?',
          answer:
            'No—most practices keep Xero, Sage, QuickBooks, or Tally for statutory accounts and sync draft invoices cleanly.',
        },
        {
          question: 'Can partners export profitability reports by client?',
          answer:
            'Yes. Compare fee revenue, logged hours, external contractor costs, and overdue invoices in one clear view.',
        },
      ]}
      relatedLinks={[
        { label: 'Project management software', href: '/services/project-management/' },
        { label: 'CRM development', href: '/services/crm-development/' },
        { label: 'Software development London', href: '/software-development/london/' },
      ]}
    />
  );
}
