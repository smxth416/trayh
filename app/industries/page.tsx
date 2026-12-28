import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import { buildJsonLdGraph, buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/industries/',
  title: 'Industries We Build ERP & Software For | Trayh',
  description:
    'Custom ERP and operational software for manufacturing, retail, trading, engineering, energy, and professional services firms.',
});

const SECTORS = [
  {
    num: '01',
    href: '/industries/manufacturing/',
    title: 'Manufacturing',
    summary:
      'Bills of materials, work orders, subcontracting, batch quality checks, and real job-margin tracking built for active shop floors.',
  },
  {
    num: '02',
    href: '/industries/retail-ecommerce/',
    title: 'Retail and e-commerce',
    summary:
      'Keep online storefronts, trade portals, counter sales, returns, and warehouse shelves synced in real time.',
  },
  {
    num: '03',
    href: '/industries/trading-distribution/',
    title: 'Trading and distribution',
    summary:
      'Purchase orders, landed-cost math, credit holds, barcode picking, and multi-warehouse transfers in one ledger.',
  },
  {
    num: '04',
    href: '/industries/engineering-energy/',
    title: 'Engineering and energy',
    summary:
      'Asset registers, preventive maintenance schedules, field job sheets, spare parts, and AMC contract billing.',
  },
  {
    num: '05',
    href: '/industries/professional-services/',
    title: 'Professional services',
    summary:
      'Proposals, project milestones, timesheets, resource planning, and recurring retainer invoicing without disconnected tools.',
  },
];

export default function IndustriesHubPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Industries', path: '/industries/' },
  ];

  const jsonLd = buildJsonLdGraph({
    path: '/industries/',
    pageTitle: 'Industries We Build ERP & Software For | Trayh',
    pageDescription:
      'Sector-specific custom ERP and software solutions delivered by Trayh in Rajkot for Indian and UK businesses.',
    breadcrumbs,
  });

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8 lg:py-16 space-y-12">
      <JsonLd data={jsonLd} />
      <Breadcrumbs items={breadcrumbs} />

      <div className="max-w-[64ch] space-y-4">
        <p className="type-label text-[#4b4f70]">Industries</p>
        <h1 className="type-h1 text-[#1a1d3c]">Software shaped around your sector</h1>
        <p className="text-[17px] leading-[29px] text-[#4b4f70]">
          A foundry, a wholesale distributor, and a consulting firm do not run on identical screens. Explore how we model ERP and operational software for each sector.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SECTORS.map((sector) => (
          <Link
            key={sector.href}
            href={sector.href}
            className="surface-card group flex flex-col justify-between rounded-[24px] p-6 hover:-translate-y-0.5 active:scale-[0.995]"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12px] leading-[24px] font-medium text-[#4b4f70] tabular-nums">
                  {sector.num}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#4b4f70] transition-all duration-150 [transition-timing-function:var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1a1d3c]"
                  aria-hidden="true"
                />
              </div>
              <h2 className="type-h3 text-[#1a1d3c]">{sector.title}</h2>
              <p className="text-[15px] leading-[27px] text-[#4b4f70]">{sector.summary}</p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 border-t border-[#1a1d3c]/10 pt-3 text-[14px] leading-[26px] font-medium text-[#1a1d3c]">
              Explore sector
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 [transition-timing-function:var(--ease-out)] group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
