import { Plus } from 'lucide-react';

export interface FaqEntry {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqEntry[];
  className?: string;
}

export default function FaqAccordion({ items, className = '' }: FaqAccordionProps) {
  return (
    <div className={`divide-y divide-[#1a1d3c]/10 border-y border-[#1a1d3c]/10 ${className}`}>
      {items.map((item) => (
        <details key={item.question} className="group py-4 md:py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-[16px] px-2 py-1.5 -mx-2 text-left text-[17px] md:text-[18px] leading-[29px] md:leading-[30px] font-medium tracking-[-0.01em] text-[#1a1d3c] transition-colors duration-150 [transition-timing-function:var(--ease-out)] hover:bg-[#f2e8d7]/65">
            <span>{item.question}</span>
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[999px] text-[#1a1d3c] shadow-[inset_0_0_0_1px_rgba(26,29,60,0.16)] transition-all duration-150 [transition-timing-function:var(--ease-out)] group-hover:shadow-[inset_0_0_0_1px_rgba(26,29,60,0.34)] group-open:bg-[#1a1d3c] group-open:text-[#f8f0e2]">
              <Plus
                className="faq-icon h-4 w-4 transition-transform duration-200 [transition-timing-function:var(--ease-out)]"
                aria-hidden="true"
              />
            </span>
          </summary>
          <div className="pt-3 pr-10 md:pr-14 text-[16px] leading-[28px] text-[#4b4f70]">
            <p className="max-w-[66ch]">{item.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
