'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { LOGO_PATH, PRIMARY_NAV } from '@/lib/site';
import { trackEvent } from '@/lib/analytics';

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#f8f0e2]/88 backdrop-blur-md shadow-[0_1px_0_rgba(26,29,60,0.07)]">
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="inline-flex shrink-0 items-center overflow-hidden rounded-[999px] bg-[#1a1d3c] px-4 py-2 shadow-[0_1px_2px_rgba(26,29,60,0.16),inset_0_1px_0_rgba(248,240,226,0.12)] transition-transform duration-150 [transition-timing-function:var(--ease-out)] hover:-translate-y-0.5 active:scale-[0.98]"
          aria-label="Trayh home"
        >
          <Image
            src={LOGO_PATH}
            alt="Trayh Techcellence"
            width={1350}
            height={360}
            priority
            referrerPolicy="no-referrer"
            className="h-[24px] w-auto object-contain mix-blend-lighten"
          />
        </Link>

        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8">
          {PRIMARY_NAV.map((item) => {
            const safePath = pathname ?? '/';
            const normPath = safePath.endsWith('/') ? safePath : `${safePath}/`;
            const isActive = normPath === item.href || normPath.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative whitespace-nowrap shrink-0 py-1 text-[15px] leading-[27px] transition-colors duration-150 [transition-timing-function:var(--ease-out)] hover:text-[#1a1d3c] ${
                  isActive ? 'text-[#1a1d3c] font-medium' : 'text-[#4b4f70] font-normal'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] rounded-[999px] bg-[#1a1d3c] origin-left transition-transform duration-200 [transition-timing-function:var(--ease-out)] ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/contact/"
            onClick={() => {
              setMenuOpen(false);
              trackEvent('cta_click', { label: 'header_start_project', href: '/contact/' });
            }}
            className="btn-primary hidden sm:inline-flex min-h-[42px] px-5 py-2 text-[14px] leading-[26px]"
          >
            Start a project
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[999px] text-[#1a1d3c] shadow-[inset_0_0_0_1px_rgba(26,29,60,0.16)] transition-all duration-150 [transition-timing-function:var(--ease-out)] hover:bg-[#f2e8d7] active:scale-[0.96] md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="mobile-nav-panel"
          className="animate-drawer-enter border-t border-[#1a1d3c]/10 bg-[#f8f0e2] px-4 py-6 sm:px-6 md:hidden shadow-[0_12px_28px_-14px_rgba(26,29,60,0.16)]"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {PRIMARY_NAV.map((item) => {
              const safePath = pathname ?? '/';
              const normPath = safePath.endsWith('/') ? safePath : `${safePath}/`;
              const isActive = normPath === item.href || normPath.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex min-h-[44px] items-center rounded-[999px] px-4 text-[16px] leading-[28px] transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#f2e8d7] font-medium text-[#1a1d3c]'
                      : 'text-[#4b4f70] hover:bg-[#f2e8d7]/70 hover:text-[#1a1d3c]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-4">
              <Link
                href="/contact/"
                onClick={() => {
                  setMenuOpen(false);
                  trackEvent('cta_click', { label: 'mobile_start_project', href: '/contact/' });
                }}
                className="btn-primary w-full min-h-[48px] px-6 py-3 text-[15px] leading-[27px]"
              >
                Start a project
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
