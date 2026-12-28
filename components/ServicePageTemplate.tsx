import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { BreadcrumbItem } from '@/lib/seo';
import { buildJsonLdGraph } from '@/lib/seo';
import ArticleMeta from './ArticleMeta';
import AsciiTexture from './AsciiTexture';
import Breadcrumbs from './Breadcrumbs';
import EnquiryForm from './EnquiryForm';
import FaqAccordion, { type FaqEntry } from './FaqAccordion';
import JsonLd from './JsonLd';
import PlaceholderImage from './PlaceholderImage';

export interface ContentSection {
  id: string;
  heading: string;
  directAnswer: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ComparisonRow {
  criterion: string;
  customOption: string;
  offShelfOption: string;
}

export interface ServiceTemplateProps {
  path: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  summary: string;
  breadcrumbs: BreadcrumbItem[];
  serviceName: string;
  imageLabel: string;
  problems: string[];
  features: { title: string; detail: string }[];
  process: { step: string; detail: string }[];
  stack: { layer: string; tools: string }[];
  comparisonRows: ComparisonRow[];
  comparisonHeaders: [string, string, string];
  pricingFactors: string[];
  sections?: ContentSection[];
  proofNote: string;
  faqs: FaqEntry[];
  relatedLinks: { label: string; href: string }[];
  showToc?: boolean;
}

export default function ServicePageTemplate(props: ServiceTemplateProps) {
  const jsonLd = buildJsonLdGraph({
    path: props.path,
    pageTitle: props.metaTitle,
    pageDescription: props.metaDescription,
    breadcrumbs: props.breadcrumbs,
    serviceName: props.serviceName,
    serviceDescription: props.metaDescription,
    includeTechArticle: true,
    faqs: props.faqs,
  });

  const tocItems = [
    { id: 'summary', label: 'Summary' },
    { id: 'problems', label: 'Problems this solves' },
    { id: 'features', label: 'Core modules and features' },
    { id: 'process', label: 'How delivery works' },
    { id: 'comparison', label: 'Custom vs off-the-shelf' },
    ...(props.sections?.map((s) => ({ id: s.id, label: s.heading })) ?? []),
    { id: 'pricing', label: 'What shapes the cost' },
    { id: 'faqs', label: 'Frequently asked questions' },
    { id: 'enquiry', label: 'Discuss your project' },
  ];

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <JsonLd data={jsonLd} />
      <Breadcrumbs items={props.breadcrumbs} className="mb-8" />

      <section className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="space-y-6 lg:col-span-7">
          <p className="type-label text-[#4b4f70]">{props.eyebrow}</p>
          <h1 className="type-h1 text-[#1a1d3c]">{props.h1}</h1>
          <p className="max-w-[60ch] text-[17px] leading-[29px] text-[#4b4f70]">
            {props.intro}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#enquiry"
              className="btn-primary group min-h-[48px] px-7 py-3 text-[15px] leading-[27px]"
            >
              <span>Request a scoping call</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 [transition-timing-function:var(--ease-out)] group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <Link
              href="/services/"
              className="btn-secondary min-h-[48px] px-7 py-3 text-[15px] leading-[27px]"
            >
              All services
            </Link>
          </div>
        </div>
        <div className="lg:col-span-5">
          <PlaceholderImage
            label={props.imageLabel}
            width={1000}
            height={750}
            note="WebP · Replace with approved interface or workflow photo"
          />
        </div>
      </section>

      <ArticleMeta className="mt-12" />

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className={props.showToc ? 'lg:col-span-8 space-y-16' : 'lg:col-span-12 space-y-16'}>
          <section id="summary" className="surface-panel rounded-[24px] p-6 sm:p-8">
            <p className="type-label text-[#4b4f70]">Summary</p>
            <p className="mt-3 max-w-[68ch] text-[17px] leading-[29px] text-[#1a1d3c]">
              {props.summary}
            </p>
          </section>

          <section id="problems" className="space-y-6">
            <h2 className="type-h2 text-[#1a1d3c]">What operational problems does this solve?</h2>
            <p className="max-w-[66ch] text-[16px] leading-[28px] text-[#4b4f70]">
              Teams usually speak to us after spreadsheets, email threads, and disconnected software start slowing down daily orders, stock checks, and monthly accounts.
            </p>
            <ul className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 border-t border-[#1a1d3c]/12 pt-6">
              {props.problems.map((problem, idx) => (
                <li
                  key={problem}
                  className="flex items-start gap-3 border-b border-[#1a1d3c]/8 pb-4 text-[15px] leading-[27px] text-[#1a1d3c]"
                >
                  <span className="mt-0.5 text-[12px] leading-[24px] font-medium text-[#4b4f70] tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{problem}</span>
                </li>
              ))}
            </ul>
          </section>

          <section id="features" className="space-y-6">
            <h2 className="type-h2 text-[#1a1d3c]">What modules and features are included?</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {props.features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="surface-card rounded-[24px] p-6 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[12px] leading-[24px] font-medium text-[#4b4f70] tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </p>
                    <span aria-hidden="true" className="h-1 w-1 rounded-[999px] bg-[#f26522]" />
                  </div>
                  <h3 className="type-h3 text-[#1a1d3c]">{feature.title}</h3>
                  <p className="text-[15px] leading-[27px] text-[#4b4f70]">{feature.detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="process" className="space-y-6">
            <h2 className="type-h2 text-[#1a1d3c]">How do we design, build, and roll out the system?</h2>
            <ol className="divide-y divide-[#1a1d3c]/10 border-y border-[#1a1d3c]/10">
              {props.process.map((item, idx) => (
                <li
                  key={item.step}
                  className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-12 sm:items-baseline"
                >
                  <span className="text-[13px] leading-[25px] font-medium text-[#4b4f70] sm:col-span-1 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-[20px] leading-[32px] font-medium tracking-[-0.012em] text-[#1a1d3c] sm:col-span-4">
                    {item.step}
                  </h3>
                  <p className="text-[15px] leading-[27px] text-[#4b4f70] sm:col-span-7">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section id="stack" className="space-y-6">
            <h2 className="type-h2 text-[#1a1d3c]">Which technology stack do we use?</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 border-t border-[#1a1d3c]/12 pt-6">
              {props.stack.map((row) => (
                <div key={row.layer} className="space-y-1.5 border-b border-[#1a1d3c]/8 pb-4">
                  <p className="type-label text-[#4b4f70]">{row.layer}</p>
                  <p className="text-[15px] leading-[27px] text-[#1a1d3c]">{row.tools}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="comparison" className="space-y-6">
            <h2 className="type-h2 text-[#1a1d3c]">How does a custom build compare with off-the-shelf software?</h2>
            <div className="overflow-x-auto border-y border-[#1a1d3c]/12">
              <table className="w-full min-w-[600px] border-collapse text-left text-[15px] leading-[27px]">
                <thead>
                  <tr className="border-b border-[#1a1d3c]/12 text-[#4b4f70]">
                    <th className="py-4 pr-5 font-medium text-[#1a1d3c]">
                      {props.comparisonHeaders[0]}
                    </th>
                    <th className="py-4 px-5 font-medium text-[#1a1d3c]">
                      {props.comparisonHeaders[1]}
                    </th>
                    <th className="py-4 pl-5 font-medium">
                      {props.comparisonHeaders[2]}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1a1d3c]/8">
                  {props.comparisonRows.map((row) => (
                    <tr key={row.criterion}>
                      <td className="py-4 pr-5 font-medium text-[#1a1d3c]">{row.criterion}</td>
                      <td className="py-4 px-5 text-[#1a1d3c]">{row.customOption}</td>
                      <td className="py-4 pl-5 text-[#4b4f70]">{row.offShelfOption}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {props.sections?.map((section) => (
            <section key={section.id} id={section.id} className="space-y-5">
              <h2 className="type-h2 text-[#1a1d3c]">{section.heading}</h2>
              <p className="max-w-[66ch] text-[17px] leading-[29px] font-medium text-[#1a1d3c]">
                {section.directAnswer}
              </p>
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 28)}
                  className="max-w-[66ch] text-[16px] leading-[28px] text-[#4b4f70]"
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets && section.bullets.length > 0 ? (
                <ul className="space-y-2.5 pl-5 list-disc text-[15px] leading-[27px] text-[#1a1d3c] max-w-[64ch]">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          <section id="pricing" className="space-y-6">
            <h2 className="type-h2 text-[#1a1d3c]">What factors affect project cost and timeline?</h2>
            <p className="max-w-[66ch] text-[16px] leading-[28px] text-[#4b4f70]">
              We quote fixed milestones after a short discovery workshop rather than guessing a price on the first call. These factors shape the scope most directly:
            </p>
            <ul className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 border-t border-[#1a1d3c]/12 pt-6">
              {props.pricingFactors.map((factor) => (
                <li
                  key={factor}
                  className="border-b border-[#1a1d3c]/8 pb-4 text-[15px] leading-[27px] text-[#1a1d3c]"
                >
                  {factor}
                </li>
              ))}
            </ul>
          </section>

          <section className="surface-panel rounded-[24px] p-6 sm:p-8 space-y-3">
            <p className="type-label text-[#4b4f70]">Project proof and references</p>
            <p className="max-w-[66ch] text-[16px] leading-[28px] text-[#1a1d3c]">
              {props.proofNote}
            </p>
          </section>

          <section id="faqs" className="space-y-6">
            <h2 className="type-h2 text-[#1a1d3c]">Questions buyers ask before starting</h2>
            <FaqAccordion items={props.faqs} />
          </section>

          {props.relatedLinks.length > 0 ? (
            <section className="space-y-4">
              <p className="type-label text-[#4b4f70]">Related pages</p>
              <div className="flex flex-wrap gap-3">
                {props.relatedLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="btn-secondary min-h-[42px] px-5 py-2 text-[14px] leading-[26px]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </section>
          ) : null}
        </div>

        {props.showToc ? (
          <aside className="hidden lg:block lg:col-span-4">
            <nav
              aria-label="On this page"
              className="surface-panel sticky top-[96px] rounded-[24px] p-6 space-y-4"
            >
              <div className="flex items-center justify-between gap-2 border-b border-[#1a1d3c]/10 pb-3">
                <p className="type-label text-[#4b4f70]">On this page</p>
                <AsciiTexture variant="divider" />
              </div>
              <ul className="space-y-1.5 text-[14px] leading-[26px]">
                {tocItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="block py-0.5 text-[#4b4f70] transition-colors duration-150 [transition-timing-function:var(--ease-out)] hover:text-[#1a1d3c] hover:underline underline-offset-4"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        ) : null}
      </div>

      <section
        id="enquiry"
        className="surface-ink mt-16 rounded-[32px] px-6 py-12 text-[#f8f0e2] sm:px-10 lg:px-12 lg:py-16"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-4 lg:col-span-5">
            <AsciiTexture variant="panel" />
            <h2 className="type-h2 text-[#f8f0e2]">Tell us what slows your business down.</h2>
            <p className="text-[16px] leading-[28px] text-[#f8f0e2]/80">
              Share your current software setup and goals. Our engineers in Rajkot will reply with plain-English next steps within one business day.
            </p>
          </div>
          <div className="lg:col-span-7">
            <EnquiryForm dark defaultService={props.serviceName} submitLabel="Request a quote" />
          </div>
        </div>
      </section>
    </div>
  );
}
