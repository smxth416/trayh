import test from 'node:test';
import assert from 'node:assert/strict';
import { buildCanonicalUrl, buildJsonLdGraph, buildPageMetadata } from './seo';

test('buildCanonicalUrl enforces HTTPS and trailing slash', () => {
  assert.equal(buildCanonicalUrl('/'), 'https://trayh.com/');
  assert.equal(buildCanonicalUrl(''), 'https://trayh.com/');
  assert.equal(buildCanonicalUrl('/about'), 'https://trayh.com/about/');
  assert.equal(buildCanonicalUrl('/erp-development/london/'), 'https://trayh.com/erp-development/london/');
  assert.equal(buildCanonicalUrl('services/erp-development'), 'https://trayh.com/services/erp-development/');
});

test('buildPageMetadata produces self-referencing canonical and capped og description', () => {
  const longDesc =
    'Custom ERP development for manufacturing, trading, and retail businesses across Rajkot and the United Kingdom. Book a free scoping call with Trayh today.';
  const meta = buildPageMetadata({
    path: '/services/erp-development',
    title: 'Custom ERP Development Company | Trayh',
    description: longDesc,
  });

  assert.equal(meta.alternates?.canonical, 'https://trayh.com/services/erp-development/');
  assert.equal((meta.openGraph?.description ?? '').length <= 130, true);
  assert.equal(meta.openGraph?.url, 'https://trayh.com/services/erp-development/');
});

test('buildJsonLdGraph includes LocalBusiness only when requested for Rajkot', () => {
  const ukGraph = buildJsonLdGraph({
    path: '/erp-development/london/',
    pageTitle: 'Custom ERP development for London businesses',
    pageDescription: 'Custom ERP solutions delivered from Rajkot for London SMEs.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'ERP development', path: '/services/erp-development/' },
      { name: 'London', path: '/erp-development/london/' },
    ],
    includeLocalBusiness: false,
    serviceName: 'Custom ERP development for London businesses',
  });

  const ukTypes = (ukGraph['@graph'] as { '@type': string }[]).map((n) => n['@type']);
  assert.equal(ukTypes.includes('Organization'), true);
  assert.equal(ukTypes.includes('BreadcrumbList'), true);
  assert.equal(ukTypes.includes('Service'), true);
  assert.equal(ukTypes.includes('LocalBusiness'), false);

  const rajkotGraph = buildJsonLdGraph({
    path: '/erp-development/rajkot/',
    pageTitle: 'Custom ERP solutions in Rajkot, Gujarat',
    pageDescription: 'Custom ERP built in Rajkot.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'ERP development', path: '/services/erp-development/' },
      { name: 'Rajkot', path: '/erp-development/rajkot/' },
    ],
    includeLocalBusiness: true,
    includeTechArticle: true,
  });

  const rajkotTypes = (rajkotGraph['@graph'] as { '@type': string }[]).map((n) => n['@type']);
  assert.equal(rajkotTypes.includes('LocalBusiness'), true);
  assert.equal(rajkotTypes.includes('TechArticle'), true);
});
