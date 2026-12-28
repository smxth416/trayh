import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import { buildJsonLdGraph, buildPageMetadata } from '@/lib/seo';
import { COMPANY, LAST_UPDATED_LABEL } from '@/lib/site';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/privacy/',
  title: 'Privacy Notice | Trayh',
  description:
    'How Trayh collects, uses, stores, and deletes enquiry data in alignment with UK GDPR, PECR, and India’s DPDP Act 2023.',
});

export default function PrivacyPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Privacy', path: '/privacy/' },
  ];

  const jsonLd = buildJsonLdGraph({
    path: '/privacy/',
    pageTitle: 'Privacy Notice | Trayh',
    pageDescription: 'Privacy notice covering UK GDPR and India DPDP Act 2023 for trayh.com.',
    breadcrumbs,
  });

  return (
    <div className="mx-auto max-w-[920px] px-4 py-10 sm:px-6 lg:px-8 lg:py-16 space-y-10">
      <JsonLd data={jsonLd} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="space-y-4">
        <p className="type-label text-[#4b4f70]">Legal · Draft for legal review before launch</p>
        <h1 className="type-h1 text-[#1a1d3c]">Privacy notice</h1>
        <p className="text-[15px] leading-[26px] text-[#4b4f70]">
          Last updated: {LAST_UPDATED_LABEL}
        </p>
      </header>

      <div className="space-y-8 text-[16px] leading-[28px] text-[#4b4f70]">
        <section className="space-y-3">
          <h2 className="type-h2 text-[#1a1d3c]">Who we are</h2>
          <p>
            {COMPANY.name} operates this website from {COMPANY.addressLine}. For privacy questions or data requests, email{' '}
            <a href={COMPANY.emailHref} className="font-medium text-[#1a1d3c] underline underline-offset-4">
              {COMPANY.email}
            </a>{' '}
            or call {COMPANY.phoneDisplay}.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="type-h2 text-[#1a1d3c]">What data we collect</h2>
          <p>
            When you submit an enquiry form, we collect only the details needed to reply: your name, work email address, message, and optional phone number, company name, or service interest. We do not collect special-category personal data through this website.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="type-h2 text-[#1a1d3c]">Why we process it</h2>
          <p>
            We use enquiry details solely to respond to your project request, prepare scoping notes, and keep records of business correspondence. For UK visitors, this relies on your consent and legitimate business interest in responding to enquiries under UK GDPR. For visitors in India, consent and processing align with India’s Digital Personal Data Protection (DPDP) Act 2023.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="type-h2 text-[#1a1d3c]">How long we keep data</h2>
          <p>
            Enquiries that do not lead to a project are deleted or anonymised within 12 months of the last message. Active client records are retained only as long as required for contract delivery and statutory accounting obligations.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="type-h2 text-[#1a1d3c]">International transfers and sharing</h2>
          <p>
            Because Trayh operates from Rajkot, India, enquiries submitted from the United Kingdom are accessed by our team in India. We do not sell, rent, or trade contact lists. Where third-party email or hosting providers process messages on our behalf, we limit access strictly to delivering the service.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="type-h2 text-[#1a1d3c]">Your rights</h2>
          <p>
            You may ask to access, correct, export, or erase personal data we hold about you, or withdraw consent at any time by writing to{' '}
            <a href={COMPANY.emailHref} className="font-medium text-[#1a1d3c] underline underline-offset-4">
              {COMPANY.email}
            </a>
            . UK visitors also retain the right to contact the Information Commissioner’s Office (ICO) if a concern remains unresolved.
          </p>
        </section>
      </div>
    </div>
  );
}
