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

export interface IndustryTemplateProps {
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
  sectorProblems: { title: string; detail: string }[];
  modules: { name: string; detail: string }[];
  compliancePoints: { heading: string; detail: string }[];
  integrations: string[];
  faqs: FaqEntry[];
  relatedLinks: { label: string; href: string }[];
  deepSections: { heading: string; directAnswer: string; body: string }[];
}

export default function IndustryPageTemplate(props: IndustryTemplateProps) {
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

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <JsonLd data={jsonLd} />
      <Breadcrumbs items={props.breadcrumbs} className="mb-8" />

      <section className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="space-y-6 lg:col-span-7">
          <p className="type-label text-[#4b4f70]">{props.eyebrow}</p>
          <h1 className="type-h1 text-[#1a1d3c]">{props.h1}</h1>
          <p className="max-w-[60ch] text-[17px] leading-[29px] text-[#4b4f70]">{props.intro}</p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#enquiry"
              className="btn-primary group min-h-[48px] px-7 py-3 text-[15px] leading-[27px]"
            >
              <span>Book a scoping call</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 [transition-timing-function:var(--ease-out)] group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <Link
              href="/industries/"
              className="btn-secondary min-h-[48px] px-7 py-3 text-[15px] leading-[27px]"
            >
              All industries
            </Link>
          </div>
        </div>
        <div className="lg:col-span-5">
          <PlaceholderImage
            label={props.imageLabel}
            width={1000}
            height={750}
            note="WebP · Replace with real sector workflow screenshot"
          />
        </div>
      </section>

      <ArticleMeta className="mt-12" />

      <div className="mt-12 space-y-16">
        <section className="surface-panel rounded-[24px] p-6 sm:p-8">
          <p className="type-label text-[#4b4f70]">Summary</p>
          <p className="mt-3 max-w-[68ch] text-[17px] leading-[29px] text-[#1a1d3c]">
            {props.summary}
          </p>
        </section>

        <section className="space-y-6">
          <h2 className="type-h2 text-[#1a1d3c]">What slows operations down in this sector?</h2>
          <div className="grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2 border-t border-[#1a1d3c]/12 pt-6">
            {props.sectorProblems.map((item, idx) => (
              <div key={item.title} className="space-y-2 border-b border-[#1a1d3c]/8 pb-6">
                <p className="text-[12px] leading-[24px] font-medium text-[#4b4f70] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </p>
                <h3 className="type-h3 text-[#1a1d3c]">{item.title}</h3>
                <p className="text-[15px] leading-[27px] text-[#4b4f70]">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="type-h2 text-[#1a1d3c]">Which ERP and software modules fit best?</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {props.modules.map((mod) => (
              <div key={mod.name} className="surface-card rounded-[24px] p-6 space-y-2">
                <h3 className="text-[20px] leading-[32px] font-medium tracking-[-0.012em] text-[#1a1d3c]">
                  {mod.name}
                </h3>
                <p className="text-[15px] leading-[27px] text-[#4b4f70]">{mod.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {props.deepSections.map((sec) => (
          <section key={sec.heading} className="space-y-4">
            <h2 className="type-h2 text-[#1a1d3c]">{sec.heading}</h2>
            <p className="max-w-[66ch] text-[17px] leading-[29px] font-medium text-[#1a1d3c]">
              {sec.directAnswer}
            </p>
            <p className="max-w-[66ch] text-[16px] leading-[28px] text-[#4b4f70]">{sec.body}</p>
          </section>
        ))}

        <section className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="surface-outline rounded-[24px] p-6 sm:p-8 space-y-5">
            <h2 className="type-h3 text-[#1a1d3c]">Compliance and audit readiness</h2>
            <ul className="divide-y divide-[#1a1d3c]/10">
              {props.compliancePoints.map((pt) => (
                <li key={pt.heading} className="py-4 first:pt-0 last:pb-0">
                  <p className="font-medium text-[#1a1d3c]">{pt.heading}</p>
                  <p className="mt-1 text-[15px] leading-[27px] text-[#4b4f70]">{pt.detail}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="surface-panel rounded-[24px] p-6 sm:p-8 space-y-5">
            <h2 className="type-h3 text-[#1a1d3c]">Common integrations</h2>
            <p className="text-[15px] leading-[27px] text-[#4b4f70]">
              We connect new modules directly with the accounting, commerce, and floor tools your team already uses so you do not have to re-enter data by hand.
            </p>
            <ul className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2 text-[15px] leading-[27px] text-[#1a1d3c]">
              {props.integrations.map((item) => (
                <li key={item} className="border-b border-[#1a1d3c]/10 py-2">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="surface-panel rounded-[24px] p-6 sm:p-8 space-y-3">
          <p className="type-label text-[#4b4f70]">Real work only</p>
          <p className="max-w-[66ch] text-[16px] leading-[28px] text-[#1a1d3c]">
            We do not publish invented client logos, synthetic percentages, or placeholder reviews. Relevant workflow demonstrations and references can be shared during a direct scoping call once confidentiality terms are agreed.
          </p>
        </section>

        <section className="space-y-6">
          <h2 className="type-h2 text-[#1a1d3c]">Frequently asked questions</h2>
          <FaqAccordion items={props.faqs} />
        </section>

        <section className="space-y-4">
          <p className="type-label text-[#4b4f70]">Explore related pages</p>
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

        <section
          id="enquiry"
          className="surface-ink rounded-[32px] px-6 py-12 text-[#f8f0e2] sm:px-10 lg:px-12 lg:py-16"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-4 lg:col-span-5">
              <AsciiTexture variant="panel" />
              <h2 className="type-h2 text-[#f8f0e2]">Plan a system around your operations.</h2>
              <p className="text-[16px] leading-[28px] text-[#f8f0e2]/80">
                Tell us which manual process takes the most time each week and we will respond from our Rajkot office with clear options.
              </p>
            </div>
            <div className="lg:col-span-7">
              <EnquiryForm dark defaultService={props.serviceName} submitLabel="Start a conversation" />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
