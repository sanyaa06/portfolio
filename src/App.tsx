import { ExhibitionPlate } from './components/ExhibitionPlate';
import { Playground } from './components/Playground';
import { useEffect, useState } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, FileText } from 'lucide-react';
import { PROJECT_VOLUMES } from './data/projects';
import { FIELD_NOTES } from './data/fieldNotes';
import { AUTHOR_PROFILE } from './data/author';
import { Navigation } from './components/Navigation';
import { EditorialHeading } from './components/EditorialHeading';
import { HeroArtwork } from './components/HeroArtwork';
import { PublicationCover } from './components/PublicationCover';
import { ProjectCaseStudy } from './components/ProjectCaseStudy';
import { JournalEntry } from './components/JournalEntry';
import { CVModal } from './components/CVModal';
import { Footer } from './components/Footer';
import { OpeningSequence } from './components/OpeningSequence';

function parseSlugFromHash(): string | null {
  const hash = window.location.hash;
  if (hash.startsWith('#/volume/')) {
    const slug = hash.replace('#/volume/', '').trim();
    if (PROJECT_VOLUMES.some((p) => p.slug === slug)) {
      return slug;
    }
  }
  return null;
}

export default function App() {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(() =>
    typeof window !== 'undefined' ? parseSlugFromHash() : null
  );
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [cvTrack, setCvTrack] = useState<'ai' | 'swe'>('ai');

  useEffect(() => {
    const onHashChange = () => {
      const slug = parseSlugFromHash();
      setSelectedSlug(slug);
      if (slug) {
        window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectProject = (slug: string) => {
    window.location.hash = `#/volume/${slug}`;
    setSelectedSlug(slug);
    window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };

  const handleNavigateHome = (sectionId?: string) => {
    if (selectedSlug) {
      window.location.hash = '';
      setSelectedSlug(null);
      if (sectionId && sectionId !== 'top') {
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
        }, 120);
      } else {
        window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      }
      return;
    }

    if (!sectionId || sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }
  };

  const handleOpenCV = (track: 'ai' | 'swe' = 'ai') => {
    setCvTrack(track);
    setCvModalOpen(true);
  };

  const activeProject = selectedSlug
    ? PROJECT_VOLUMES.find((p) => p.slug === selectedSlug) ?? null
    : null;

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#171717]">
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[60] -translate-y-24 bg-[#171717] px-4 py-2 font-sans text-sm font-medium text-[#FFFFFF] transition-transform focus:translate-y-0 focus:outline-2 focus:outline-offset-2 focus:outline-[#D52232]"
        >
          Skip to main content
        </a>
        <Navigation
          activeView={activeProject ? 'project' : 'home'}
          onNavigateHome={handleNavigateHome}
          onOpenCV={handleOpenCV}
        />

        <main id="main-content" tabIndex={-1} className="flex-1">
          <AnimatePresence mode="wait">
            {activeProject ? (
              <ProjectCaseStudy
                key={activeProject.slug}
                project={activeProject}
                allProjects={PROJECT_VOLUMES}
                onBack={() => handleNavigateHome('selected-work')}
                onSelectProject={handleSelectProject}
              />
            ) : (
              <motion.div
                key="home"
                initial={false}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
              >
                {/* HERO SECTION: Exhibition plate and author introduction */}
                <OpeningSequence
                  portfolio={
                    <section
                      aria-labelledby="hero-headline"
                      className="mx-auto max-w-[1550px] px-[5vw] pb-12 md:pb-16"
                    >
                      <ExhibitionPlate />
                      <div className="grid grid-cols-1 gap-10 border-t border-silver pt-8 lg:grid-cols-12 lg:items-center">
                        {/* Left Column: Editorial Typography */}
                        <div className="lg:col-span-7 lg:min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                              <p className="font-mono text-xs text-[#D52232]">
                                AI &amp; Software Engineering
                              </p>
                              <p className="inline-flex items-center gap-2 font-mono text-[11px] text-[#666666]">
                                <span className="h-1.5 w-1.5 rounded-full bg-orchid" aria-hidden="true" />
                                Open to internships
                              </p>
                            </div>

                            <h2 className="mt-5 font-serif text-4xl tracking-tight md:text-5xl">
                              Hi, I'm Sanya. I like building things.
                            </h2>
                            <p className="mt-5 max-w-[42ch] font-serif text-2xl md:text-[27px] italic leading-[1.3] text-[#666666]">
                              AI &amp; Software Engineering.
                            </p>

                            <div className="mt-7 border-t border-[#D6D6D6] pt-6 max-w-[56ch]">
                              <p className="font-sans text-[15px] md:text-base leading-[1.7] text-[#171717]">
                                I'm an Information Technology student at Manipal Institute of Technology, Bengaluru, interested in AI, backend engineering and building software that solves practical problems. I enjoy exploring how systems work and turning ideas into working applications.
                              </p>
                            </div>
                          </div>

                          {/* Recruiter-facing links */}
                          <div className="mt-8 pt-5 border-t border-[#D6D6D6] flex flex-wrap items-center gap-x-7 gap-y-3 font-sans text-sm font-medium text-[#171717]">
                            <button
                              type="button"
                              onClick={() => handleNavigateHome('selected-work')}
                              className="editorial-link cursor-pointer whitespace-nowrap"
                            >
                              Projects ↓
                            </button>
                            <a
                              href={AUTHOR_PROFILE.links.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="editorial-link whitespace-nowrap"
                            >
                              GitHub
                            </a>
                            <a
                              href={AUTHOR_PROFILE.links.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="editorial-link whitespace-nowrap"
                            >
                              LinkedIn
                            </a>
                            <button
                              type="button"
                              onClick={() => handleOpenCV('ai')}
                              className="editorial-link cursor-pointer whitespace-nowrap"
                            >
                              Resume
                            </button>
                          </div>
                        </div>

                        {/* Shuffling publication stack */}
                        <div className="lg:col-span-5 lg:min-w-0 flex flex-col justify-center isolate">
                          <HeroArtwork />
                        </div>
                      </div>

                      {/* Publication Index Strip below Hero Split */}
                      <div className="mt-12 border-t border-b border-[#D6D6D6] py-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {PROJECT_VOLUMES.map((vol) => (
                          <button
                            key={vol.slug}
                            type="button"
                            onClick={() => handleSelectProject(vol.slug)}
                            className="group flex items-baseline justify-between gap-3 text-left cursor-pointer py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D52232]"
                          >
                            <div>
                              <span className="font-mono text-[11px] text-[#D52232] tabular-nums">
                                {vol.romanNumeral}
                              </span>
                              <span className="ml-2.5 font-serif text-lg text-[#171717] group-hover:text-[#D52232] transition-colors">
                                {vol.title}
                              </span>
                            </div>
                            <span className="font-mono text-[11px] text-[#666666] tabular-nums shrink-0">
                              {vol.year} →
                            </span>
                          </button>
                        ))}
                      </div>
                    </section>
                  }
                />

                {/* SECTION I: SELECTED WORK, THE LIBRARY */}
                <section
                  id="selected-work"
                  aria-labelledby="library-heading"
                  className="mx-auto max-w-[1240px] px-6 py-12 md:px-10 md:py-16 scroll-mt-16"
                >
                  <EditorialHeading
                    chapter="Selected Projects"
                    title="Notes on Building Things"
                    subtitle="A selection of projects in AI, software engineering, and mathematical optimization."
                    annotation="Four projects"
                  />

                  <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
                    {PROJECT_VOLUMES.map((project) => (
                      <PublicationCover
                        key={project.slug}
                        project={project}
                        onSelect={handleSelectProject}
                      />
                    ))}
                  </div>
                </section>

                {/* SECTION II: FIELD NOTES */}
                <section
                  id="field-notes"
                  aria-labelledby="notes-heading"
                  className="mx-auto max-w-[1240px] px-6 py-12 md:px-10 md:py-16 scroll-mt-16"
                >
                  <EditorialHeading
                    chapter="Field Notes"
                    title="Working Notes"
                    subtitle="Short observations and ideas from coursework, reading, and experiments."
                    annotation="Recent notes"
                  />

                  <div className="mt-4 border-t border-[#171717]">
                    {FIELD_NOTES.map((entry) => (
                      <JournalEntry key={entry.id} entry={entry} />
                    ))}
                  </div>
                </section>

                <Playground />

                {/* SECTION III: ABOUT THE AUTHOR & CV (Contrasting Charcoal Editorial Section) */}
                <section
                  id="about"
                  aria-labelledby="about-heading"
                  className="bg-[#121212] text-[#FFFFFF] py-14 md:py-20 scroll-mt-16"
                >
                  <div className="mx-auto max-w-[1240px] px-6 md:px-10">
                    <EditorialHeading
                      chapter="About"
                      title="Hi, I'm Sanya."
                      subtitle={AUTHOR_PROFILE.role}
                      annotation="Background & skills"
                      dark
                    />

                    {/* Biography & Interests */}
                    <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
                      <div className="lg:col-span-6 space-y-5 max-w-[60ch]">
                        <p className="font-sans text-[15px] leading-[1.78] text-[#E5E5E5]">
                          I'm an Information Technology undergraduate at Manipal Institute of Technology, Bengaluru.
                        </p>
                        <p className="font-sans text-[15px] leading-[1.78] text-[#E5E5E5]">
                          I'm particularly interested in artificial intelligence, backend engineering and software reliability. I enjoy working on projects that challenge me to learn something new, whether that's designing a reliable payment system, experimenting with AI agents or solving an optimization problem.
                        </p>
                        <p className="font-sans text-[15px] leading-[1.78] text-[#E5E5E5]">
                          I like understanding how things work beyond the surface and exploring the engineering decisions that make software reliable and useful.
                        </p>
                        <p className="font-sans text-[15px] leading-[1.78] text-[#E5E5E5]">
                          Outside of technology, I enjoy playing basketball and reading books.
                        </p>
                        <p className="font-sans text-[15px] leading-[1.78] text-[#E5E5E5]">
                          I'm currently looking for internship opportunities where I can contribute to meaningful projects, learn from experienced engineers and grow as a developer.
                        </p>
                      </div>

                      <div className="lg:col-span-5 lg:col-start-8 border-t border-[#2E2E2E] pt-5 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
                        <h3 className="font-mono text-xs text-[#FF5964]">
                          Education
                        </h3>
                        <div className="mt-3 border-t border-b border-[#2E2E2E] py-4">
                          <div className="font-serif text-xl text-[#FFFFFF]">
                            Bachelor of Technology in Information Technology
                          </div>
                          <div className="mt-1 font-sans text-sm text-[#CCCCCC]">
                            Manipal Institute of Technology, Bengaluru
                          </div>
                          <div className="mt-2 font-mono text-xs text-[#A3A3A3]">
                            2024 to 2028 · Expected graduation: 2028
                          </div>
                        </div>

                        <h3 className="mt-7 font-mono text-xs text-[#FF5964]">
                          Technical Interests
                        </h3>
                        <ul className="mt-4 divide-y divide-[#2E2E2E] border-t border-b border-[#2E2E2E]">
                          {AUTHOR_PROFILE.interests.map((interest, idx) => (
                            <li
                              key={interest}
                              className="py-2.5 flex items-baseline justify-between gap-4"
                            >
                              <span className="font-serif text-xl text-[#FFFFFF]">
                                {interest}
                              </span>
                              <span className="font-mono text-[11px] text-[#8C8C8C] tabular-nums">
                                0{idx + 1}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Concise Experience Timeline */}
                    <div id="experience" className="mt-12 border-t border-[#2E2E2E] pt-10 scroll-mt-24">
                      <h3 className="font-mono text-xs text-[#FF5964]">
                        Experience
                      </h3>

                      <div className="mt-4 divide-y divide-[#2E2E2E] border-t border-[#2E2E2E]">
                        {AUTHOR_PROFILE.timeline.map((item) => (
                          <div
                            key={item.period + item.role}
                            className="py-6 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start"
                          >
                            <div className="lg:col-span-3 font-mono text-xs text-[#A3A3A3] tabular-nums">
                              {item.period}
                            </div>
                            <div className="lg:col-span-4">
                              <div className="font-serif text-2xl text-[#FFFFFF]">
                                {item.role}
                              </div>
                              <div className="mt-0.5 font-serif text-base text-[#FFFFFF]">
                                {item.context}
                              </div>
                              {item.location && (
                                <div className="mt-1 font-sans text-xs text-[#8C8C8C]">
                                  {item.location}
                                </div>
                              )}
                              {item.technologies && (
                                <div className="mt-4 max-w-[32ch] font-mono text-[10px] leading-relaxed text-[#A3A3A3]">
                                  {item.technologies}
                                </div>
                              )}
                            </div>
                            <div className="lg:col-span-5">
                              <p className="font-sans text-sm leading-relaxed text-[#CCCCCC]">
                                {item.summary}
                              </p>
                              {item.achievements && (
                                <div className="mt-4 grid grid-cols-2 gap-4 border-t border-[#2E2E2E] pt-4">
                                  <div>
                                    <div className="font-serif text-2xl text-[#FFFFFF]">44 seconds</div>
                                    <p className="mt-1 font-sans text-xs leading-relaxed text-[#A3A3A3]">
                                      Batch processing time
                                    </p>
                                  </div>
                                  <div>
                                    <div className="font-serif text-2xl text-[#FFFFFF]">97.6%</div>
                                    <p className="mt-1 font-sans text-xs leading-relaxed text-[#A3A3A3]">
                                      Reported extraction recall across 41 records
                                    </p>
                                  </div>
                                </div>
                              )}
                              {item.projectSlug && (
                                <button
                                  type="button"
                                  onClick={() => handleSelectProject(item.projectSlug!)}
                                  className="mt-4 inline-flex items-center gap-1 border-b border-[#666666] pb-1 font-sans text-xs font-medium text-[#FFFFFF] hover:border-[#FF5964] hover:text-[#FF5964] transition-colors cursor-pointer"
                                >
                                  View project case study
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CV & Direct Correspondence Section */}
                    <div
                      id="cv-section"
                      className="mt-12 border-t border-[#2E2E2E] pt-10 scroll-mt-24"
                    >
                      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                        <div className="lg:col-span-6">
                          <span className="font-mono text-xs text-[#FF5964]">
                            Curriculum Vitae &amp; Correspondence
                          </span>
                          <h3 className="mt-2 font-serif text-3xl md:text-4xl font-normal text-[#FFFFFF]">
                            Resumes &amp; Direct Links
                          </h3>
                          <p className="mt-2 font-sans text-sm leading-relaxed text-[#A3A3A3] max-w-[48ch]">
                            Two tailored editions are maintained for engineering and applied research roles, viewable in full or downloadable as clean documents.
                          </p>
                        </div>

                        <div className="lg:col-span-5 lg:col-start-8 flex flex-col gap-5">
                          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 font-sans text-sm font-medium text-[#FFFFFF]">
                            <button
                              type="button"
                              onClick={() => handleOpenCV('ai')}
                              className="inline-flex items-center gap-2 border-b border-[#FF5964] pb-1 text-[#FFFFFF] hover:text-[#FF5964] transition-colors cursor-pointer whitespace-nowrap"
                            >
                              <FileText className="h-3.5 w-3.5 text-[#FF5964]" />
                              <span>AI Engineering CV</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleOpenCV('swe')}
                              className="inline-flex items-center gap-2 border-b border-[#666666] pb-1 text-[#FFFFFF] hover:text-[#FF5964] hover:border-[#FF5964] transition-colors cursor-pointer whitespace-nowrap"
                            >
                              <FileText className="h-3.5 w-3.5" />
                              <span>Software Engineering CV</span>
                            </button>
                          </div>

                          <div className="flex flex-wrap items-center gap-6 border-t border-[#2E2E2E] pt-4 font-sans text-xs text-[#CCCCCC]">
                            <a
                              href={`mailto:${AUTHOR_PROFILE.links.email}`}
                              className="inline-flex items-center gap-1 border-b border-transparent hover:border-[#D52232] hover:text-[#FFFFFF] pb-0.5 transition-colors"
                            >
                              <span>{AUTHOR_PROFILE.links.email}</span>
                            </a>
                            <a
                              href={AUTHOR_PROFILE.links.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 border-b border-transparent hover:border-[#D52232] hover:text-[#FFFFFF] pb-0.5 transition-colors"
                            >
                              <span>GitHub</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                            <a
                              href={AUTHOR_PROFILE.links.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 border-b border-transparent hover:border-[#D52232] hover:text-[#FFFFFF] pb-0.5 transition-colors"
                            >
                              <span>LinkedIn</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer />

        <CVModal
          isOpen={cvModalOpen}
          track={cvTrack}
          onChangeTrack={setCvTrack}
          onClose={() => setCvModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
