import {
  ArrowDown,
  BarChart3,
  Boxes,
  FileSpreadsheet,
  ShoppingBag,
  Users,
  Wrench,
} from 'lucide-react';
import AsciiTexture from './AsciiTexture';

const WORKFLOW_ROWS = [
  {
    num: '01',
    name: 'Sales & CRM',
    detail: 'Quotes, customer pricing, terms, and approvals',
    icon: ShoppingBag,
  },
  {
    num: '02',
    name: 'Stock & Warehouse',
    detail: 'Batches, bin locations, and reorder thresholds',
    icon: Boxes,
  },
  {
    num: '03',
    name: 'Purchasing',
    detail: 'Suppliers, purchase orders, and goods received notes',
    icon: Wrench,
  },
  {
    num: '04',
    name: 'HR & Payroll Inputs',
    detail: 'Attendance, shifts, leave balances, and records',
    icon: Users,
  },
  {
    num: '05',
    name: 'Margin & SLA Reporting',
    detail: 'Live profitability, dispatch aging, and exceptions',
    icon: BarChart3,
  },
];

export default function ErpDiagram() {
  return (
    <div
      className="surface-panel rounded-[24px] p-6 sm:p-8"
      aria-label="Custom ERP module diagram connecting sales, stock, purchasing, HR, and reporting into one accounts ledger"
    >
      <div className="mb-6 flex items-center justify-between gap-4 border-b border-[#1a1d3c]/10 pb-4">
        <p className="type-label text-[#4b4f70]">Connected module architecture</p>
        <AsciiTexture variant="divider" />
      </div>

      <ul className="divide-y divide-[#1a1d3c]/10">
        {WORKFLOW_ROWS.map((mod) => {
          const Icon = mod.icon;
          return (
            <li
              key={mod.num}
              className="group flex items-center justify-between gap-4 py-3.5 transition-colors duration-150 [transition-timing-function:var(--ease-out)]"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="text-[12px] leading-[24px] font-medium text-[#4b4f70] tabular-nums shrink-0">
                  {mod.num}
                </span>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[16px] bg-[#f8f0e2] text-[#1a1d3c] shadow-[inset_0_0_0_1px_rgba(26,29,60,0.08)]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[15px] leading-[24px] font-medium text-[#1a1d3c]">
                    {mod.name}
                  </p>
                  <p className="truncate text-[13px] leading-[22px] text-[#4b4f70]">
                    {mod.detail}
                  </p>
                </div>
              </div>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-[999px] bg-[#f26522]"
              />
            </li>
          );
        })}
      </ul>

      <div className="my-4 flex items-center gap-3 text-[#4b4f70]" aria-hidden="true">
        <span className="h-px flex-1 bg-[#1a1d3c]/12" />
        <ArrowDown className="h-4 w-4" />
        <span className="text-[12px] leading-[24px]">Synced in real time</span>
        <span className="h-px flex-1 bg-[#1a1d3c]/12" />
      </div>

      <div className="surface-ink rounded-[16px] p-5 text-[#f8f0e2]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[16px] bg-[#f8f0e2]/10 text-[#f8f0e2]">
              <FileSpreadsheet className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[16px] leading-[26px] font-medium text-[#f8f0e2]">
                Accounts, VAT &amp; GST Core
              </p>
              <p className="text-[13px] leading-[23px] text-[#f8f0e2]/75">
                Single ledger integrated with Xero, Sage, QuickBooks, or Tally
              </p>
            </div>
          </div>
          <span aria-hidden="true" className="ascii-texture text-[11px]">
            ·:·
          </span>
        </div>
      </div>
    </div>
  );
}
