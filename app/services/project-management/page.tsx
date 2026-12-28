import ServicePageTemplate from '@/components/ServicePageTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/services/project-management/',
  title: 'Project Management Software Development | Trayh',
  description:
    'Custom project management software (PMS) for milestones, timesheets, tasks, and billing status. Built by Trayh in Rajkot for growing teams.',
});

export default function ProjectManagementPage() {
  return (
    <ServicePageTemplate
      path="/services/project-management/"
      metaTitle="Project Management Software Development | Trayh"
      metaDescription="Custom project management software (PMS) for milestones, timesheets, tasks, and billing status. Built by Trayh in Rajkot for growing teams."
      eyebrow="Service · Business systems"
      h1="Custom project management software built for delivery"
      intro="Connect tasks, milestones, timesheets, client approvals, and project invoicing in one calm workspace tailored to how your delivery team works."
      summary="Standard task boards track to-do lists well but rarely connect smoothly to budgets, timesheets, approvals, and billing. Trayh builds custom PMS tools that show project health, hours spent, and invoice readiness side by side—so delivery leads and finance work from the same numbers."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services/' },
        { name: 'Project management', path: '/services/project-management/' },
      ]}
      serviceName="Project management software"
      imageLabel="Custom PMS milestone and timesheet view"
      problems={[
        'Delivery teams track tasks in one tool while finance builds milestone invoices from spreadsheets.',
        'Scope creep hides until a project closes over budget because hours are logged late.',
        'Clients email back and forth for status updates instead of checking a clean progress portal.',
        'Resource bottlenecks stay invisible until deadlines are already missed.',
      ]}
      features={[
        { title: 'Milestones and task boards', detail: 'Structured phases, owners, due dates, dependencies, and status summaries.' },
        { title: 'Timesheets and budget burn', detail: 'Simple daily or weekly time logging rolled up against agreed project hours.' },
        { title: 'Client approval portal', detail: 'Optional read-only view for milestones, shared files, and sign-off records.' },
        { title: 'Billing readiness links', detail: 'Flag completed milestones directly inside your invoicing or ERP workflow.' },
      ]}
      process={[
        { step: 'Workflow mapping', detail: 'Document project templates, billable rates, and approval checkpoints.' },
        { step: 'Interface prototype', detail: 'Agree task views, manager dashboards, and timesheet entry screens.' },
        { step: 'Sprint development', detail: 'Build core boards, notifications, time tracking, and reporting.' },
        { step: 'Team onboarding', detail: 'Seed active projects, train project managers, and launch smoothly.' },
      ]}
      stack={[
        { layer: 'Frontend', tools: 'Next.js, React, TypeScript, Tailwind CSS' },
        { layer: 'Backend', tools: 'Node.js APIs with scheduled alerts' },
        { layer: 'Database', tools: 'PostgreSQL with project audit logs' },
      ]}
      comparisonHeaders={['Factor', 'Custom PMS (Trayh)', 'Generic task app']}
      comparisonRows={[
        { criterion: 'Billing link', customOption: 'Tied straight to invoices and ERP', offShelfOption: 'Manual export every month' },
        { criterion: 'Client portals', customOption: 'Included without guest-seat fees', offShelfOption: 'Paid seat tiers or awkward sharing' },
        { criterion: 'Project templates', customOption: 'Exact phases and approval rules', offShelfOption: 'Manual copying per project' },
      ]}
      pricingFactors={[
        'Task hierarchy complexity and dependency scheduling rules.',
        'Whether external clients need login access and file sign-off.',
        'Time-tracking granularity, rate cards, and profitability reports.',
        'Integrations with Slack, email, invoicing, or HRMS tools.',
      ]}
      proofNote="We share real workflow demonstrations directly on scoping calls rather than publishing synthetic utilisation metrics or fictional client quotes."
      faqs={[
        {
          question: 'Can we reuse templates for repeat client projects?',
          answer:
            'Yes. Project templates automatically create standard phases, task checklists, milestones, and estimated hours in seconds.',
        },
        {
          question: 'Does the PMS support fixed-fee and time-and-materials work?',
          answer:
            'Yes. Both milestone-based fixed budgets and hourly billing rates can run side by side across different client contracts.',
        },
        {
          question: 'Can clients view progress without seeing internal notes?',
          answer:
            'Yes. Internal comments, margins, and staff assignments remain strictly private behind role-based permissions.',
        },
        {
          question: 'Can timesheets feed into invoicing or payroll?',
          answer:
            'Yes. Approved billable hours flow into invoicing drafts, while total logged hours can export directly to your payroll or HRMS system.',
        },
        {
          question: 'How long does it take to build a custom PMS?',
          answer:
            'A focused PMS covering projects, tasks, timesheets, and milestone tracking usually ships in 6 to 10 weeks.',
        },
        {
          question: 'Can we migrate active tasks from spreadsheets?',
          answer:
            'Yes. CSV imports move active projects, owners, and due dates into the new system cleanly.',
        },
      ]}
      relatedLinks={[
        { label: 'Custom ERP development', href: '/services/erp-development/' },
        { label: 'CRM development', href: '/services/crm-development/' },
        { label: 'Professional services', href: '/industries/professional-services/' },
      ]}
    />
  );
}
