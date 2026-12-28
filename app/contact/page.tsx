import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import AsciiTexture from '@/components/AsciiTexture';
import Breadcrumbs from '@/components/Breadcrumbs';
import EnquiryForm from '@/components/EnquiryForm';
import JsonLd from '@/components/JsonLd';
import TrackedLink from '@/components/TrackedLink';
import { buildJsonLdGraph, buildPageMetadata } from '@/lib/seo';
import { COMPANY } from '@/lib/site';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/contact/',
  title: 'Contact Trayh | Rajkot Software & ERP Team',
  description:
    'Contact Trayh in Rajkot, Gujarat for custom ERP, CRM, inventory, or web development. Call +91 97235 21345 or send an enquiry online.',
  ogTitle: 'Contact Trayh | Rajkot Software & ERP Team',
  ogDescription:
    'Speak with our team in Rajkot, India about custom ERP or software development for Indian and UK businesses.',
});

export default function ContactPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact/' },
  ];

  const jsonLd = buildJsonLdGraph({
    path: '/contact/',
    pageTitle: 'Contact Trayh | Rajkot Software & ERP Team',
    pageDescription: 'Contact details and project enquiry form for Trayh in Rajkot, India.',
    breadcrumbs,
    includeLocalBusiness: true,
  });

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8 lg:py-16 space-y-12">
      <JsonLd data={jsonLd} />
      <Breadcrumbs items={breadcrumbs} />

      <div className="space-y-4 max-w-[64ch]">
        <p className="type-label text-[#4b4f70]">Contact</p>
        <h1 className="type-h1 text-[#1a1d3c]">Start a project conversation</h1>
        <p className="text-[17px] leading-[29px] text-[#4b4f70]">
          Tell us what you want to build or replace. We reply within one business day from our office in Rajkot, India, with clear questions and next steps.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        <div className="surface-panel rounded-[32px] p-6 sm:p-8 lg:col-span-7">
          <EnquiryForm submitLabel="Send enquiry" />
        </div>

        <aside className="space-y-6 lg:col-span-5">
          <div className="surface-ink rounded-[24px] p-6 sm:p-8 text-[#f8f0e2] space-y-6">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[12px] leading-[24px] tracking-[0.04em] font-medium text-[#f8f0e2]/65">
                Direct details
              </p>
              <AsciiTexture variant="divider" />
            </div>

            <div className="space-y-5 text-[15px] leading-[27px]">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#f8f0e2]/75" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#f8f0e2]">{COMPANY.name}</p>
                  <p className="text-[#f8f0e2]/80">{COMPANY.addressLine}</p>
                  <a
                    href={COMPANY.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-[14px] leading-[26px] font-medium text-[#f8f0e2] underline underline-offset-4 hover:text-[#efe4d0]"
                  >
                    <span>View on Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[#f8f0e2]/12 pt-5">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-[#f8f0e2]/75" aria-hidden="true" />
                <div>
                  <p className="text-[13px] leading-[25px] text-[#f8f0e2]/65">Phone</p>
                  <TrackedLink
                    href={COMPANY.phoneHref}
                    event="phone_click"
                    label="contact_phone"
                    className="font-medium text-[#f8f0e2] tabular-nums hover:underline underline-offset-4"
                  >
                    {COMPANY.phoneDisplay}
                  </TrackedLink>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[#f8f0e2]/12 pt-5">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-[#f8f0e2]/75" aria-hidden="true" />
                <div>
                  <p className="text-[13px] leading-[25px] text-[#f8f0e2]/65">Email</p>
                  <TrackedLink
                    href={COMPANY.emailHref}
                    event="email_click"
                    label="contact_email"
                    className="font-medium text-[#f8f0e2] hover:underline underline-offset-4"
                  >
                    {COMPANY.email}
                  </TrackedLink>
                </div>
              </div>
            </div>
          </div>

          <div className="surface-outline rounded-[24px] p-6 space-y-2">
            <h2 className="type-h3 text-[#1a1d3c]">UK and India overlap</h2>
            <p className="text-[15px] leading-[27px] text-[#4b4f70]">
              We schedule discovery calls, weekly demos, and support handovers to match standard IST and UK GMT/BST office hours.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
