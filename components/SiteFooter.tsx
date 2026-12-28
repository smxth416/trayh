import Image from 'next/image';
import Link from 'next/link';
import {
  COMPANY,
  INDUSTRY_LINKS,
  LOCATION_ROUTES,
  LOGO_PATH,
  SERVICE_LINKS,
} from '@/lib/site';
import AsciiTexture from './AsciiTexture';
import TrackedLink from './TrackedLink';

export default function SiteFooter() {
  return (
    <footer className="mt-16 px-4 pb-8 sm:px-6 lg:px-8">
      <div className="surface-ink mx-auto max-w-[1280px] rounded-[32px] px-6 py-12 text-[#f8f0e2] sm:px-10 lg:px-12 lg:py-16">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-[#f8f0e2]/12 pb-8">
          <Link
            href="/"
            aria-label="Trayh home"
            className="inline-flex items-center transition-opacity duration-150 hover:opacity-90"
          >
            <Image
              src={LOGO_PATH}
              alt="Trayh Techcellence"
              width={1350}
              height={360}
              referrerPolicy="no-referrer"
              className="h-[34px] w-auto object-contain mix-blend-lighten"
            />
          </Link>
          <AsciiTexture variant="divider" />
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-[12px] leading-[24px] tracking-[0.04em] font-medium text-[#f8f0e2]/65">
              Office
            </p>
            <address className="not-italic text-[15px] leading-[27px] text-[#f8f0e2]/90 space-y-2">
              <p className="font-medium text-[#f8f0e2]">{COMPANY.name}</p>
              <p className="max-w-[34ch]">{COMPANY.addressLine}</p>
              <p className="flex flex-wrap items-center gap-2 pt-1 tabular-nums">
                <TrackedLink
                  href={COMPANY.phoneHref}
                  event="phone_click"
                  label="footer_phone"
                  className="underline-offset-4 transition-colors duration-150 hover:underline text-[#f8f0e2]"
                >
                  {COMPANY.phoneDisplay}
                </TrackedLink>
                <span aria-hidden="true" className="text-[#f8f0e2]/40">
                  ·
                </span>
                <TrackedLink
                  href={COMPANY.emailHref}
                  event="email_click"
                  label="footer_email"
                  className="underline-offset-4 transition-colors duration-150 hover:underline text-[#f8f0e2]"
                >
                  {COMPANY.email}
                </TrackedLink>
              </p>
            </address>
            <p className="max-w-[36ch] text-[13px] leading-[25px] text-[#f8f0e2]/65">
              All engineering is delivered from our Rajkot office for clients in India and the United Kingdom.
            </p>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <p className="text-[12px] leading-[24px] tracking-[0.04em] font-medium text-[#f8f0e2]/65">
              Services
            </p>
            <ul className="space-y-1.5 text-[14px] leading-[26px]">
              {SERVICE_LINKS.slice(0, 7).map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-[#f8f0e2]/80 transition-colors duration-150 hover:text-[#f8f0e2] hover:underline underline-offset-4"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/services/"
                  className="text-[#f8f0e2] font-medium hover:underline underline-offset-4"
                >
                  View all services
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <p className="text-[12px] leading-[24px] tracking-[0.04em] font-medium text-[#f8f0e2]/65">
              Industries
            </p>
            <ul className="space-y-1.5 text-[14px] leading-[26px]">
              {INDUSTRY_LINKS.map((industry) => (
                <li key={industry.href}>
                  <Link
                    href={industry.href}
                    className="text-[#f8f0e2]/80 transition-colors duration-150 hover:text-[#f8f0e2] hover:underline underline-offset-4"
                  >
                    {industry.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <p className="text-[12px] leading-[24px] tracking-[0.04em] font-medium text-[#f8f0e2]/65">
              ERP by city
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[14px] leading-[26px]">
              {LOCATION_ROUTES.map((loc) => (
                <li key={loc.erpHref}>
                  <Link
                    href={loc.erpHref}
                    className="text-[#f8f0e2]/80 transition-colors duration-150 hover:text-[#f8f0e2] hover:underline underline-offset-4"
                  >
                    {loc.city}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="pt-3 text-[12px] leading-[24px] tracking-[0.04em] font-medium text-[#f8f0e2]/65">
              Software by city
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[14px] leading-[26px]">
              {LOCATION_ROUTES.map((loc) => (
                <li key={loc.swHref}>
                  <Link
                    href={loc.swHref}
                    className="text-[#f8f0e2]/80 transition-colors duration-150 hover:text-[#f8f0e2] hover:underline underline-offset-4"
                  >
                    {loc.city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#f8f0e2]/12 pt-6 text-[13px] leading-[25px] text-[#f8f0e2]/70">
          <p className="tabular-nums">
            © {new Date().getUTCFullYear()} {COMPANY.name}. Rajkot, Gujarat, India.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/about/" className="transition-colors duration-150 hover:text-[#f8f0e2] hover:underline underline-offset-4">
              About
            </Link>
            <Link href="/contact/" className="transition-colors duration-150 hover:text-[#f8f0e2] hover:underline underline-offset-4">
              Contact
            </Link>
            <Link href="/privacy/" className="transition-colors duration-150 hover:text-[#f8f0e2] hover:underline underline-offset-4">
              Privacy
            </Link>
            <Link href="/cookies/" className="transition-colors duration-150 hover:text-[#f8f0e2] hover:underline underline-offset-4">
              Cookies
            </Link>
            <Link href="/terms/" className="transition-colors duration-150 hover:text-[#f8f0e2] hover:underline underline-offset-4">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
