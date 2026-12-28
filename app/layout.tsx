import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import CookieBanner from '@/components/CookieBanner';
import SmoothScrollProvider from '@/components/SmoothScrollProvider';
import { SITE_NAME, SITE_URL } from '@/lib/site';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Best Software Development Company in India | Trayh',
    template: '%s | Trayh',
  },
  description:
    'Trayh builds custom ERP, business software, and fast websites in Rajkot, India for Indian and UK companies. Book a clear scoping call today.',
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: 'Best Software Development Company in India | Trayh',
    description:
      'Custom ERP, business systems, and web development from Rajkot, India for Indian and UK businesses.',
    url: `${SITE_URL}/`,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Software Development Company in India | Trayh',
    description:
      'Custom ERP, business systems, and web development from Rajkot, India for Indian and UK businesses.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#f8f0e2] font-sans text-[#1a1d3c] antialiased selection:bg-[#1a1d3c] selection:text-[#f8f0e2]"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-[999px] focus:bg-[#1a1d3c] focus:px-5 focus:py-2.5 focus:text-[14px] focus:font-medium focus:text-[#f8f0e2]"
        >
          Skip to main content
        </a>
        <SmoothScrollProvider>
          <SiteHeader />
          <main id="main-content">{children}</main>
          <SiteFooter />
          <CookieBanner />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
