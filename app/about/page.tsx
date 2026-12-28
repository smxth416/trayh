import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import AsciiTexture from '@/components/AsciiTexture';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import PlaceholderImage from '@/components/PlaceholderImage';
import { buildJsonLdGraph, buildPageMetadata } from '@/lib/seo';
import { COMPANY } from '@/lib/site';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/about/',
  title: 'About Trayh | Software Company in Rajkot, India',
  description:
    'Meet Trayh, a software and business systems company based in Rajkot, India helping UK and Indian teams build reliable custom ERP software.',
  ogTitle: 'About Trayh | Software Company in Rajkot',
  ogDescription:
    'Learn how Trayh works from Rajkot, India to build custom ERP systems and fast websites for Indian and UK businesses.',
});

const PRINCIPLES = [
  {
    num: '01 · Story',
    title: 'Practical over flashy',
    detail:
      'Growing firms often get stuck between brittle spreadsheets and bloated enterprise software. We build clear, maintainable systems shaped around how sales, stock, and finance teams work each day.',
  },
  {
    num: '02 · Way of working',
    title: 'Direct engineering access',
    detail:
      'You speak directly with the engineers scoping and building your screens. Every release ships in short milestones with written documentation, training, and honest timelines.',
  },
  {
    num: '03 · Transparency',
    title: 'One real office',
    detail:
      'We serve UK businesses remotely from India with morning and midday overlap hours. We never list virtual UK addresses or pretend to operate overseas branches.',
  },
];

export default function AboutPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about/' },
  ];

  const jsonLd = buildJsonLdGraph({
    path: '/about/',
    pageTitle: 'About Trayh | Software Company in Rajkot, India',
    pageDescription:
      'Software and business development company in Rajkot, Gujarat, India serving UK and Indian clients.',
    breadcrumbs,
    includeLocalBusiness: true,
  });

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8 lg:py-16 space-y-16">
      <JsonLd data={jsonLd} />
      <Breadcrumbs items={breadcrumbs} />

      <section className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="space-y-6 lg:col-span-7">
          <p className="type-label text-[#4b4f70]">About Trayh</p>
          <h1 className="type-h1 text-[#1a1d3c]">
            Plain-spoken software built in Rajkot
          </h1>
          <p className="max-w-[60ch] text-[17px] leading-[29px] text-[#4b4f70]">
            Trayh is a software and business development company at Merrygold Square in Rajkot, Gujarat. We focus on custom ERP platforms, operational web tools, and fast websites for small and mid-sized businesses in India and the United Kingdom.
          </p>
        </div>
        <div className="lg:col-span-5">
          <PlaceholderImage
            label="Trayh Rajkot studio workspace"
            width={1000}
            height={750}
            note="Replace with real photograph of the Rajkot office"
          />
        </div>
      </section>

      <section className="grid grid-cols-1 gap-8 md:grid-cols-3 border-t border-[#1a1d3c]/12 pt-10">
        {PRINCIPLES.map((item) => (
          <div key={item.num} className="space-y-3">
            <p className="type-label text-[#4b4f70] tabular-nums">{item.num}</p>
            <h2 className="type-h3 text-[#1a1d3c]">{item.title}</h2>
            <p className="text-[15px] leading-[27px] text-[#4b4f70]">{item.detail}</p>
          </div>
        ))}
      </section>

      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1a1d3c]/10 pb-4">
          <h2 className="type-h2 text-[#1a1d3c]">The people behind the builds</h2>
          <AsciiTexture variant="divider" />
        </div>
        <p className="max-w-[66ch] text-[16px] leading-[28px] text-[#4b4f70]">
          Named team profiles, roles, and LinkedIn links will be published here once confirmed for launch. We do not use stock portraits or invented biographies.
        </p>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <PlaceholderImage label="Founder / Director portrait" width={800} height={800} compact />
          <PlaceholderImage label="ERP architecture lead portrait" width={800} height={800} compact />
          <PlaceholderImage label="Frontend and UX lead portrait" width={800} height={800} compact />
        </div>
      </section>

      <section className="surface-panel rounded-[32px] p-6 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-7">
            <p className="type-label text-[#4b4f70]">Rajkot office</p>
            <h2 className="type-h2 text-[#1a1d3c]">Visit or write to us</h2>
            <address className="not-italic text-[16px] leading-[28px] text-[#1a1d3c] space-y-1">
              <p className="font-medium">{COMPANY.name}</p>
              <p>{COMPANY.addressLine}</p>
              <p className="tabular-nums text-[#4b4f70]">
                {COMPANY.phoneDisplay} · {COMPANY.email}
              </p>
            </address>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/contact/"
                className="btn-primary group min-h-[48px] px-7 py-3 text-[15px] leading-[27px]"
              >
                <span>Contact Trayh</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 [transition-timing-function:var(--ease-out)] group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <a
                href={COMPANY.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary min-h-[48px] px-7 py-3 text-[15px] leading-[27px]"
              >
                Open map
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <PlaceholderImage
              label="Merrygold Square exterior, Rajkot"
              width={900}
              height={600}
              compact
            />
          </div>
        </div>
      </section>
    </div>
  );
}
