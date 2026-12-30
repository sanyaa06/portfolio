import { CelestialArt } from './CelestialArt';
import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Copy, Check } from 'lucide-react';
import type { ProjectVolume } from '../data/projects';
import { PublicationCover } from './PublicationCover';
import { TechnicalDiagram } from './TechnicalDiagram';
import { ScreenshotGallery } from './ScreenshotGallery';

interface ProjectCaseStudyProps {
  project: ProjectVolume;
  allProjects: ProjectVolume[];
  onBack: () => void;
  onSelectProject: (slug: string) => void;
}

export function ProjectCaseStudy({
  project,
  allProjects,
  onBack,
  onSelectProject
}: ProjectCaseStudyProps) {
  const [copiedNotice, setCopiedNotice] = useState(false);

  const currentIndex = allProjects.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : null;

  const handleCopyCitation = () => {
    const citation = `${project.romanNumeral} (${project.year}). ${project.title}: ${project.subtitle} Notes on Building Things.`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(citation).catch(() => {});
    }
    setCopiedNotice(true);
    setTimeout(() => setCopiedNotice(false), 2000);
  };

  return (
    <motion.article
      key={project.slug}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-[1240px] px-6 py-8 md:px-10 md:py-12"
    >
      {/* Top Return & Volume Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D6D6D6] pb-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 font-sans text-xs font-medium text-[#171717] hover:text-orchid transition-colors cursor-pointer py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D52232]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Return to Library</span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-[#666666]">
          <span className="text-orchid font-medium tabular-nums">
            Volume {project.volumeNumber}
          </span>
          <span aria-hidden="true">·</span>
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{project.year}</span>
        </div>
      </div>

      {/* Two-Column Editorial Introduction */}
      <header className="border-b border-[#D6D6D6] py-10 md:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="relative mx-auto w-[65%] max-w-[350px] lg:col-span-5 lg:w-[78%] py-5">
            <div className="rotate-6">
              <PublicationCover project={project} displayOnly />
            </div>
            <CelestialArt object="butterfly" className="absolute -top-5 -right-[13%] w-[31%] -rotate-12"/>
            <span aria-hidden="true" className="book-orbit"/>
          </div>
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 font-mono text-xs text-orchid">
                <span>{project.romanNumeral}</span>
                <span aria-hidden="true" className="text-[#D6D6D6]">/</span>
                <span className="text-[#666666] tabular-nums">
                  Published {project.year}
                </span>
              </div>

              <h1
                className="mt-3 font-serif text-5xl md:text-7xl font-normal tracking-tight leading-[1.03] text-[#171717]"
                style={{ textWrap: 'balance' }}
              >
                {project.title}
              </h1>

              <p className="mt-3 font-serif text-2xl md:text-[26px] italic text-[#666666] leading-snug">
                {project.subtitle}
              </p>

              <div className="mt-7 border-t border-[#D6D6D6] pt-6 max-w-[62ch]">
                <span className="font-mono text-[11px] text-orchid">
                  01 · Abstract
                </span>
                <p className="editorial-dropcap mt-3 font-sans text-[15px] md:text-base leading-[1.75] text-[#171717]">
                  {project.abstract}
                </p>
              </div>
            </div>

            {project.metrics && (
              <div className="mt-5 border-t border-silver pt-4">
                <dl className="flex flex-wrap gap-y-4">
                  {project.metrics.map(metric => (
                    <div key={metric.label} className="flex flex-col-reverse justify-end flex-1 min-w-28 px-3 first:pl-0 border-l first:border-0 border-silver">
                      <dt className="text-xs leading-snug text-iris">{metric.label}</dt>
                      <dd className="font-serif text-2xl">{metric.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 text-xs text-iris">{project.metricsCaption}</p>
              </div>
            )}
            <div className="mt-8 border-t border-[#D6D6D6] pt-5 flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-7 font-sans text-sm font-medium text-[#171717]">
                {project.githubUrl && <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border px-5 py-2 font-serif text-lg hover:shadow-md"
                >
                  <span>GitHub Repository</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>}
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-moon text-white px-5 py-2 font-serif text-lg"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={handleCopyCitation}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-normal text-[#666666] hover:text-orchid cursor-pointer transition-colors"
                >
                  {copiedNotice ? (
                    <>
                      <Check className="h-3 w-3 text-orchid" />
                      <span>Citation copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Cite monograph</span>
                    </>
                  )}
                </button>
              </div>
              {project.demoNote && project.demoUrl && (
                <p className="font-mono text-[11px] text-[#666666]">
                  {project.demoNote}
                </p>
              )}
            </div>
          </div>

        </div>
      </header>

      {/* Primary Technical Schematic */}
      <TechnicalDiagram project={project} />

      {/* Main Editorial Reading Canvas with Marginalia & Chapter Index */}
      <div className="grid grid-cols-1 gap-10 pt-4 lg:grid-cols-12">
        {/* Left Rail: Sticky Monograph Index */}
        <aside className="lg:col-span-3">
          <div className="lg:sticky lg:top-24 border-t border-[#D6D6D6] pt-4">
            <span className="font-mono text-xs text-[#666666]">Contents</span>
            <ol className="mt-3.5 space-y-2 font-sans text-xs" onClick={event => {
              const link = (event.target as Element).closest('a');
              if (!link) return;
              event.preventDefault();
              const section = document.getElementById(link.hash.slice(1));
              section?.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
              section?.setAttribute('tabindex','-1');
              section?.focus({preventScroll:true});
            }}>
              {project.sections.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className="group flex items-baseline gap-2.5 text-[#666666] hover:text-orchid transition-colors"
                  >
                    <span className="font-mono text-[11px] text-orchid tabular-nums">
                      {sec.numeral}
                    </span>
                    <span className="nav-link">{sec.title}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#tools-and-methods"
                  className="group flex items-baseline gap-2.5 text-[#666666] hover:text-orchid transition-colors"
                >
                  <span className="font-mono text-[11px] text-orchid tabular-nums">
                    10
                  </span>
                  <span className="nav-link">Tools &amp; Methods</span>
                </a>
              </li>
            </ol>
            <CelestialArt object="nova" className="hidden lg:block w-32 mt-12 opacity-75"/>
          </div>
        </aside>

        {/* Right Column: Numbered Sections + Margin Annotations */}
        <div className="lg:col-span-9 divide-y divide-[#D6D6D6]">
          {project.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="py-8 first:pt-0 scroll-mt-24"
            >
              <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
                <div className="md:col-span-8 max-w-[65ch]">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-medium text-orchid tabular-nums">
                      {section.numeral}
                    </span>
                    <h2 className="font-serif text-2xl md:text-3xl font-normal text-[#171717]">
                      {section.title}
                    </h2>
                  </div>
                  <div className="mt-4 space-y-3.5">
                    {section.paragraphs.map((para, idx) => (
                      <p
                        key={idx}
                        className="font-sans text-[15px] leading-[1.75] text-[#171717]"
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Margin Note Column */}
                <div className="md:col-span-4 md:pt-10">
                  {section.marginNote && (
                    <aside className="border-t border-[#D6D6D6] pt-3">
                      <span className="font-mono text-[11px] text-orchid">
                        Note
                      </span>
                      <p className="mt-1 font-sans text-xs leading-relaxed text-[#666666]">
                        {section.marginNote}
                      </p>
                    </aside>
                  )}
                </div>
              </div>

              {/* Render References list directly inside Section 09 */}
              {section.id === 'references-source' && (
                <div className="mt-6 border-t border-[#D6D6D6] pt-5 max-w-[65ch]">
                  <dl className="divide-y divide-[#D6D6D6]">
                    {project.references.map((ref, idx) => (
                      <div
                        key={idx}
                        className="py-3 grid grid-cols-1 gap-1 sm:grid-cols-12 sm:gap-4"
                      >
                        <dt className="sm:col-span-4 font-mono text-xs text-[#171717]">
                          {ref.label}
                        </dt>
                        <dd className="sm:col-span-8 font-sans text-sm text-[#666666]">
                          {ref.url ? (
                            <a
                              href={ref.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="editorial-link text-[#171717]"
                            >
                              <span>{ref.detail}</span>
                              <ArrowUpRight className="h-3 w-3 inline" />
                            </a>
                          ) : (
                            ref.detail
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </section>
          ))}

          {/* Tools & Methods Section */}
          <section id="tools-and-methods" className="py-8 scroll-mt-24">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-xs font-medium text-orchid tabular-nums">
                10
              </span>
              <h2 className="font-serif text-2xl md:text-3xl font-normal text-[#171717]">
                Tools &amp; Methods
              </h2>
            </div>
            <p className="mt-2 max-w-[65ch] font-sans text-sm text-[#666666]">
              Core instruments, frameworks, and analytical techniques applied in this volume.
            </p>

            <div className="mt-5 border-t border-[#171717]">
              {project.toolsAndMethods.map((row) => (
                <div
                  key={row.category}
                  className="grid grid-cols-1 gap-2 border-b border-[#D6D6D6] py-3.5 md:grid-cols-12 md:items-baseline"
                >
                  <div className="md:col-span-3 font-mono text-xs text-[#666666]">
                    {row.category}
                  </div>
                  <div className="md:col-span-4 font-serif text-lg text-[#171717]">
                    {row.item}
                  </div>
                  <div className="md:col-span-5 font-sans text-sm leading-relaxed text-[#666666]">
                    {row.purpose}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Conditional Screenshot Gallery */}
      {project.screenshots && project.screenshots.length > 0 && (
        <ScreenshotGallery screenshots={project.screenshots} />
      )}

      {/* Previous / Next Volume Footer Navigation */}
      <nav
        aria-label="Volume pagination"
        className="mt-12 border-t border-[#171717] pt-6 grid grid-cols-1 gap-6 sm:grid-cols-2"
      >
        <div>
          {prevProject ? (
            <button
              type="button"
              onClick={() => onSelectProject(prevProject.slug)}
              className="group text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D52232]"
            >
              <span className="font-mono text-xs text-[#666666]">
                ← Previous Volume
              </span>
              <div className="mt-1 font-serif text-2xl text-[#171717] group-hover:text-orchid transition-colors">
                Vol. {prevProject.volumeNumber}: {prevProject.title}
              </div>
            </button>
          ) : (
            <button
              type="button"
              onClick={onBack}
              className="group text-left cursor-pointer"
            >
              <span className="font-mono text-xs text-[#666666]">← Index</span>
              <div className="mt-1 font-serif text-2xl text-[#171717] group-hover:text-orchid transition-colors">
                Return to Complete Library
              </div>
            </button>
          )}
        </div>

        <div className="sm:text-right">
          {nextProject ? (
            <button
              type="button"
              onClick={() => onSelectProject(nextProject.slug)}
              className="group text-left sm:text-right cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D52232]"
            >
              <span className="font-mono text-xs text-[#666666]">
                Next Volume →
              </span>
              <div className="mt-1 font-serif text-2xl text-[#171717] group-hover:text-orchid transition-colors">
                Vol. {nextProject.volumeNumber}: {nextProject.title}
              </div>
            </button>
          ) : (
            <button
              type="button"
              onClick={onBack}
              className="group text-left sm:text-right cursor-pointer"
            >
              <span className="font-mono text-xs text-[#666666]">
                Library Index →
              </span>
              <div className="mt-1 font-serif text-2xl text-[#171717] group-hover:text-orchid transition-colors">
                Explore All Volumes
              </div>
            </button>
          )}
        </div>
      </nav>
    </motion.article>
  );
}
