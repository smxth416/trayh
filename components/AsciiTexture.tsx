interface AsciiTextureProps {
  variant?: 'divider' | 'corner' | 'panel' | 'band';
  className?: string;
}

export default function AsciiTexture({ variant = 'divider', className = '' }: AsciiTextureProps) {
  if (variant === 'corner') {
    return (
      <span
        aria-hidden="true"
        className={`ascii-texture shrink-0 flex flex-col items-end text-[10px] leading-[1.1] tracking-[0.18em] ${className}`}
      >
        <span>·:·</span>
        <span>:·:</span>
      </span>
    );
  }

  if (variant === 'panel') {
    return (
      <pre
        aria-hidden="true"
        className={`ascii-texture m-0 overflow-hidden text-[11px] leading-[1.35] whitespace-pre ${className}`}
      >
{`· : · : · : · : · : · : · : · : ·
:   ·   :   ·   :   ·   :   ·   :
· : · : · : · : · : · : · : · : ·`}
      </pre>
    );
  }

  if (variant === 'band') {
    return (
      <pre
        aria-hidden="true"
        className={`ascii-texture m-0 overflow-hidden text-[11px] leading-[1.45] whitespace-pre ${className}`}
      >
{`·:·:· ·:·:· ·:·:· ·:·:· ·:·:· ·:·:· ·:·:· ·:·:· ·:·:· ·:·:·
:· ·: :· ·: :· ·: :· ·: :· ·: :· ·: :· ·: :· ·: :· ·: :· ·:`}
      </pre>
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`ascii-texture inline-block shrink-0 text-[11px] tracking-[0.22em] ${className}`}
    >
      ·:·:·
    </span>
  );
}
