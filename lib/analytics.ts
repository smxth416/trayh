export const CONSENT_STORAGE_KEY = 'trayh_cookie_consent_v1';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  eventName: 'form_submitted' | 'phone_click' | 'email_click' | 'cta_click',
  params?: Record<string, string>
): void {
  if (typeof window === 'undefined') return;
  try {
    const consent = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (consent !== 'accepted') return;
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params ?? {});
    }
  } catch {
    // Ignore storage or analytics errors in restricted contexts
  }
}
