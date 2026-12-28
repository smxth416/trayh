import ServicePageTemplate from '@/components/ServicePageTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/services/hrms-hris/',
  title: 'Custom HRMS and HRIS Development | Trayh',
  description:
    'HRMS and HRIS software for employee records, attendance, shifts, leave, and payroll inputs. Built by Trayh in Rajkot for growing teams.',
});

export default function HrmsHrisPage() {
  return (
    <ServicePageTemplate
      path="/services/hrms-hris/"
      metaTitle="Custom HRMS and HRIS Development | Trayh"
      metaDescription="HRMS and HRIS software for employee records, attendance, shifts, leave, and payroll inputs. Built by Trayh in Rajkot for growing teams."
      eyebrow="Service · Business systems"
      h1="Custom HRMS and HRIS built for shifts and people records"
      intro="Replace scattered leave emails, attendance sheets, and shared folders with one secure staff system covering onboarding, rosters, leave, and payroll inputs."
      summary="Growing factories, warehouses, and offices lose hours each month reconciling attendance logs, overtime, leave balances, and onboarding checklists. Trayh builds custom HRMS and HRIS software around your shift patterns, approval hierarchy, and privacy obligations—without rising per-employee fees."
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services/' },
        { name: 'HRMS and HRIS', path: '/services/hrms-hris/' },
      ]}
      serviceName="HRMS and HRIS"
      imageLabel="Staff attendance, leave, and shift schedule view"
      problems={[
        'Attendance devices export messy spreadsheets that HR cleans by hand before payroll.',
        'Leave requests sit inside WhatsApp or email threads with missing manager sign-offs.',
        'Employee documents, contracts, and expiry reminders scatter across local drives.',
        'Per-employee SaaS pricing becomes costly for high-headcount floor or retail teams.',
      ]}
      features={[
        { title: 'Employee records and documents', detail: 'Structured profiles, contracts, IDs, emergency contacts, and renewal alerts.' },
        { title: 'Attendance and shift rosters', detail: 'Shift planning, biometric device imports, late rules, and overtime calculation.' },
        { title: 'Leave and holiday workflows', detail: 'Role-specific balances, carry-forward rules, and instant manager approval.' },
        { title: 'Payroll input exports', detail: 'Clean monthly summaries ready for your payroll provider or finance team.' },
      ]}
      process={[
        { step: 'Policy review', detail: 'Capture leave types, shift rotations, holiday calendars, and approval rules.' },
        { step: 'Security architecture', detail: 'Define strict role access so sensitive staff records stay private.' },
        { step: 'Build and import', detail: 'Develop screens, connect attendance exports, and verify calculations.' },
        { step: 'Rollout and guide', detail: 'Onboard managers and staff with clear self-service instructions.' },
      ]}
      stack={[
        { layer: 'Frontend', tools: 'Next.js, React, TypeScript, mobile-friendly UI' },
        { layer: 'Backend', tools: 'Node.js APIs with encrypted sensitive fields' },
        { layer: 'Database', tools: 'PostgreSQL with strict access logs' },
      ]}
      comparisonHeaders={['Factor', 'Custom HRMS (Trayh)', 'Per-seat HR SaaS']}
      comparisonRows={[
        { criterion: 'Headcount scaling', customOption: 'No per-employee monthly tax', offShelfOption: 'Price rises with every hire' },
        { criterion: 'Shift logic', customOption: 'Matches factory/retail rotations', offShelfOption: 'Often built for 9–5 offices only' },
        { criterion: 'ERP connection', customOption: 'Links staff costs to jobs/plants', offShelfOption: 'Isolated HR silo' },
      ]}
      pricingFactors={[
        'Number of shift rules, overtime policies, and regional holiday calendars.',
        'Biometric machine or payroll software integration requirements.',
        'Employee self-service mobile access and document storage volume.',
        'Data protection controls required under UK GDPR or India DPDP Act.',
      ]}
      proofNote="Because HR systems hold sensitive employee data, we never share live client records publicly. Architecture walkthroughs are provided privately during scoping."
      faqs={[
        {
          question: 'Can it pull attendance from biometric fingerprint machines?',
          answer:
            'Yes. Most attendance terminals export CSV logs or offer local sync utilities that feed directly into daily muster calculations.',
        },
        {
          question: 'Does it cover UK GDPR and Indian data privacy expectations?',
          answer:
            'Yes. We design minimal data fields, role-based access, encrypted storage, and retention rules tailored to your legal advice.',
        },
        {
          question: 'Can managers approve leave from their phones?',
          answer:
            'Yes. The self-service portal works cleanly on mobile browsers for quick leave requests, shift checks, and approvals.',
        },
        {
          question: 'Does a custom HRMS run statutory payroll automatically?',
          answer:
            'Most clients export clean attendance, leave, and overtime totals to their statutory payroll provider rather than duplicating tax filing engines.',
        },
        {
          question: 'How long does custom HRMS development take?',
          answer:
            'A core records, attendance, and leave platform usually takes 6 to 10 weeks to reach live pilot.',
        },
        {
          question: 'Can staff records stay separated by department or branch?',
          answer:
            'Yes. Branch managers only see their own teams while central HR and directors maintain overview permissions.',
        },
      ]}
      relatedLinks={[
        { label: 'Custom ERP development', href: '/services/erp-development/' },
        { label: 'Project management', href: '/services/project-management/' },
        { label: 'Manufacturing', href: '/industries/manufacturing/' },
      ]}
    />
  );
}
