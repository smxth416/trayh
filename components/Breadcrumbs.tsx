import Link from 'next/link';
import type { BreadcrumbItem } from '@/lib/seo';

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export default function Breadcrumbs({ items, className = '' }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={`text-[13px] leading-[25px] text-[#4b4f70] ${className}`}>
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="inline-flex items-center gap-2">
              {idx > 0 ? (
                <span aria-hidden="true" className="text-[#1a1d3c]/25">
                  /
                </span>
              ) : null}
              {isLast ? (
                <span aria-current="page" className="text-[#1a1d3c] font-medium">
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.path}
                  className="transition-colors duration-150 hover:text-[#1a1d3c] hover:underline underline-offset-4"
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
