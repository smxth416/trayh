import type { Metadata } from 'next';
import {
  AUTHOR_PROFILE,
  COMPANY,
  LAST_UPDATED_ISO,
  REVIEWER_PROFILE,
  SITE_NAME,
  SITE_URL,
} from './site';

export function buildCanonicalUrl(path: string): string {
  const clean = path.trim();
  if (clean === '' || clean === '/') {
    return `${SITE_URL}/`;
  }
  const withLeadingSlash = clean.startsWith('/') ? clean : `/${clean}`;
  const withTrailingSlash = withLeadingSlash.endsWith('/')
    ? withLeadingSlash
    : `${withLeadingSlash}/`;
  return `${SITE_URL}${withTrailingSlash}`;
}

export interface PageSeoInput {
  path: string;
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  locale?: 'en_GB' | 'en_IN';
  noIndex?: boolean;
}

export function buildPageMetadata(input: PageSeoInput): Metadata {
  const canonical = buildCanonicalUrl(input.path);
  const ogTitle = input.ogTitle ?? input.title;
  const ogDescription =
    input.ogDescription ??
    (input.description.length > 130
      ? `${input.description.slice(0, 127).trimEnd()}...`
      : input.description);

  return {
    title: {
      absolute: input.title,
    },
    description: input.description,
    alternates: {
      canonical,
    },
    openGraph: {
      type: 'website',
      url: canonical,
      siteName: SITE_NAME,
      title: ogTitle,
      description: ogDescription,
      locale: input.locale ?? 'en_GB',
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: ogDescription,
    },
    robots: input.noIndex
      ? { index: false, follow: true }
      : { index: true, follow: true },
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface JsonLdOptions {
  path: string;
  pageTitle: string;
  pageDescription: string;
  breadcrumbs: BreadcrumbItem[];
  includeLocalBusiness?: boolean;
  serviceName?: string;
  serviceDescription?: string;
  areaServed?: string[];
  includeTechArticle?: boolean;
  dateModified?: string;
  faqs?: { question: string; answer: string }[];
}

export function buildJsonLdGraph(options: JsonLdOptions): Record<string, unknown> {
  const canonical = buildCanonicalUrl(options.path);
  const orgId = `${SITE_URL}/#organization`;
  const localBusinessId = `${SITE_URL}/#rajkot-office`;
  const authorId = `${SITE_URL}/#author-engineering`;
  const reviewerId = `${SITE_URL}/#reviewer-architecture`;
  const breadcrumbId = `${canonical}#breadcrumb`;

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      '@id': orgId,
      name: COMPANY.name,
      url: `${SITE_URL}/`,
      email: COMPANY.email,
      telephone: COMPANY.phoneDisplay,
      address: {
        '@type': 'PostalAddress',
        streetAddress: COMPANY.streetAddress,
        addressLocality: COMPANY.locality,
        addressRegion: COMPANY.region,
        addressCountry: COMPANY.countryCode,
      },
      sameAs: [AUTHOR_PROFILE.linkedinUrl],
    },
    {
      '@type': 'BreadcrumbList',
      '@id': breadcrumbId,
      itemListElement: options.breadcrumbs.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.name,
        item: buildCanonicalUrl(item.path),
      })),
    },
    {
      '@type': 'Person',
      '@id': authorId,
      name: AUTHOR_PROFILE.name,
      jobTitle: AUTHOR_PROFILE.role,
      sameAs: AUTHOR_PROFILE.linkedinUrl,
      worksFor: { '@id': orgId },
    },
    {
      '@type': 'Person',
      '@id': reviewerId,
      name: REVIEWER_PROFILE.name,
      jobTitle: REVIEWER_PROFILE.role,
      sameAs: REVIEWER_PROFILE.linkedinUrl,
      worksFor: { '@id': orgId },
    },
  ];

  // LocalBusiness strictly for the real Rajkot office only
  if (options.includeLocalBusiness) {
    graph.push({
      '@type': 'LocalBusiness',
      '@id': localBusinessId,
      name: COMPANY.name,
      url: `${SITE_URL}/`,
      telephone: COMPANY.phoneDisplay,
      email: COMPANY.email,
      parentOrganization: { '@id': orgId },
      address: {
        '@type': 'PostalAddress',
        streetAddress: COMPANY.streetAddress,
        addressLocality: COMPANY.locality,
        addressRegion: COMPANY.region,
        addressCountry: COMPANY.countryCode,
      },
      areaServed: ['Rajkot', 'Gujarat', 'India', 'United Kingdom'],
    });
  }

  if (options.serviceName) {
    graph.push({
      '@type': 'Service',
      '@id': `${canonical}#service`,
      name: options.serviceName,
      description: options.serviceDescription ?? options.pageDescription,
      provider: { '@id': orgId },
      areaServed: options.areaServed ?? ['India', 'United Kingdom'],
      url: canonical,
    });
  }

  if (options.includeTechArticle) {
    graph.push({
      '@type': 'TechArticle',
      '@id': `${canonical}#article`,
      headline: options.pageTitle,
      description: options.pageDescription,
      mainEntityOfPage: canonical,
      author: { '@id': authorId },
      reviewedBy: { '@id': reviewerId },
      publisher: { '@id': orgId },
      datePublished: LAST_UPDATED_ISO,
      dateModified: options.dateModified ?? LAST_UPDATED_ISO,
    });
  }

  if (options.faqs && options.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonical}#faq`,
      mainEntity: options.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
