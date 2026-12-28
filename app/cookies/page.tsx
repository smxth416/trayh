import Breadcrumbs from '@/components/Breadcrumbs';
import { CookiePreferencesButton } from '@/components/CookieBanner';
import JsonLd from '@/components/JsonLd';
import { buildJsonLdGraph, buildPageMetadata } from '@/lib/seo';
import { COMPANY, LAST_UPDATED_LABEL } from '@/lib/site';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  path: '/cookies/',
  title: 'Cookie Notice | Trayh',
  description:
    'Understand which essential storage and optional analytics cookies trayh.com uses and update your consent choice at any time.',
});

export default function CookiesPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Cookies', path: '/cookies/' },
  ];

  const jsonLd = buildJsonLdGraph({
    path: '/cookies/',
    pageTitle: 'Cookie Notice | Trayh',
    pageDescription: 'Cookie notice and consent preferences for trayh.com.',
    breadcrumbs,
  });

  return (
    <div className="mx-auto max-w-[920px] px-4 py-10 sm:px-6 lg:px-8 lg:py-16 space-y-10">
      <JsonLd data={jsonLd} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="space-y-4">
        <p className="type-label text-[#4b4f70]">Legal · Draft for legal review before launch</p>
        <h1 className="type-h1 text-[#1a1d3c]">Cookie notice</h1>
        <p className="text-[15px] leading-[26px] text-[#4b4f70]">
          Last updated: {LAST_UPDATED_LABEL}
        </p>
      </header>

      <div className="space-y-8 text-[16px] leading-[28px] text-[#4b4f70]">
        <section className="space-y-3">
          <h2 className="type-h2 text-[#1a1d3c]">Essential storage</h2>
          <p>
            We store your cookie preference locally in your browser (<span className="font-medium text-[#1a1d3c]">trayh_cookie_consent_v1</span>) so we do not repeatedly show the consent banner after you choose. Essential storage does not track you across other websites.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="type-h2 text-[#1a1d3c]">Optional analytics (Google Analytics 4)</h2>
          <p>
            In line with UK PECR and GDPR, Google Analytics 4 loads only if you click “Accept analytics” on our banner and a measurement ID is configured for this deployment. We do not load advertising cookies or remarketing trackers.
          </p>
        </section>

        <section className="rounded-[24px] border border-[#d9cfbd] bg-[#f2e8d7] p-6 sm:p-8 space-y-4">
          <h2 className="type-h3 text-[#1a1d3c]">Manage your preference</h2>
          <p className="text-[15px] leading-[26px] text-[#4b4f70]">
            Use the button below to clear your stored choice and open the cookie banner again.
          </p>
          <CookiePreferencesButton />
        </section>

        <section className="space-y-3">
          <h2 className="type-h2 text-[#1a1d3c]">Contact</h2>
          <p>
            Questions about cookies or storage can be sent to{' '}
            <a href={COMPANY.emailHref} className="font-medium text-[#1a1d3c] underline underline-offset-4">
              {COMPANY.email}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
