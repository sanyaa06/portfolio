import { CelestialArt } from './CelestialArt';
import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { FieldNoteEntry } from '../data/fieldNotes';

function MiniIllustration({ type }: { type: FieldNoteEntry['illustration'] }) {
  if (type === 'systems') return <CelestialArt object="butterfly" className="w-20"/>;
  const positions = {agents:'0 0', retrieval:'0 100%', workflows:'100% 0', architecture:'100% 100%'};
  return <span aria-hidden="true" className="metal-object w-20 transition-transform motion-safe:group-hover:rotate-6" style={{backgroundPosition:positions[type]}}/>;
}

export function JournalEntry({ entry }: { entry: FieldNoteEntry }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="group border-b border-silver py-6 transition-colors">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        {/* Left Metadata Column */}
        <div className="lg:col-span-3 flex flex-col gap-1 font-mono text-xs text-[#666666]">
          <div className="flex items-baseline gap-2.5">
            <span className="font-medium text-orchid tabular-nums">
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
              className="text-left hover:text-orchid transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D52232]"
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
            <div className="mt-4 border-t border-silver pt-4 space-y-3 max-w-[64ch]">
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
        <div className="lg:col-span-2 flex lg:justify-end">
          <MiniIllustration type={entry.illustration} />
        </div>
      </div>
    </article>
  );
}
