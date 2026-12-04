import { AUTHOR_PROFILE } from '../data/author';

export function Footer() {
  return (
    <footer className="border-t border-[#D6D6D6] bg-[#FFFFFF] text-[#171717] no-print">
      <div className="mx-auto max-w-[1240px] px-6 py-10 md:px-10 md:py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
          {/* Colophon Left */}
          <div className="md:col-span-6">
            <h2 className="font-serif text-3xl font-normal tracking-tight text-[#171717]">
              Sanya Srivastava.
            </h2>
            <p className="mt-1.5 font-serif text-base italic text-[#666666]">
              AI &amp; Software Engineering.
            </p>
          </div>

          {/* Contact Links */}
          <div className="md:col-span-6 flex flex-col md:items-end gap-3">
            <div className="flex flex-wrap items-center gap-6 font-sans text-xs font-medium text-[#171717]">
              <a
                href={`mailto:${AUTHOR_PROFILE.links.email}`}
                className="editorial-link"
              >
                Email
              </a>
              <a
                href={AUTHOR_PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link"
              >
                GitHub
              </a>
              <a
                href={AUTHOR_PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link"
              >
                LinkedIn
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] text-[#666666]">
              <span>First Edition · Issue 01</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">© 2026 {AUTHOR_PROFILE.name}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
