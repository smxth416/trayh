import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import AsciiTexture from '@/components/AsciiTexture';
import EnquiryForm from '@/components/EnquiryForm';
import ErpDiagram from '@/components/ErpDiagram';
import FaqAccordion from '@/components/FaqAccordion';
import HomeIndustrySwitcher from '@/components/HomeIndustrySwitcher';
import JsonLd from '@/components/JsonLd';
import PlaceholderImage from '@/components/PlaceholderImage';
import ScrollReveal from '@/components/ScrollReveal';
import TrackedLink from '@/components/TrackedLink';
import { buildJsonLdGraph, buildPageMetadata } from '@/lib/seo';
import { LOCATION_ROUTES } from '@/lib/site';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/',
  title: 'Best Software Development Company in India | Trayh',
  description:
    'Trayh builds custom ERP, CRM, inventory, HRMS, and fast websites from Rajkot, India for Indian and UK companies. Book a scoping call today.',
  ogTitle: 'Best Software Development Company in India | Trayh',
  ogDescription:
    'Custom ERP, business systems, and web development from Rajkot, India for UK and Indian businesses.',
});

const HOME_FAQS = [
  {
    question: 'How much does a custom ERP cost?',
    answer:
      'Cost depends on the number of workflows, user roles, integrations, and data migrations you need. After a short scoping workshop, we send a fixed-milestone proposal broken down by phase so you can approve what goes live first and avoid open-ended billing.',
  },
  {
    question: 'How long does ERP development take?',
    answer:
      'A focused first release covering core orders, stock, and billing usually takes 8 to 14 weeks depending on data readiness and integration count. Larger multi-site builds roll out in phases so your team gains value early instead of waiting for everything at once.',
  },
  {
    question: 'Can you work with UK business hours?',
    answer:
      'Yes. Our engineering team works from Rajkot, India with regular morning and midday overlap for UK teams in London, Manchester, Birmingham, Leeds, and Bristol. We schedule weekly review calls, demos, and support handovers inside UK office hours.',
  },
  {
    question: 'Do you have an office in the UK?',
    answer:
      'No. Trayh operates from one office in Rajkot, Gujarat, India. We work directly with UK businesses under clear written contracts, documented data-handling terms, and scheduled remote collaboration rather than claiming a UK branch address.',
  },
];

const WORK_STEPS = [
  { num: '01', title: 'Discover', detail: 'Map current tools, bottlenecks, and roles.' },
  { num: '02', title: 'Design', detail: 'Approve screens, data rules, and milestones.' },
  { num: '03', title: 'Build', detail: 'Deliver working modules in clear sprints.' },
  { num: '04', title: 'Launch', detail: 'Migrate data, train staff, and go live safely.' },
  { num: '05', title: 'Support', detail: 'Fix issues fast and extend as you grow.' },
];

const COMPACT_SERVICES = [
  {
    num: '04',
    title: 'Custom software',
    detail: 'Internal portals, approvals, and API integrations.',
    href: '/services/custom-software/',
  },
  {
    num: '05',
    title: 'Web & e-commerce',
    detail: 'Next.js, GSAP, and Shopify sites built for speed.',
    href: '/services/web-development/',
  },
  {
    num: '06',
    title: 'Inventory control',
    detail: 'Batch, serial, and multi-warehouse stock tracking.',
    href: '/services/inventory-management/',
  },
  {
    num: '07',
    title: 'Brand identity',
    detail: 'Logo design, type systems, and clear visual rules.',
    href: '/services/brand-identity/',
  },
];

export default function HomePage() {
  const jsonLd = buildJsonLdGraph({
    path: '/',
    pageTitle: 'Best Software Development Company in India | Trayh',
    pageDescription:
      'Trayh builds custom ERP, business software, and fast websites in Rajkot, India for Indian and UK companies.',
    breadcrumbs: [{ name: 'Home', path: '/' }],
    includeLocalBusiness: true,
    serviceName: 'Custom ERP and software development',
    serviceDescription:
      'Custom ERP, CRM, HRMS, inventory, invoicing, e-commerce, and web development delivered from Rajkot, India.',
    faqs: HOME_FAQS,
  });

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
      <JsonLd data={jsonLd} />

      <section className="home-section home-hero py-10 lg:py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="space-y-6 lg:col-span-7">
            <p className="type-label text-[#4b4f70]">Custom ERP · Business software · Web</p>
            <h1 className="type-h1 text-[#1a1d3c] max-w-[16ch]">
              Best software development company in India
            </h1>
            <p className="max-w-[54ch] text-[18px] leading-[30px] text-[#4b4f70]">
              Systems shaped around how you work. We design and build custom ERP platforms, internal tools, and fast websites for growing teams in India and the UK.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <TrackedLink
                href="#enquiry"
                event="cta_click"
                label="hero_book_a_call"
                className="btn-primary group min-h-[48px] px-7 py-3 text-[15px] leading-[27px]"
              >
                <span>Book a call</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 [transition-timing-function:var(--ease-out)] group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </TrackedLink>
              <Link
                href="/services/"
                className="btn-secondary min-h-[48px] px-7 py-3 text-[15px] leading-[27px]"
              >
                See services
              </Link>
            </div>

            <div className="flex flex-col gap-y-1 border-t border-[#1a1d3c]/10 pt-6 text-[13px] leading-[25px] text-[#4b4f70] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-2">
              <span>Rajkot, Gujarat, India</span>
              <span aria-hidden="true" className="hidden text-[#1a1d3c]/25 sm:inline">
                ·
              </span>
              <span>Serving UK and Indian businesses</span>
              <span aria-hidden="true" className="hidden text-[#1a1d3c]/25 sm:inline">
                ·
              </span>
              <span>Fixed-milestone delivery</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <PlaceholderImage
              label="Trayh ERP workspace and interface overview"
              width={1200}
              height={900}
              note="Hero media · Keep final WebP/AVIF under 150KB"
            />
          </div>
        </div>
      </section>

      <section className="home-section py-16 lg:py-20">
        <ScrollReveal className="space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1a1d3c]/10 pb-6">
            <div className="space-y-2">
              <p className="type-label text-[#4b4f70]">Capabilities</p>
              <h2 className="type-h2 text-[#1a1d3c]">What do we build?</h2>
            </div>
            <Link
              href="/services/"
              className="btn-secondary group min-h-[42px] px-5 py-2 text-[14px] leading-[26px]"
            >
              <span>All services</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 [transition-timing-function:var(--ease-out)] group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <Link
              href="/services/erp-development/"
              className="surface-card group flex flex-col justify-between gap-6 rounded-[24px] p-6 sm:p-8 lg:col-span-7 hover:-translate-y-0.5 active:scale-[0.995]"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[12px] leading-[24px] font-medium text-[#4b4f70] tabular-nums">
                    01 · Priority service
                  </span>
                  <AsciiTexture variant="divider" />
                </div>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="type-h3 text-[#1a1d3c]">Custom ERP development</h3>
                  <ArrowUpRight
                    className="mt-1 h-5 w-5 shrink-0 text-[#4b4f70] transition-all duration-150 [transition-timing-function:var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1a1d3c]"
                    aria-hidden="true"
                  />
                </div>
                <p className="max-w-[54ch] text-[15px] leading-[27px] text-[#4b4f70]">
                  Connect sales, purchasing, inventory, production, HR, and accounts around the way your business actually operates.
                </p>
              </div>
              <PlaceholderImage
                label="Custom ERP dashboard & module screen"
                width={960}
                height={500}
                compact
              />
            </Link>

            <div className="flex flex-col gap-6 lg:col-span-5">
              <Link
                href="/services/crm-development/"
                className="surface-card group flex flex-1 flex-col justify-between gap-5 rounded-[24px] p-6 sm:p-7 hover:-translate-y-0.5 active:scale-[0.995]"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[12px] leading-[24px] font-medium text-[#4b4f70] tabular-nums">
                      02
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#4b4f70] transition-all duration-150 [transition-timing-function:var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1a1d3c]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="type-h3 text-[#1a1d3c]">CRM development</h3>
                  <p className="text-[15px] leading-[27px] text-[#4b4f70]">
                    Leads, quotes, and follow-ups tied directly to delivery schedules and invoicing without spreadsheet drift.
                  </p>
                </div>
                <p className="border-t border-[#1a1d3c]/10 pt-3 text-[13px] leading-[25px] text-[#4b4f70]">
                  Pipelines · Quotes · Handovers · Activity logs
                </p>
              </Link>

              <Link
                href="/services/hrms-hris/"
                className="surface-card group flex flex-1 flex-col justify-between gap-5 rounded-[24px] p-6 sm:p-7 hover:-translate-y-0.5 active:scale-[0.995]"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[12px] leading-[24px] font-medium text-[#4b4f70] tabular-nums">
                      03
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#4b4f70] transition-all duration-150 [transition-timing-function:var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1a1d3c]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="type-h3 text-[#1a1d3c]">HRMS and HRIS</h3>
                  <p className="text-[15px] leading-[27px] text-[#4b4f70]">
                    Attendance, leave, shift rosters, employee records, and payroll inputs organised in one calm workspace.
                  </p>
                </div>
                <p className="border-t border-[#1a1d3c]/10 pt-3 text-[13px] leading-[25px] text-[#4b4f70]">
                  Rosters · Leave · Records · Payroll exports
                </p>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 pt-2">
            {COMPACT_SERVICES.map((svc) => (
              <Link
                key={svc.href}
                href={svc.href}
                className="group flex flex-col justify-between border-t border-[#1a1d3c]/14 pt-5 pb-2 transition-colors duration-150 [transition-timing-function:var(--ease-out)] hover:border-[#1a1d3c]"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[12px] leading-[24px] font-medium text-[#4b4f70] tabular-nums">
                      {svc.num}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#4b4f70] transition-all duration-150 [transition-timing-function:var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1a1d3c]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-[20px] leading-[32px] font-medium tracking-[-0.014em] text-[#1a1d3c]">
                    {svc.title}
                  </h3>
                  <p className="text-[14px] leading-[26px] text-[#4b4f70]">{svc.detail}</p>
                </div>
              </Link>
            ))}
          </div>
        </ScrollReveal>
      </section>

      <section className="home-section py-16 lg:py-20">
        <ScrollReveal className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="space-y-6 lg:col-span-6">
            <p className="type-label text-[#4b4f70]">Custom ERP</p>
            <h2 className="type-h2 text-[#1a1d3c]">Why choose a custom ERP?</h2>
            <p className="max-w-[58ch] text-[16px] leading-[28px] text-[#4b4f70]">
              Off-the-shelf ERP products force your staff to adapt to rigid screens and charge per seat as you grow. A custom ERP models your real pricing, approval steps, stock rules, and tax workflows in one clean system you own.
            </p>

            <div className="overflow-x-auto border-y border-[#1a1d3c]/12">
              <table className="w-full min-w-[420px] border-collapse text-left text-[14px] leading-[26px]">
                <thead>
                  <tr className="border-b border-[#1a1d3c]/12 text-[#4b4f70]">
                    <th className="py-3 pr-4 font-medium">Factor</th>
                    <th className="py-3 px-4 font-medium text-[#1a1d3c]">Custom ERP</th>
                    <th className="py-3 pl-4 font-medium">Off-the-shelf</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1a1d3c]/8">
                  <tr>
                    <td className="py-3.5 pr-4 font-medium text-[#1a1d3c]">Workflow fit</td>
                    <td className="py-3.5 px-4 text-[#1a1d3c]">Built to your steps</td>
                    <td className="py-3.5 pl-4 text-[#4b4f70]">Workarounds needed</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-medium text-[#1a1d3c]">Licence fees</td>
                    <td className="py-3.5 px-4 text-[#1a1d3c]">No per-seat tax</td>
                    <td className="py-3.5 pl-4 text-[#4b4f70]">Scales with headcount</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-medium text-[#1a1d3c]">Integrations</td>
                    <td className="py-3.5 px-4 text-[#1a1d3c]">Direct API links</td>
                    <td className="py-3.5 pl-4 text-[#4b4f70]">Paid add-on tiers</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="pt-2">
              <Link
                href="/services/erp-development/"
                className="btn-primary group min-h-[48px] px-7 py-3 text-[15px] leading-[27px]"
              >
                <span>Explore ERP</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 [transition-timing-function:var(--ease-out)] group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ErpDiagram />
          </div>
        </ScrollReveal>
      </section>

      <section className="home-section py-16 lg:py-20">
        <ScrollReveal className="space-y-8">
          <div className="space-y-2">
            <p className="type-label text-[#4b4f70]">Industries</p>
            <h2 className="type-h2 text-[#1a1d3c]">Which industries do we serve?</h2>
          </div>
          <HomeIndustrySwitcher />
        </ScrollReveal>
      </section>

      <section className="home-section py-16 lg:py-20">
        <ScrollReveal className="space-y-12">
          <div className="space-y-2">
            <p className="type-label text-[#4b4f70]">Process</p>
            <h2 className="type-h2 text-[#1a1d3c]">How do we work?</h2>
          </div>

          <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 border-t border-[#1a1d3c]/14 pt-8">
            {WORK_STEPS.map((step) => (
              <li key={step.num} className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-[13px] leading-[25px] font-medium text-[#1a1d3c] tabular-nums">
                    {step.num}
                  </span>
                  <span aria-hidden="true" className="h-1 w-1 rounded-[999px] bg-[#f26522]" />
                  <span aria-hidden="true" className="h-px flex-1 bg-[#1a1d3c]/10" />
                </div>
                <h3 className="text-[20px] leading-[32px] font-medium tracking-[-0.014em] text-[#1a1d3c]">
                  {step.title}
                </h3>
                <p className="text-[14px] leading-[26px] text-[#4b4f70]">{step.detail}</p>
              </li>
            ))}
          </ol>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 pt-2">
            <article className="space-y-5">
              <PlaceholderImage
                label="Case study slot 01 — pending real client approval"
                width={960}
                height={540}
                note="Add published ERP work only once signed off by the client"
              />
              <div className="space-y-2">
                <p className="type-label text-[#4b4f70]">Real work only</p>
                <h3 className="type-h3 text-[#1a1d3c]">Manufacturing workflow case study</h3>
                <p className="max-w-[56ch] text-[15px] leading-[27px] text-[#4b4f70]">
                  We publish verified client names, project scope, and outcomes only after written permission. Ask for a private walkthrough during our scoping call.
                </p>
              </div>
            </article>

            <article className="space-y-5">
              <PlaceholderImage
                label="Case study slot 02 — pending real client approval"
                width={960}
                height={540}
                note="Add published commerce or software work only once signed off"
              />
              <div className="space-y-2">
                <p className="type-label text-[#4b4f70]">Real work only</p>
                <h3 className="type-h3 text-[#1a1d3c]">Trading and distribution case study</h3>
                <p className="max-w-[56ch] text-[15px] leading-[27px] text-[#4b4f70]">
                  No synthetic star ratings or invented savings figures appear on this website. Live demonstrations are shared directly with prospective buyers.
                </p>
              </div>
            </article>
          </div>
        </ScrollReveal>
      </section>

      <section className="home-section py-16 lg:py-20">
        <ScrollReveal className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-2">
              <p className="type-label text-[#4b4f70]">Locations</p>
              <h2 className="type-h2 text-[#1a1d3c]">Where do we work?</h2>
              <p className="text-[16px] leading-[28px] text-[#4b4f70]">
                One office in Rajkot, Gujarat, India. Remote collaboration with scheduled UK overlap hours and direct engineering access.
              </p>
            </div>

            <ul className="divide-y divide-[#1a1d3c]/10 border-y border-[#1a1d3c]/10">
              {LOCATION_ROUTES.map((loc) => (
                <li key={loc.erpHref}>
                  <Link
                    href={loc.erpHref}
                    className="group flex min-h-[48px] items-center justify-between gap-4 py-3 text-[15px] leading-[27px] transition-colors duration-150 [transition-timing-function:var(--ease-out)] hover:text-[#1a1d3c]"
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-medium text-[#1a1d3c]">{loc.city}</span>
                      <span className="text-[13px] leading-[25px] text-[#4b4f70]">
                        {loc.country}
                      </span>
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-[#4b4f70] transition-transform duration-150 [transition-timing-function:var(--ease-out)] group-hover:translate-x-1 group-hover:text-[#1a1d3c]"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-2">
              <p className="type-label text-[#4b4f70]">FAQ</p>
              <h2 className="type-h2 text-[#1a1d3c]">Questions buyers ask</h2>
            </div>
            <FaqAccordion items={HOME_FAQS} />
          </div>
        </ScrollReveal>
      </section>

      <section id="enquiry" className="home-section py-16 lg:py-20">
        <div className="surface-ink rounded-[32px] px-6 py-12 text-[#f8f0e2] sm:px-10 lg:px-12 lg:py-16">
          <div className="mb-8 overflow-hidden">
            <AsciiTexture variant="band" />
          </div>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-4 lg:col-span-5">
              <p className="text-[12px] leading-[24px] tracking-[0.04em] font-medium text-[#f8f0e2]/65">
                Start a project
              </p>
              <h2 className="type-h2 text-[#f8f0e2]">
                Tell us what slows your business down.
              </h2>
              <p className="max-w-[44ch] text-[16px] leading-[28px] text-[#f8f0e2]/80">
                Send a short summary of your team, current software, or ERP goal. We reply with honest feedback and next steps within one business day.
              </p>
            </div>
            <div className="lg:col-span-7">
              <EnquiryForm dark compact submitLabel="Send enquiry" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
