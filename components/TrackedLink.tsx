'use client';

import Link from 'next/link';
import { trackEvent } from '@/lib/analytics';

interface TrackedLinkProps {
  href: string;
  event: 'phone_click' | 'email_click' | 'cta_click';
  label: string;
  className?: string;
  children: React.ReactNode;
  external?: boolean;
}

export default function TrackedLink({
  href,
  event,
  label,
  className = '',
  children,
  external = false,
}: TrackedLinkProps) {
  const handleClick = () => {
    trackEvent(event, { label, href });
  };

  if (external || href.startsWith('tel:') || href.startsWith('mailto:')) {
    return (
      <a
        href={href}
        onClick={handleClick}
        className={className}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} onClick={handleClick} className={className}>
      {children}
    </Link>
  );
}
