import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import { buildJsonLdGraph, buildPageMetadata } from '@/lib/seo';
import { COMPANY, LAST_UPDATED_LABEL } from '@/lib/site';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/terms/',
  title: 'Terms of Website Use | Trayh',
  description:
    'Plain-English terms governing use of trayh.com, website content, enquiries, and separate project agreements.',
});

export default function TermsPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Terms', path: '/terms/' },
  ];

  const jsonLd = buildJsonLdGraph({
    path: '/terms/',
    pageTitle: 'Terms of Website Use | Trayh',
    pageDescription: 'Terms of use for trayh.com.',
    breadcrumbs,
  });

  return (
    <div className="mx-auto max-w-[920px] px-4 py-10 sm:px-6 lg:px-8 lg:py-16 space-y-10">
      <JsonLd data={jsonLd} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="space-y-4">
        <p className="type-label text-[#4b4f70]">Legal · Draft for legal review before launch</p>
        <h1 className="type-h1 text-[#1a1d3c]">Terms of use</h1>
        <p className="text-[15px] leading-[26px] text-[#4b4f70]">
          Last updated: {LAST_UPDATED_LABEL}
        </p>
      </header>

      <div className="space-y-8 text-[16px] leading-[28px] text-[#4b4f70]">
        <section className="space-y-3">
          <h2 className="type-h2 text-[#1a1d3c]">Website information</h2>
          <p>
            Content on trayh.com describes the software, ERP, web, and brand services offered by {COMPANY.name}. General guidance on this site does not constitute legal, tax, accounting, or binding commercial advice.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="type-h2 text-[#1a1d3c]">Project engagements</h2>
          <p>
            Submitting an enquiry form does not create a binding contract. Software development work, timelines, pricing milestones, source-code ownership, and confidentiality are governed solely by a separate written agreement signed by both parties.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="type-h2 text-[#1a1d3c]">Intellectual property</h2>
          <p>
            All text, brand marks, layout elements, and code on this website belong to {COMPANY.name} or its licensors. You may read, share links to, and reference pages for non-commercial evaluation, but may not republish or scrape content to pass it off as your own.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="type-h2 text-[#1a1d3c]">External links and availability</h2>
          <p>
            We occasionally link to external maps or social profiles for convenience and are not responsible for their content or privacy practices. We aim to keep trayh.com accurate and available, though we cannot guarantee uninterrupted service.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="type-h2 text-[#1a1d3c]">Contact</h2>
          <p>
            {COMPANY.name}, {COMPANY.addressLine} ·{' '}
            <a href={COMPANY.emailHref} className="font-medium text-[#1a1d3c] underline underline-offset-4">
              {COMPANY.email}
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
