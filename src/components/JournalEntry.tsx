import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { FieldNoteEntry } from '../data/fieldNotes';

function MiniIllustration({ type }: { type: FieldNoteEntry['illustration'] }) {
  switch (type) {
    case 'agents':
      return (
        <svg viewBox="0 0 84 64" className="w-20 h-16 shrink-0" aria-hidden="true">
          <rect x="4" y="4" width="76" height="56" fill="#F4F4F4" stroke="#D6D6D6" strokeWidth="1" />
          <circle cx="24" cy="22" r="7" fill="none" stroke="#171717" strokeWidth="1.2" />
          <circle cx="60" cy="22" r="7" fill="none" stroke="#D52232" strokeWidth="1.2" />
          <circle cx="42" cy="46" r="7" fill="#171717" />
          <line x1="31" y1="22" x2="53" y2="22" stroke="#D52232" strokeWidth="1" strokeDasharray="2 2" />
          <line x1="27" y1="28" x2="39" y2="40" stroke="#171717" strokeWidth="1" />
          <line x1="57" y1="28" x2="45" y2="40" stroke="#171717" strokeWidth="1" />
        </svg>
      );
    case 'retrieval':
      return (
        <svg viewBox="0 0 84 64" className="w-20 h-16 shrink-0" aria-hidden="true">
          <rect x="4" y="4" width="76" height="56" fill="#F4F4F4" stroke="#D6D6D6" strokeWidth="1" />
          <rect x="12" y="14" width="22" height="10" fill="none" stroke="#171717" strokeWidth="1" />
          <rect x="12" y="28" width="22" height="10" fill="none" stroke="#171717" strokeWidth="1" />
          <rect x="12" y="42" width="22" height="10" fill="none" stroke="#171717" strokeWidth="1" />
          <circle cx="60" cy="32" r="14" fill="none" stroke="#D52232" strokeWidth="1.2" />
          <line x1="34" y1="19" x2="48" y2="28" stroke="#D52232" strokeWidth="1" />
          <line x1="34" y1="33" x2="46" y2="33" stroke="#171717" strokeWidth="1" />
        </svg>
      );
    case 'workflows':
      return (
        <svg viewBox="0 0 84 64" className="w-20 h-16 shrink-0" aria-hidden="true">
          <rect x="4" y="4" width="76" height="56" fill="#F4F4F4" stroke="#D6D6D6" strokeWidth="1" />
          <rect x="12" y="24" width="14" height="16" fill="#171717" />
          <rect x="35" y="24" width="14" height="16" fill="none" stroke="#D52232" strokeWidth="1.3" />
          <rect x="58" y="24" width="14" height="16" fill="none" stroke="#171717" strokeWidth="1.2" />
          <line x1="26" y1="32" x2="35" y2="32" stroke="#171717" strokeWidth="1.1" />
          <line x1="49" y1="32" x2="58" y2="32" stroke="#D52232" strokeWidth="1.1" />
        </svg>
      );
    case 'architecture':
      return (
        <svg viewBox="0 0 84 64" className="w-20 h-16 shrink-0" aria-hidden="true">
          <rect x="4" y="4" width="76" height="56" fill="#F4F4F4" stroke="#D6D6D6" strokeWidth="1" />
          <rect x="14" y="12" width="56" height="40" fill="#FFFFFF" stroke="#171717" strokeWidth="1" />
          <line x1="42" y1="12" x2="42" y2="52" stroke="#D6D6D6" strokeWidth="1" />
          <line x1="14" y1="32" x2="70" y2="32" stroke="#D6D6D6" strokeWidth="1" />
          <rect x="19" y="17" width="18" height="10" fill="#D52232" />
          <rect x="47" y="37" width="18" height="10" fill="#171717" />
        </svg>
      );
    case 'systems':
    default:
      return (
        <svg viewBox="0 0 84 64" className="w-20 h-16 shrink-0" aria-hidden="true">
          <rect x="4" y="4" width="76" height="56" fill="#F4F4F4" stroke="#D6D6D6" strokeWidth="1" />
          <path d="M 14 44 Q 32 14 50 32 T 70 18" fill="none" stroke="#D52232" strokeWidth="1.3" />
          <line x1="14" y1="48" x2="70" y2="48" stroke="#171717" strokeWidth="0.9" />
          <circle cx="50" cy="32" r="3" fill="#171717" />
        </svg>
      );
  }
}

export function JournalEntry({ entry }: { entry: FieldNoteEntry }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="border-b border-[#D6D6D6] py-6 transition-colors">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        {/* Left Metadata Column */}
        <div className="lg:col-span-3 flex flex-col gap-1 font-mono text-xs text-[#666666]">
          <div className="flex items-baseline gap-2.5">
            <span className="font-medium text-[#D52232] tabular-nums">
              {entry.entryNumber}
            </span>
            <span aria-hidden="true">·</span>
            <span>{entry.date}</span>
          </div>
          <div className="font-sans text-xs text-[#171717]">
            {entry.category}{' '}
            <span aria-hidden="true" className="text-[#D6D6D6]">/</span>{' '}
            <span className="text-[#666666]">{entry.status}</span>
          </div>
        </div>

        {/* Center Content Column */}
        <div className="lg:col-span-7">
          <h3 className="font-serif text-2xl md:text-[26px] font-normal text-[#171717] leading-snug">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="text-left hover:text-[#D52232] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D52232]"
            >
              {entry.title}
            </button>
          </h3>

          <p className="mt-2 font-sans text-sm leading-relaxed text-[#666666]">
            {entry.abstract}
          </p>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="mt-3 inline-flex items-center gap-1.5 font-sans text-xs font-medium text-[#171717] editorial-link cursor-pointer"
          >
            <span>{expanded ? 'Close working note' : 'Read working note'}</span>
            {expanded ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>

          {expanded && (
            <div className="mt-4 border-t border-[#D6D6D6] pt-4 space-y-3 max-w-[64ch]">
              {entry.notes.map((paragraph, index) => (
                <p
                  key={index}
                  className="font-sans text-sm leading-[1.7] text-[#171717]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          )}
        </div>

        {/* Right Small Technical Illustration */}
        <div className="lg:col-span-2 hidden sm:flex lg:justify-end">
          <MiniIllustration type={entry.illustration} />
        </div>
      </div>
    </article>
  );
}
