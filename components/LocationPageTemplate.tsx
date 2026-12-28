import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { BreadcrumbItem } from '@/lib/seo';
import { buildJsonLdGraph } from '@/lib/seo';
import { COMPANY } from '@/lib/site';
import ArticleMeta from './ArticleMeta';
import AsciiTexture from './AsciiTexture';
import Breadcrumbs from './Breadcrumbs';
import EnquiryForm from './EnquiryForm';
import FaqAccordion, { type FaqEntry } from './FaqAccordion';
import JsonLd from './JsonLd';
import PlaceholderImage from './PlaceholderImage';

export interface LocationTemplateProps {
  path: string;
  metaTitle: string;
  metaDescription: string;
  locale: 'en_GB' | 'en_IN';
  cityName: string;
  isRajkot: boolean;
  eyebrow: string;
  h1: string;
  intro: string;
  summary: string;
  breadcrumbs: BreadcrumbItem[];
  serviceName: string;
  areaServed: string[];
  imageLabel: string;
  localContextHeading: string;
  localContextParagraphs: string[];
  localProblemExample: { title: string; detail: string };
  relevantSolutions: { title: string; detail: string; href: string }[];
  workingArrangementHeading: string;
  workingFacts: { label: string; value: string }[];
  pricingFactors: string[];
  proofStatement: string;
  faqs: FaqEntry[];
  ctaHeading: string;
  ctaCopy: string;
  ctaButton: string;
  siblingCityLinks: { label: string; href: string }[];
}

export default function LocationPageTemplate(props: LocationTemplateProps) {
  const jsonLd = buildJsonLdGraph({
    path: props.path,
    pageTitle: props.metaTitle,
    pageDescription: props.metaDescription,
    breadcrumbs: props.breadcrumbs,
    includeLocalBusiness: props.isRajkot,
    serviceName: props.serviceName,
    serviceDescription: props.metaDescription,
    areaServed: props.areaServed,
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
          {!props.isRajkot ? (
            <p className="border-t border-[#1a1d3c]/10 pt-4 text-[14px] leading-[26px] text-[#4b4f70]">
              Trayh is based in Rajkot, Gujarat, India. We work remotely with {props.cityName} businesses with no UK branch office or virtual address.
            </p>
          ) : (
            <p className="border-t border-[#1a1d3c]/10 pt-4 text-[14px] leading-[26px] text-[#4b4f70]">
              Office: {COMPANY.addressLine}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#enquiry"
              className="btn-primary group min-h-[48px] px-7 py-3 text-[15px] leading-[27px]"
            >
              <span>{props.ctaButton}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 [transition-timing-function:var(--ease-out)] group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <Link
              href="/services/erp-development/"
              className="btn-secondary min-h-[48px] px-7 py-3 text-[15px] leading-[27px]"
            >
              ERP overview
            </Link>
          </div>
        </div>
        <div className="lg:col-span-5">
          <PlaceholderImage
            label={props.imageLabel}
            width={1000}
            height={750}
            note={`WebP · Replace with approved ${props.cityName} workflow or product visual`}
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

        <section className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <h2 className="type-h2 text-[#1a1d3c]">{props.localContextHeading}</h2>
            {props.localContextParagraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 32)}
                className="max-w-[66ch] text-[16px] leading-[28px] text-[#4b4f70]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="lg:col-span-5">
            <div className="surface-card rounded-[24px] p-6 sm:p-8 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="type-label text-[#4b4f70]">Example scenario</p>
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-[999px] bg-[#f26522]" />
              </div>
              <h3 className="type-h3 text-[#1a1d3c]">{props.localProblemExample.title}</h3>
              <p className="text-[15px] leading-[27px] text-[#4b4f70]">
                {props.localProblemExample.detail}
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="type-h2 text-[#1a1d3c]">
            Which solutions are most useful for {props.cityName} teams?
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {props.relevantSolutions.map((sol) => (
              <Link
                key={sol.title}
                href={sol.href}
                className="surface-card group flex flex-col justify-between rounded-[24px] p-6 hover:-translate-y-0.5 active:scale-[0.995]"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="type-h3 text-[#1a1d3c]">{sol.title}</h3>
                    <ArrowUpRight
                      className="mt-1 h-4 w-4 shrink-0 text-[#4b4f70] transition-all duration-150 [transition-timing-function:var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1a1d3c]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-[15px] leading-[27px] text-[#4b4f70]">{sol.detail}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 border-t border-[#1a1d3c]/10 pt-3 text-[14px] leading-[26px] font-medium text-[#1a1d3c]">
                  Read more
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 [transition-timing-function:var(--ease-out)] group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="type-h2 text-[#1a1d3c]">{props.workingArrangementHeading}</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#1a1d3c]/12 pt-6">
            {props.workingFacts.map((fact) => (
              <div key={fact.label} className="space-y-1.5 border-b border-[#1a1d3c]/8 pb-4">
                <p className="type-label text-[#4b4f70]">{fact.label}</p>
                <p className="text-[15px] leading-[27px] text-[#1a1d3c]">{fact.value}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="surface-outline rounded-[24px] p-6 sm:p-8 space-y-4">
            <h2 className="type-h3 text-[#1a1d3c]">
              What shapes pricing for {props.cityName} projects?
            </h2>
            <ul className="space-y-2.5 list-disc pl-5 text-[15px] leading-[27px] text-[#4b4f70]">
              {props.pricingFactors.map((factor) => (
                <li key={factor}>{factor}</li>
              ))}
            </ul>
          </div>

          <div className="surface-panel rounded-[24px] p-6 sm:p-8 space-y-4">
            <p className="type-label text-[#4b4f70]">Evidence and references</p>
            <p className="text-[16px] leading-[28px] text-[#1a1d3c]">{props.proofStatement}</p>
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="type-h2 text-[#1a1d3c]">Questions from {props.cityName} buyers</h2>
          <FaqAccordion items={props.faqs} />
        </section>

        <section className="space-y-4">
          <p className="type-label text-[#4b4f70]">Other locations and services</p>
          <div className="flex flex-wrap gap-3">
            {props.siblingCityLinks.map((link) => (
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
              <h2 className="type-h2 text-[#f8f0e2]">{props.ctaHeading}</h2>
              <p className="text-[16px] leading-[28px] text-[#f8f0e2]/80">{props.ctaCopy}</p>
            </div>
            <div className="lg:col-span-7">
              <EnquiryForm dark defaultService={props.serviceName} submitLabel={props.ctaButton} />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
