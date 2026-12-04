import { motion } from 'motion/react';
import type { ProjectVolume } from '../data/projects';

interface PublicationCoverProps {
  project: ProjectVolume;
  onSelect?: (slug: string) => void;
  displayOnly?: boolean;
}

function CoverArtwork({ project }: { project: ProjectVolume }) {
  switch (project.slug) {
    case 'paysure':
      // Volume 01: Cream, red, and black: interconnected geometric blocks, branching structures, abstract flows
      return (
        <svg viewBox="0 0 260 220" className="w-full h-full block" aria-hidden="true">
          <path
            d="M 20 55 H 240 M 20 110 H 240 M 20 165 H 240 M 65 15 V 205 M 130 15 V 205 M 195 15 V 205"
            stroke="#D6CFC0"
            strokeWidth="0.6"
            fill="none"
          />

          <path
            d="M 42 55 H 95 V 110 H 150 M 95 55 V 32 H 188 M 150 110 V 165 H 214 M 150 110 H 208 V 72"
            stroke="#171717"
            strokeWidth="1.4"
            fill="none"
          />
          <path
            d="M 42 165 H 112 V 134 H 170"
            stroke="#D52232"
            strokeWidth="1.4"
            fill="none"
            strokeDasharray="3 3"
          />

          <rect x="26" y="39" width="32" height="32" fill="#171717" />
          <rect x="34" y="47" width="16" height="16" fill="#F7F3E9" />

          <rect x="82" y="94" width="28" height="32" fill="#D52232" />
          <rect x="136" y="94" width="28" height="32" fill="none" stroke="#171717" strokeWidth="1.5" />
          <rect x="143" y="101" width="14" height="18" fill="#171717" />

          <rect x="174" y="18" width="44" height="28" fill="#D52232" />
          <rect x="184" y="25" width="24" height="14" fill="#F7F3E9" />

          <rect x="192" y="56" width="32" height="32" fill="none" stroke="#D52232" strokeWidth="1.4" />
          <rect x="198" y="149" width="32" height="32" fill="#171717" />
          <circle cx="214" cy="165" r="5" fill="#D52232" />

          <rect x="26" y="151" width="28" height="28" fill="none" stroke="#D52232" strokeWidth="1.4" />
          <circle cx="95" cy="55" r="4" fill="#D52232" />
          <circle cx="150" cy="110" r="4" fill="#F7F3E9" stroke="#171717" strokeWidth="1.5" />
        </svg>
      );

    case 'cable-ring':
      // Volume 02: Red background with cream & black illustrations: concentric circles, curves, radial networks
      return (
        <svg viewBox="0 0 260 220" className="w-full h-full block" aria-hidden="true">
          <line x1="130" y1="12" x2="130" y2="208" stroke="#F7F3E9" strokeWidth="0.6" strokeOpacity="0.45" />
          <line x1="25" y1="110" x2="235" y2="110" stroke="#F7F3E9" strokeWidth="0.6" strokeOpacity="0.45" />
          <line x1="56" y1="36" x2="204" y2="184" stroke="#F7F3E9" strokeWidth="0.6" strokeOpacity="0.35" />
          <line x1="204" y1="36" x2="56" y2="184" stroke="#F7F3E9" strokeWidth="0.6" strokeOpacity="0.35" />

          <circle cx="130" cy="110" r="88" fill="none" stroke="#F7F3E9" strokeWidth="1.4" />
          <circle cx="130" cy="110" r="64" fill="none" stroke="#F7F3E9" strokeWidth="1" strokeDasharray="4 3" />
          <circle cx="130" cy="110" r="38" fill="none" stroke="#F7F3E9" strokeWidth="1.4" />
          <circle cx="130" cy="110" r="14" fill="#F7F3E9" />
          <circle cx="130" cy="110" r="5" fill="#D52232" />

          <path
            d="M 42 110 Q 130 28 218 110 Q 130 192 42 110 Z"
            fill="none"
            stroke="#F7F3E9"
            strokeWidth="1.1"
          />
          <polygon
            points="130,22 206,66 206,154 130,198 54,154 54,66"
            fill="none"
            stroke="#121212"
            strokeWidth="1.1"
            strokeOpacity="0.7"
          />

          <circle cx="130" cy="22" r="4.5" fill="#F7F3E9" />
          <circle cx="206" cy="66" r="4.5" fill="#F7F3E9" />
          <circle cx="206" cy="154" r="4.5" fill="#F7F3E9" />
          <circle cx="130" cy="198" r="4.5" fill="#F7F3E9" />
          <circle cx="54" cy="154" r="4.5" fill="#F7F3E9" />
          <circle cx="54" cy="66" r="4.5" fill="#F7F3E9" />

          <circle cx="168" cy="110" r="3.5" fill="#121212" />
          <circle cx="92" cy="110" r="3.5" fill="#121212" />
        </svg>
      );

    case 'opportunity-iq':
      // Volume 03: Cobalt blue background with cream and red accents: clusters of points, vector spaces, interconnected nodes
      return (
        <svg viewBox="0 0 260 220" className="w-full h-full block" aria-hidden="true">
          <line x1="28" y1="185" x2="232" y2="185" stroke="#F7F3E9" strokeWidth="0.8" strokeOpacity="0.45" />
          <line x1="36" y1="20" x2="36" y2="195" stroke="#F7F3E9" strokeWidth="0.8" strokeOpacity="0.45" />
          <line x1="36" y1="185" x2="215" y2="35" stroke="#D52232" strokeWidth="1.4" strokeDasharray="3 3" />

          <circle cx="88" cy="76" r="38" fill="none" stroke="#F7F3E9" strokeWidth="0.8" strokeOpacity="0.45" strokeDasharray="2 3" />
          <circle cx="182" cy="126" r="42" fill="none" stroke="#D52232" strokeWidth="1.2" />

          <line x1="74" y1="62" x2="108" y2="82" stroke="#F7F3E9" strokeWidth="1" />
          <line x1="74" y1="62" x2="78" y2="96" stroke="#F7F3E9" strokeWidth="1" />
          <line x1="108" y1="82" x2="78" y2="96" stroke="#F7F3E9" strokeWidth="1" />
          <line x1="108" y1="82" x2="162" y2="112" stroke="#D52232" strokeWidth="1.5" />
          <line x1="78" y1="96" x2="174" y2="146" stroke="#F7F3E9" strokeWidth="0.85" strokeOpacity="0.65" />
          <line x1="108" y1="82" x2="198" y2="108" stroke="#F7F3E9" strokeWidth="0.85" strokeOpacity="0.65" />

          <line x1="162" y1="112" x2="198" y2="108" stroke="#F7F3E9" strokeWidth="1" />
          <line x1="162" y1="112" x2="174" y2="146" stroke="#F7F3E9" strokeWidth="1" />
          <line x1="198" y1="108" x2="205" y2="138" stroke="#F7F3E9" strokeWidth="1" />
          <line x1="174" y1="146" x2="205" y2="138" stroke="#F7F3E9" strokeWidth="1" />

          <circle cx="74" cy="62" r="4" fill="#F7F3E9" />
          <circle cx="108" cy="82" r="5" fill="#D52232" />
          <circle cx="78" cy="96" r="3.5" fill="#F7F3E9" />
          <circle cx="96" cy="52" r="2.5" fill="#F7F3E9" fillOpacity="0.7" />
          <circle cx="62" cy="82" r="2.5" fill="#F7F3E9" fillOpacity="0.7" />

          <circle cx="162" cy="112" r="5" fill="#D52232" />
          <circle cx="198" cy="108" r="4" fill="#F7F3E9" />
          <circle cx="174" cy="146" r="4" fill="#F7F3E9" />
          <circle cx="205" cy="138" r="3.5" fill="#D52232" />
          <circle cx="184" cy="126" r="2.5" fill="#F7F3E9" />

          <circle cx="140" cy="46" r="2.5" fill="#F7F3E9" fillOpacity="0.55" />
          <circle cx="122" cy="154" r="2.5" fill="#F7F3E9" fillOpacity="0.55" />
          <circle cx="222" cy="68" r="2.5" fill="#D52232" />
        </svg>
      );

    case 'fieldwork':
    default:
      // Volume 04: Black background with cream and red accents: abstract computer systems, grids, structured data patterns
      return (
        <svg viewBox="0 0 260 220" className="w-full h-full block" aria-hidden="true">
          <rect x="28" y="24" width="204" height="172" fill="none" stroke="#F7F3E9" strokeWidth="1.1" />
          <line x1="28" y1="68" x2="232" y2="68" stroke="#F7F3E9" strokeWidth="0.6" strokeOpacity="0.3" />
          <line x1="28" y1="112" x2="232" y2="112" stroke="#F7F3E9" strokeWidth="0.6" strokeOpacity="0.3" />
          <line x1="28" y1="156" x2="232" y2="156" stroke="#F7F3E9" strokeWidth="0.6" strokeOpacity="0.3" />

          <line x1="96" y1="24" x2="96" y2="196" stroke="#F7F3E9" strokeWidth="0.6" strokeOpacity="0.3" />
          <line x1="164" y1="24" x2="164" y2="196" stroke="#F7F3E9" strokeWidth="0.6" strokeOpacity="0.3" />

          <rect x="38" y="34" width="48" height="24" fill="#F7F3E9" />
          <rect x="106" y="34" width="48" height="24" fill="none" stroke="#D52232" strokeWidth="1.4" />
          <line x1="114" y1="46" x2="146" y2="46" stroke="#D52232" strokeWidth="2" />
          <rect x="174" y="34" width="48" height="24" fill="#D52232" />

          <rect x="38" y="78" width="116" height="24" fill="none" stroke="#F7F3E9" strokeWidth="1.1" />
          <rect x="44" y="84" width="18" height="12" fill="#F7F3E9" />
          <rect x="68" y="84" width="32" height="12" fill="#D52232" />
          <rect x="106" y="84" width="42" height="12" fill="#F7F3E9" fillOpacity="0.35" />

          <rect x="174" y="78" width="48" height="68" fill="#F7F3E9" />
          <line x1="184" y1="94" x2="212" y2="94" stroke="#171717" strokeWidth="1.4" />
          <line x1="184" y1="106" x2="212" y2="106" stroke="#D52232" strokeWidth="1.4" />
          <line x1="184" y1="118" x2="204" y2="118" stroke="#171717" strokeWidth="1.4" />
          <line x1="184" y1="130" x2="212" y2="130" stroke="#171717" strokeWidth="1.4" />

          <rect x="38" y="122" width="48" height="24" fill="none" stroke="#F7F3E9" strokeWidth="1.1" />
          <circle cx="52" cy="134" r="4" fill="#D52232" />
          <circle cx="72" cy="134" r="4" fill="#F7F3E9" />

          <rect x="106" y="122" width="48" height="24" fill="#D52232" />
          <rect x="118" y="130" width="24" height="8" fill="#F7F3E9" />

          <rect x="38" y="166" width="184" height="20" fill="none" stroke="#D52232" strokeWidth="1.2" />
          <line x1="48" y1="176" x2="212" y2="176" stroke="#F7F3E9" strokeWidth="1" strokeDasharray="6 4" />
        </svg>
      );
  }
}

export function PublicationCover({
  project,
  onSelect,
  displayOnly = false
}: PublicationCoverProps) {
  const paletteClasses = {
    'cream-red': {
      surface: 'bg-[#F7F3E9] text-[#171717] border-[#D6D6D6]',
      spine: 'border-r border-[#DCD4C0]',
      accent: 'text-[#D52232]',
      divider: 'border-[#DCD4C0]',
      subtitle: 'text-[#4A4A4A]'
    },
    'red-cream': {
      surface: 'bg-[#D52232] text-[#F7F3E9] border-[#B21A28]',
      spine: 'border-r border-[#AE1927]',
      accent: 'text-[#F7F3E9]',
      divider: 'border-[#F7F3E9]/35',
      subtitle: 'text-[#F7F3E9]/90'
    },
    'cobalt-cream': {
      surface: 'bg-[#1B458F] text-[#F7F3E9] border-[#13336D]',
      spine: 'border-r border-[#143775]',
      accent: 'text-[#F7F3E9]',
      divider: 'border-[#F7F3E9]/30',
      subtitle: 'text-[#E3E9F5]'
    },
    'black-cream': {
      surface: 'bg-[#171717] text-[#F7F3E9] border-[#171717]',
      spine: 'border-r border-[#2E2E2E]',
      accent: 'text-[#D52232]',
      divider: 'border-[#333333]',
      subtitle: 'text-[#CCCCCC]'
    }
  }[project.palette];

  const coverContent = (
    <div
      className={`cover-paper-texture relative flex w-full flex-col text-left border ${paletteClasses.surface} aspect-[3/4.15] overflow-hidden`}
    >
      {/* Subtle vertical book-binding spine crease */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 w-3.5 ${paletteClasses.spine} opacity-75`}
      />

      {/* Cover Top Header: Volume Number & Year */}
      <div
        className={`relative z-10 flex items-center justify-between border-b ${paletteClasses.divider} pl-7 pr-5 py-3.5 font-mono text-[11px]`}
      >
        <span className="tabular-nums font-medium">
          Volume {project.volumeNumber}
        </span>
        <span className="tabular-nums opacity-85">{project.year}</span>
      </div>

      {/* Title & Subtitle */}
      <div className="relative z-10 pl-7 pr-5 pt-5 pb-3">
        <h3 className="font-serif text-3xl md:text-[32px] font-normal tracking-tight leading-[1.06]">
          {project.title}
        </h3>
        <p className={`mt-2 font-serif text-base italic leading-snug ${paletteClasses.subtitle}`}>
          {project.subtitle}
        </p>
      </div>

      {/* Original Geometric Artwork Area */}
      <div
        className={`relative z-10 flex-1 pl-6 pr-4 py-2 flex items-center justify-center ${
          displayOnly
            ? ''
            : 'transition-transform duration-300 ease-out group-hover:scale-[1.02]'
        }`}
      >
        <CoverArtwork project={project} />
      </div>

      {/* Cover Footer */}
      <div
        className={`relative z-10 border-t ${paletteClasses.divider} pl-7 pr-5 py-3.5 flex items-center justify-between gap-3`}
      >
        <span className="font-sans text-[11px] opacity-80">
          Notes on Building Things
        </span>
        <span className={`font-mono text-[11px] font-medium ${paletteClasses.accent}`}>
          {project.romanNumeral}
        </span>
      </div>
    </div>
  );

  if (displayOnly) {
    return <div className="w-full">{coverContent}</div>;
  }

  return (
    <motion.article
      className="group flex flex-col"
    >
      <button
        type="button"
        onClick={() => onSelect?.(project.slug)}
        className="w-full text-left cursor-pointer transition-shadow duration-300 group-hover:shadow-[0_18px_36px_-18px_rgba(23,23,23,0.28)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D52232]"
      >
        {coverContent}
      </button>

      {/* Quiet gallery caption underneath cover; reveals category cleanly on hover/focus without a card wrapper */}
      <div className="mt-3 flex items-baseline justify-between gap-3 border-t border-[#D6D6D6] pt-2.5">
        <span className="font-sans text-xs text-[#666666] group-hover:text-[#171717] transition-colors">
          {project.category}
        </span>
        <span className="font-mono text-[11px] text-[#D52232] opacity-80 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100 transition-opacity shrink-0">
          Read →
        </span>
      </div>

      {/* Project caption underneath the individual cover */}
      <div className="mt-3 border-t border-[#D6D6D6] pt-3">
        <span className="font-mono text-[11px] text-[#D52232]">
          {project.category}
        </span>
        <p className="mt-2 min-h-[4.5em] font-sans text-sm leading-[1.55] text-[#4A4A4A]">
          {project.abstract}
        </p>
        <div className="mt-3 flex items-center justify-between gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => event.stopPropagation()}
            className="editorial-link font-sans text-xs font-medium text-[#171717]"
          >
            GitHub ↗
          </a>
          <button
            type="button"
            onClick={() => onSelect?.(project.slug)}
            className="font-sans text-xs font-medium text-[#666666] hover:text-[#D52232] cursor-pointer"
          >
            View project →
          </button>
        </div>
      </div>
    </motion.article>
  );
}
