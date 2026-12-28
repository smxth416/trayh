'use client';

import Link from 'next/link';
import Script from 'next/script';
import { useState, useSyncExternalStore } from 'react';
import { CONSENT_STORAGE_KEY } from '@/lib/analytics';
import { type CookieConsentValue, parseCookieConsent } from '@/lib/validation';

const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID ?? '';
const CONSENT_EVENT = 'trayh:cookie-change';

function subscribeConsent(callback: () => void): () => void {
  window.addEventListener(CONSENT_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(CONSENT_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

function getConsentSnapshot(): CookieConsentValue {
  try {
    return parseCookieConsent(window.localStorage.getItem(CONSENT_STORAGE_KEY));
  } catch {
    return null;
  }
}

function getServerConsentSnapshot(): 'ssr' {
  return 'ssr';
}

export default function CookieBanner() {
  const snapshot = useSyncExternalStore<CookieConsentValue | 'ssr'>(
    subscribeConsent,
    getConsentSnapshot,
    getServerConsentSnapshot
  );

  const choose = (value: 'accepted' | 'essential') => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
    } catch {
      // Ignore storage write failure
    }
    window.dispatchEvent(new Event(CONSENT_EVENT));
  };

  const consent = snapshot === 'ssr' ? null : snapshot;
  const showBanner = snapshot === null;

  return (
    <>
      {consent === 'accepted' && GA4_ID ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
            strategy="afterInteractive"
          />
          <Script id="trayh-ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied' });
              gtag('js', new Date());
              gtag('config', '${GA4_ID}', { anonymize_ip: true });
            `}
          </Script>
        </>
      ) : null}

      {showBanner ? (
        <aside
          aria-label="Cookie preferences"
          className="surface-elevated animate-banner-enter fixed bottom-3 left-3 right-3 z-50 mx-auto max-w-[720px] rounded-[24px] px-4 py-3 sm:bottom-4 sm:left-4 sm:right-4 sm:px-5 sm:py-3.5"
        >
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
            <p className="text-[12px] leading-[22px] text-[#4b4f70] sm:text-[13px] sm:leading-[22px]">
              Essential storage keeps this site working. Analytics load only with consent (UK PECR &amp; GDPR).{' '}
              <Link
                href="/cookies/"
                className="font-medium text-[#1a1d3c] underline underline-offset-4 transition-colors duration-150 hover:text-[#4b4f70]"
              >
                Cookie notice
              </Link>
              .
            </p>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => choose('essential')}
                className="btn-secondary min-h-[36px] px-4 py-1.5 text-[12px] leading-[20px] sm:text-[13px]"
              >
                Essential only
              </button>
              <button
                type="button"
                onClick={() => choose('accepted')}
                className="btn-primary min-h-[36px] px-4 py-1.5 text-[12px] leading-[20px] sm:text-[13px]"
              >
                Accept analytics
              </button>
            </div>
          </div>
        </aside>
      ) : null}
    </>
  );
}

export function CookiePreferencesButton() {
  const [message, setMessage] = useState<string | null>(null);

  const resetConsent = () => {
    try {
      window.localStorage.removeItem(CONSENT_STORAGE_KEY);
      window.dispatchEvent(new Event(CONSENT_EVENT));
      setMessage('Your saved cookie preference has been cleared. Use the banner below to choose again.');
    } catch {
      setMessage('Browser storage is blocked, so no cookie choice is stored.');
    }
  };

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={resetConsent}
        className="btn-secondary min-h-[44px] px-6 py-2.5 text-[14px] leading-[26px]"
      >
        Change cookie choice
      </button>
      {message ? <p className="text-[14px] leading-[26px] text-[#4b4f70]">{message}</p> : null}
    </div>
  );
}
