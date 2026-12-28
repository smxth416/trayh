import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import AsciiTexture from '@/components/AsciiTexture';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import { buildJsonLdGraph, buildPageMetadata } from '@/lib/seo';
import { SERVICE_LINKS } from '@/lib/site';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/services/',
  title: 'Software Development Services | Trayh Rajkot',
  description:
    'Explore custom ERP, CRM, HRMS, inventory, invoicing, web, e-commerce, and brand services built by Trayh in Rajkot for Indian and UK firms.',
});

const GROUPS: Array<'Business systems' | 'Web and commerce' | 'Software' | 'Brand'> = [
  'Business systems',
  'Web and commerce',
  'Software',
  'Brand',
];

export default function ServicesHubPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services/' },
  ];

  const jsonLd = buildJsonLdGraph({
    path: '/services/',
    pageTitle: 'Software Development Services | Trayh Rajkot',
    pageDescription:
      'Custom ERP, business systems, web development, e-commerce, and brand identity services from Trayh in Rajkot, India.',
    breadcrumbs,
  });

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8 lg:py-16 space-y-16">
      <JsonLd data={jsonLd} />
      <Breadcrumbs items={breadcrumbs} />

      <section className="max-w-[64ch] space-y-5">
        <p className="type-label text-[#4b4f70]">Services</p>
        <h1 className="type-h1 text-[#1a1d3c]">Software built around daily operations</h1>
        <p className="text-[17px] leading-[29px] text-[#4b4f70]">
          Our core focus is custom ERP development, backed by the web, commerce, software, and brand services growing companies need alongside it.
        </p>
      </section>

      <div className="space-y-16">
        {GROUPS.map((group) => {
          const items = SERVICE_LINKS.filter((s) => s.group === group);
          return (
            <section key={group} className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1a1d3c]/12 pb-3">
                <h2 className="type-h2 text-[#1a1d3c]">{group}</h2>
                {group === 'Business systems' ? <AsciiTexture variant="divider" /> : null}
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {items.map((service) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    className={`group flex flex-col justify-between rounded-[24px] p-6 hover:-translate-y-0.5 active:scale-[0.995] ${
                      service.slug === 'erp-development'
                        ? 'surface-card md:col-span-2 lg:col-span-2'
                        : 'surface-outline'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          {service.slug === 'erp-development' ? (
                            <p className="type-label text-[#4b4f70] mb-1">Priority service</p>
                          ) : null}
                          <h3 className="type-h3 text-[#1a1d3c]">{service.title}</h3>
                        </div>
                        <ArrowUpRight
                          className="mt-1 h-4 w-4 shrink-0 text-[#4b4f70] transition-all duration-150 [transition-timing-function:var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1a1d3c]"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="text-[15px] leading-[27px] text-[#4b4f70]">
                        {service.summary}
                      </p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-1.5 border-t border-[#1a1d3c]/10 pt-3 text-[14px] leading-[26px] font-medium text-[#1a1d3c]">
                      Explore service
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 [transition-timing-function:var(--ease-out)] group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
