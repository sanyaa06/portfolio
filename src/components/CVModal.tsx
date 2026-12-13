import { useEffect, useRef } from 'react';
import { X, Download, Printer } from 'lucide-react';
import { AUTHOR_PROFILE, CV_DOCUMENTS } from '../data/author';

interface CVModalProps {
  isOpen: boolean;
  track: 'ai' | 'swe';
  onChangeTrack: (track: 'ai' | 'swe') => void;
  onClose: () => void;
}

export function CVModal({ isOpen, track, onChangeTrack, onClose }: CVModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    const dialog = dialogRef.current;
    const focusableSelector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

    dialog?.querySelector<HTMLElement>(focusableSelector)?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab' || !dialog) return;

      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(focusableSelector));
      const first = focusable[0];
      const last = focusable.at(-1);
      if (!first || !last) return;

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const doc = CV_DOCUMENTS[track];

  const handleDownloadText = () => {
    const lines = [
      AUTHOR_PROFILE.name.toUpperCase(),
      doc.title,
      `${AUTHOR_PROFILE.links.email} | ${AUTHOR_PROFILE.links.github} | ${AUTHOR_PROFILE.links.linkedin}`,
      '',
      'SUMMARY',
      doc.focusSummary,
      '',
      'EDUCATION',
      `${doc.education.degree}, ${doc.education.institution} (${doc.education.period})`,
      `Coursework: ${doc.education.coursework.join(', ')}`,
      '',
      'EXPERIENCE',
      ...doc.experience.flatMap((exp) => [
        `${exp.role}, ${exp.organization} (${exp.period})`,
        ...exp.highlights.map((h) => `  - ${h}`)
      ]),
      '',
      'SELECTED WORK',
      ...doc.selectedProjects.flatMap((proj) => [
        `${proj.title} [${proj.domain}]`,
        ...proj.highlights.map((h) => `  - ${h}`)
      ]),
      '',
      'TECHNICAL FOCUS',
      ...doc.technicalFocus.map((row) => `${row.label}: ${row.items}`)
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Sanya_Srivastava_${track === 'ai' ? 'AI_Engineering' : 'Software_Engineering'}_CV.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-[#121212]/70 p-4 md:p-8 flex items-start justify-center"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="relative w-full max-w-[860px] border border-[#171717] bg-[#FFFFFF] text-[#171717] p-6 md:p-10 my-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D6D6D6] pb-4 no-print">
          <div className="flex items-center border border-[#D6D6D6] bg-[#F4F4F4]">
            <button
              type="button"
              onClick={() => onChangeTrack('ai')}
              className={`px-4 py-2 font-sans text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                track === 'ai'
                  ? 'bg-[#171717] text-[#FFFFFF]'
                  : 'bg-transparent text-[#171717] hover:text-[#D52232]'
              }`}
            >
              AI Engineering CV
            </button>
            <button
              type="button"
              onClick={() => onChangeTrack('swe')}
              className={`px-4 py-2 font-sans text-xs font-medium transition-colors cursor-pointer whitespace-nowrap border-l border-[#D6D6D6] ${
                track === 'swe'
                  ? 'bg-[#171717] text-[#FFFFFF]'
                  : 'bg-transparent text-[#171717] hover:text-[#D52232]'
              }`}
            >
              Software Engineering CV
            </button>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => window.print()}
              className="editorial-link font-sans text-xs font-medium text-[#171717] cursor-pointer whitespace-nowrap"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / PDF</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadText}
              className="editorial-link font-sans text-xs font-medium text-[#D52232] border-b-[#D52232] cursor-pointer whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download</span>
            </button>
            <button
              type="button"
              aria-label="Close Curriculum Vitae"
              onClick={onClose}
              className="inline-flex items-center justify-center border border-[#D6D6D6] p-1.5 text-[#171717] hover:border-[#D52232] hover:text-[#D52232] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable CV Sheet */}
        <div className="pt-7 space-y-6">
          <header className="border-b border-[#171717] pb-5">
            <span className="font-mono text-xs text-[#D52232]">
              {doc.title}
            </span>
            <h2
              id="cv-modal-title"
              className="mt-1.5 font-serif text-4xl font-normal text-[#171717]"
            >
              {AUTHOR_PROFILE.name}
            </h2>
            <p className="mt-1 font-serif text-lg italic text-[#666666]">
              {doc.subtitle}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[#666666]">
              <span>{AUTHOR_PROFILE.links.email}</span>
              <span aria-hidden="true">·</span>
              <span>{AUTHOR_PROFILE.links.github.replace('https://', '')}</span>
              <span aria-hidden="true">·</span>
              <span>{AUTHOR_PROFILE.links.linkedin.replace('https://', '')}</span>
            </div>
          </header>

          <section>
            <h3 className="font-mono text-xs text-[#D52232]">01 · Profile</h3>
            <p className="mt-2 font-sans text-sm leading-relaxed text-[#171717]">
              {doc.focusSummary}
            </p>
          </section>

          <section className="border-t border-[#D6D6D6] pt-5">
            <h3 className="font-mono text-xs text-[#D52232]">02 · Education</h3>
            <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2">
              <div className="font-serif text-xl text-[#171717]">
                {doc.education.degree}
              </div>
              <div className="font-mono text-xs text-[#666666] tabular-nums">
                {doc.education.period}
              </div>
            </div>
            <div className="font-sans text-sm text-[#666666]">
              {doc.education.institution}
            </div>
            <div className="mt-2 font-mono text-xs text-[#666666]">
              Coursework: {doc.education.coursework.join(' · ')}
            </div>
          </section>

          <section className="border-t border-[#D6D6D6] pt-5">
            <h3 className="font-mono text-xs text-[#D52232]">03 · Experience</h3>
            <div className="mt-2.5 space-y-4">
              {doc.experience.map((exp, idx) => (
                <div key={idx}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="font-serif text-xl text-[#171717]">
                      {exp.role}
                      <span className="italic text-[#666666]">
                        , {exp.organization}
                      </span>
                    </div>
                    <div className="font-mono text-xs text-[#666666] tabular-nums">
                      {exp.period}
                    </div>
                  </div>
                  <ul className="mt-2 list-disc pl-5 space-y-1 font-sans text-sm leading-relaxed text-[#171717]">
                    {exp.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="border-t border-[#D6D6D6] pt-5">
            <h3 className="font-mono text-xs text-[#D52232]">
              04 · Selected Monographs
            </h3>
            <div className="mt-2.5 space-y-4">
              {doc.selectedProjects.map((proj, idx) => (
                <div key={idx}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="font-serif text-lg font-medium text-[#171717]">
                      {proj.title}
                    </div>
                    <div className="font-mono text-xs text-[#666666]">
                      {proj.domain}
                    </div>
                  </div>
                  <ul className="mt-1.5 list-disc pl-5 space-y-1 font-sans text-sm leading-relaxed text-[#171717]">
                    {proj.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="border-t border-[#D6D6D6] pt-5">
            <h3 className="font-mono text-xs text-[#D52232]">
              05 · Technical Focus
            </h3>
            <div className="mt-2.5 divide-y divide-[#D6D6D6] border-t border-[#D6D6D6]">
              {doc.technicalFocus.map((row) => (
                <div
                  key={row.label}
                  className="py-2.5 grid grid-cols-1 gap-1 sm:grid-cols-12"
                >
                  <span className="sm:col-span-3 font-mono text-xs text-[#666666]">
                    {row.label}
                  </span>
                  <span className="sm:col-span-9 font-sans text-sm text-[#171717]">
                    {row.items}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
