'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import PlaceholderImage from './PlaceholderImage';

interface IndustryTab {
  id: string;
  label: string;
  title: string;
  href: string;
  problem: string;
  solution: string;
  modules: string;
  imageLabel: string;
}

const INDUSTRIES: IndustryTab[] = [
  {
    id: 'manufacturing',
    label: 'Manufacturing',
    title: 'Manufacturing ERP built for job cards and shop-floor reality',
    href: '/industries/manufacturing/',
    problem:
      'Production orders sit in spreadsheets, raw-material stock drifts from actual floor counts, and quoting waits on manual job-cost checks.',
    solution:
      'We connect bills of materials, batch tracking, supplier receipts, and work-order costing so sales and production work from one live schedule.',
    modules: 'BOM · Work orders · Quality checks · Machine logs · Dispatch',
    imageLabel: 'Manufacturing shop-floor ERP workflow',
  },
  {
    id: 'retail',
    label: 'Retail',
    title: 'Retail and e-commerce linked to real warehouse stock',
    href: '/industries/retail-ecommerce/',
    problem:
      'Online stores oversell fast-moving SKUs because web orders, counter sales, and warehouse counts update on separate schedules.',
    solution:
      'Custom commerce and stock modules sync Shopify or bespoke storefronts with purchasing, returns, pricing tiers, and GST or VAT invoicing.',
    modules: 'Multi-channel stock · Returns · Price lists · E-commerce sync',
    imageLabel: 'Retail and multi-channel inventory view',
  },
  {
    id: 'trading',
    label: 'Trading',
    title: 'Trading and distribution control across multiple warehouses',
    href: '/industries/trading-distribution/',
    problem:
      'Buyers re-order late or overstock slow lines because landed costs, container ETAs, and customer credit limits live in disconnected tools.',
    solution:
      'Trayh builds order-to-cash systems with supplier lead times, automated credit checks, barcode picking, and landed-cost margin reporting.',
    modules: 'Purchase orders · Landed cost · Credit control · Warehouse bins',
    imageLabel: 'Distribution warehouse picking and dispatch',
  },
  {
    id: 'energy',
    label: 'Energy',
    title: 'Engineering and energy systems for site teams and assets',
    href: '/industries/engineering-energy/',
    problem:
      'Field engineers log inspections on paper, spare-part usage reaches finance weeks late, and warranty or AMC renewals are tracked by hand.',
    solution:
      'We deliver asset registers, preventive maintenance schedules, job sheets, and contract billing tailored for engineering and energy contractors.',
    modules: 'Asset register · Job sheets · AMC billing · Spares stock',
    imageLabel: 'Engineering asset and maintenance schedule',
  },
  {
    id: 'services',
    label: 'Services',
    title: 'Professional services software from proposal to paid invoice',
    href: '/industries/professional-services/',
    problem:
      'Partners lose billable hours between CRM proposals, project trackers, timesheets, and month-end invoicing across separate subscriptions.',
    solution:
      'A single internal platform turns signed scopes into tasks, time logs, milestone invoices, and client utilisation reports.',
    modules: 'CRM pipeline · Time sheets · Milestones · Recurring billing',
    imageLabel: 'Project delivery and timesheet overview',
  },
];

export default function HomeIndustrySwitcher() {
  const [activeId, setActiveId] = useState(INDUSTRIES[0].id);
  const current = INDUSTRIES.find((i) => i.id === activeId) ?? INDUSTRIES[0];

  return (
    <div className="space-y-8">
      <div className="overflow-x-auto pb-1">
        <div
          role="tablist"
          aria-label="Industries served by Trayh"
          className="inline-flex items-center gap-1 rounded-[999px] bg-[#f2e8d7] p-1 shadow-[inset_0_0_0_1px_rgba(26,29,60,0.08)]"
        >
          {INDUSTRIES.map((industry) => {
            const isActive = industry.id === activeId;
            return (
              <button
                key={industry.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`industry-panel-${industry.id}`}
                id={`industry-tab-${industry.id}`}
                onClick={() => setActiveId(industry.id)}
                className={`min-h-[42px] whitespace-nowrap shrink-0 rounded-[999px] px-5 py-2 text-[14px] leading-[24px] font-medium transition-all duration-150 [transition-timing-function:var(--ease-out)] active:scale-[0.97] ${
                  isActive
                    ? 'bg-[#1a1d3c] text-[#f8f0e2] shadow-[0_1px_3px_rgba(26,29,60,0.18)]'
                    : 'text-[#4b4f70] hover:text-[#1a1d3c] hover:bg-[#f8f0e2]/60'
                }`}
              >
                {industry.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        key={current.id}
        role="tabpanel"
        id={`industry-panel-${current.id}`}
        aria-labelledby={`industry-tab-${current.id}`}
        className="surface-panel animate-panel-enter grid grid-cols-1 gap-8 rounded-[24px] p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-12"
      >
        <div className="space-y-6 lg:col-span-7">
          <p className="type-label text-[#4b4f70]">{current.modules}</p>
          <h3 className="type-h3 text-[#1a1d3c] max-w-[30ch]">{current.title}</h3>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 pt-2">
            <div className="space-y-2 border-t border-[#1a1d3c]/10 pt-4">
              <p className="text-[13px] leading-[24px] font-medium text-[#4b4f70]">
                Typical problem
              </p>
              <p className="text-[15px] leading-[27px] text-[#1a1d3c]">{current.problem}</p>
            </div>
            <div className="space-y-2 border-t border-[#1a1d3c]/10 pt-4">
              <p className="text-[13px] leading-[24px] font-medium text-[#4b4f70]">
                What we build
              </p>
              <p className="text-[15px] leading-[27px] text-[#1a1d3c]">{current.solution}</p>
            </div>
          </div>

          <div className="pt-2">
            <Link
              href={current.href}
              className="btn-primary group min-h-[44px] px-6 py-2.5 text-[14px] leading-[26px]"
            >
              <span>Explore {current.label.toLowerCase()} software</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 [transition-timing-function:var(--ease-out)] group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <PlaceholderImage
            label={current.imageLabel}
            width={1000}
            height={750}
            note="WebP · Replace with real project screen or sector photo"
          />
        </div>
      </div>
    </div>
  );
}
