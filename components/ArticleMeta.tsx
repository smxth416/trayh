import {
  AUTHOR_PROFILE,
  LAST_UPDATED_ISO,
  LAST_UPDATED_LABEL,
  REVIEWER_PROFILE,
} from '@/lib/site';

interface ArticleMetaProps {
  className?: string;
}

export default function ArticleMeta({ className = '' }: ArticleMetaProps) {
  return (
    <div
      className={`flex flex-wrap items-center gap-x-3 gap-y-2 border-y border-[#1a1d3c]/10 py-4 text-[13px] leading-[25px] text-[#4b4f70] ${className}`}
    >
      <span>
        Written by{' '}
        <a
          href={AUTHOR_PROFILE.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[#1a1d3c] underline decoration-[#1a1d3c]/30 underline-offset-4 transition-colors duration-150 hover:decoration-[#1a1d3c]"
        >
          {AUTHOR_PROFILE.name}
        </a>
      </span>
      <span aria-hidden="true" className="text-[#1a1d3c]/25">
        ·
      </span>
      <span>
        Reviewed by{' '}
        <a
          href={REVIEWER_PROFILE.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[#1a1d3c] underline decoration-[#1a1d3c]/30 underline-offset-4 transition-colors duration-150 hover:decoration-[#1a1d3c]"
        >
          {REVIEWER_PROFILE.name}
        </a>
      </span>
      <span aria-hidden="true" className="text-[#1a1d3c]/25">
        ·
      </span>
      <span className="tabular-nums">
        Last updated{' '}
        <time dateTime={LAST_UPDATED_ISO} className="font-medium text-[#1a1d3c]">
          {LAST_UPDATED_LABEL}
        </time>
      </span>
    </div>
  );
}
