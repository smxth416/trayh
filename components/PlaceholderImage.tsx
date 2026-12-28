import { ImageIcon } from 'lucide-react';
import AsciiTexture from './AsciiTexture';

interface PlaceholderImageProps {
  label: string;
  width: number;
  height: number;
  note?: string;
  aspectClass?: string;
  className?: string;
  compact?: boolean;
}

export default function PlaceholderImage({
  label,
  width,
  height,
  note = 'WebP · Descriptive alt text required',
  aspectClass,
  className = '',
  compact = false,
}: PlaceholderImageProps) {
  const computedAspect = aspectClass ? aspectClass : undefined;
  return (
    <figure
      className={`blueprint-grid relative flex flex-col justify-between overflow-hidden rounded-[16px] bg-[#ede2ce]/65 shadow-[inset_0_0_0_1px_rgba(26,29,60,0.09)] ${
        compact ? 'p-4' : 'p-6'
      } ${computedAspect ?? ''} ${className}`}
      style={computedAspect ? undefined : { aspectRatio: `${width} / ${height}` }}
      aria-label={`${label} placeholder (${width} by ${height} pixels)`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-3 w-3 border-t border-l border-[#1a1d3c]/25 rounded-tl-[16px]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-3 w-3 border-b border-r border-[#1a1d3c]/25 rounded-br-[16px]"
      />

      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex min-w-0 items-center gap-2 text-[#4b4f70]">
          <ImageIcon className="h-3.5 w-3.5 shrink-0 text-[#1a1d3c]/70" aria-hidden="true" />
          <span className="truncate whitespace-nowrap text-[12px] leading-[24px] tracking-[0.02em] font-medium">
            {compact ? 'Media slot' : 'Placeholder media'}
          </span>
        </span>
        <AsciiTexture variant="corner" />
      </div>

      <div className="my-auto py-2">
        <p
          className={`${
            compact ? 'text-[14px] leading-[26px]' : 'text-[16px] leading-[28px]'
          } font-medium text-[#1a1d3c] text-balance`}
        >
          {label}
        </p>
        {!compact && note ? (
          <p className="mt-1 text-[13px] leading-[25px] text-[#4b4f70]">{note}</p>
        ) : null}
      </div>

      <figcaption className="flex items-center justify-between gap-2 border-t border-[#1a1d3c]/10 pt-2.5 text-[12px] leading-[24px] text-[#4b4f70] tabular-nums">
        <span className="whitespace-nowrap">
          {width} × {height} px
        </span>
        {!compact ? <span className="whitespace-nowrap">Fixed frame</span> : null}
      </figcaption>
    </figure>
  );
}
