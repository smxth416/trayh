import Link from 'next/link';
import AsciiTexture from '@/components/AsciiTexture';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60svh] max-w-[1280px] flex-col items-start justify-center px-4 py-20 sm:px-6 lg:px-8 space-y-6">
      <AsciiTexture variant="divider" />
      <h1 className="type-h1 text-[#1a1d3c]">Page not found</h1>
      <p className="max-w-[54ch] text-[17px] leading-[29px] text-[#4b4f70]">
        The page you requested may have moved or no longer exists. Explore our main services or return to the home page.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link href="/" className="btn-primary min-h-[48px] px-7 py-3 text-[15px] leading-[27px]">
          Back home
        </Link>
        <Link
          href="/services/"
          className="btn-secondary min-h-[48px] px-7 py-3 text-[15px] leading-[27px]"
        >
          Browse services
        </Link>
      </div>
    </div>
  );
}
