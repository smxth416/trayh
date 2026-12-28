import IndustryPageTemplate from '@/components/IndustryPageTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/industries/engineering-energy/',
  title: 'ERP for Engineering & Energy Firms | Trayh',
  description:
    'Custom software for engineering contractors and energy firms covering assets, job sheets, spares, and AMC billing. Built by Trayh in Rajkot.',
});

export default function EngineeringEnergyPage() {
  return (
    <IndustryPageTemplate
      path="/industries/engineering-energy/"
      metaTitle="ERP for Engineering & Energy Firms | Trayh"
      metaDescription="Custom software for engineering contractors and energy firms covering assets, job sheets, spares, and AMC billing. Built by Trayh in Rajkot."
      eyebrow="Industry · Engineering and energy"
      h1="Software for engineering contractors and energy asset teams"
      intro="Track installed equipment, preventive maintenance schedules, site job sheets, spare-part usage, and annual maintenance contracts in one dependable platform."
      summary="Engineering and energy service businesses manage complex field operations where paperwork lags behind real site visits. Trayh builds custom asset registers, mobile job sheets, warranty reminders, and project billing tools so operations teams hit service deadlines and finance captures every billable part and hour."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Industries', path: '/industries/' },
        { name: 'Engineering and energy', path: '/industries/engineering-energy/' },
      ]}
      serviceName="ERP for engineering and energy"
      imageLabel="Asset maintenance schedule and field job-sheet view"
      sectorProblems={[
        {
          title: 'Paper field job sheets',
          detail: 'Signed site tickets take days to return from engineers, delaying spare-part updates and client invoicing.',
        },
        {
          title: 'Missed maintenance renewals',
          detail: 'Warranty expiries, calibration checks, and AMC renewals slip past in scattered calendar reminders.',
        },
        {
          title: 'Unaccounted van spares',
          detail: 'Engineers pull parts from central stores without clear allocation back to the site asset or billable job.',
        },
        {
          title: 'Split project and service billing',
          detail: 'Installation milestones and ongoing service contracts live in separate disconnected spreadsheets.',
        },
      ]}
      modules={[
        { name: 'Site & asset register', detail: 'Serial history, commissioning dates, manuals, warranties, and photo logs.' },
        { name: 'Preventive maintenance', detail: 'Automated recurring inspection calendars assigned to regional technicians.' },
        { name: 'Mobile job sheets', detail: 'Capture checklists, meter readings, photos, and customer sign-off from phone or tablet.' },
        { name: 'Spares & van stock', detail: 'Allocate consumed parts straight from depot or technician stock to each job.' },
        { name: 'AMC & contract billing', detail: 'Track SLA terms, renewal reminders, and scheduled retainer invoicing.' },
        { name: 'Project milestones', detail: 'Manage installation BOQs, progress claims, and site handover documents.' },
      ]}
      deepSections={[
        {
          heading: 'How do field engineers record completed visits accurately?',
          directAnswer:
            'Each scheduled visit appears as a lean mobile checklist showing asset history, required safety checks, and assigned spares. Technicians log readings, attach site photos, and collect customer sign-off before closing the ticket.',
          body: 'Office coordinators immediately see completed work, remaining defects, and ready-to-bill items without transcribing handwritten forms.',
        },
        {
          heading: 'Can one platform track both installations and ongoing maintenance?',
          directAnswer:
            'Yes. Once a new installation passes handover and commissioning, its serialised components promote straight into the asset register with active warranty dates and preventive visit schedules.',
          body: 'That gives service managers clean continuity without re-entering equipment lists after every completed project.',
        },
      ]}
      compliancePoints={[
        { heading: 'Inspection & safety records', detail: 'Store timestamped checklist answers, certificates, and photo evidence per site.' },
        { heading: 'Calibration & expiry alerts', detail: 'Automatic reminders before mandatory inspections or permits lapse.' },
        { heading: 'Role-scoped client portals', detail: 'Share compliance PDFs and visit logs with facility managers securely.' },
      ]}
      integrations={[
        'Xero, Sage, Tally, & QuickBooks',
        'PDF certificate & report exports',
        'Mobile camera & signature capture',
        'Email/SMS appointment reminders',
        'Inventory & purchasing modules',
        'Client self-service ticket portal',
      ]}
      faqs={[
        {
          question: 'Can clients log service tickets themselves?',
          answer:
            'Yes. A simple customer portal lets clients report faults against specific installed assets and track engineer arrival and resolution.',
        },
        {
          question: 'Does it work for solar, HVAC, electrical, and industrial machinery teams?',
          answer:
            'Yes. Asset fields and checklist templates are configurable so each equipment category captures the exact technical readings you require.',
        },
        {
          question: 'Can we track technician travel and overtime hours?',
          answer:
            'Yes. Job timers and check-in logs separate travel, diagnostic, and repair hours for both costing and payroll input.',
        },
        {
          question: 'How long does an asset and job-sheet system take to build?',
          answer:
            'A focused register, scheduling, mobile job sheet, and billing draft system typically ships in 8 to 14 weeks.',
        },
        {
          question: 'Can historical asset spreadsheets be imported?',
          answer:
            'Yes. We clean and import existing site lists, serial numbers, warranty dates, and AMC schedules during staging.',
        },
        {
          question: 'Are PDF service reports branded with our logo?',
          answer:
            'Yes. Every completed visit can generate a clean, branded service report ready to email directly to the client.',
        },
      ]}
      relatedLinks={[
        { label: 'Custom ERP development', href: '/services/erp-development/' },
        { label: 'ERP for Bristol', href: '/erp-development/bristol/' },
        { label: 'ERP for Leeds', href: '/erp-development/leeds/' },
      ]}
    />
  );
}
