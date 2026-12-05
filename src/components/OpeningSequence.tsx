import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

interface OpeningSequenceProps {
  portfolio: ReactNode;
}

export function OpeningSequence({ portfolio }: OpeningSequenceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 767px), (pointer: coarse)').matches
  );
  const [activeFrame, setActiveFrame] = useState<'intro' | 'third' | 'fourth' | 'portfolio'>('intro');

  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px), (pointer: coarse)');
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener('change', update);

    const unsubscribe = scrollYProgress.on('change', (progress) => {
      if (progress < 0.44) setActiveFrame('intro');
      else if (progress < 0.72) setActiveFrame('third');
      else if (progress < 0.92) setActiveFrame('fourth');
      else setActiveFrame('portfolio');
    });

    return () => {
      media.removeEventListener('change', update);
      unsubscribe();
    };
  }, [scrollYProgress]);

  const introOpacity = useTransform(scrollYProgress, [0, 0.34, 0.44], [1, 1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.44], [0, -35]);
  const introVisibility = useTransform(scrollYProgress, [0, 0.44, 0.441], ['visible', 'visible', 'hidden']);
  const introPointer = useTransform(scrollYProgress, [0, 0.44, 0.441], ['auto', 'auto', 'none']);

  const scratch1 = useTransform(scrollYProgress, [0.18, 0.27], [0, 1]);
  const scratch2 = useTransform(scrollYProgress, [0.21, 0.30], [0, 1]);
  const scratch3 = useTransform(scrollYProgress, [0.24, 0.34], [0, 1]);
  const annotationOpacity = useTransform(scrollYProgress, [0.27, 0.34, 0.40], [0, 1, 1]);

  const thirdOpacity = useTransform(scrollYProgress, [0.48, 0.56, 0.64, 0.72], [0, 1, 1, 0]);
  const thirdY = useTransform(scrollYProgress, [0.48, 0.56, 0.72], [35, 0, -35]);
  const thirdVisibility = useTransform(scrollYProgress, [0.48, 0.72, 0.721], ['visible', 'visible', 'hidden']);
  const thirdPointer = useTransform(scrollYProgress, [0.48, 0.72, 0.721], ['auto', 'auto', 'none']);

  const fourthOpacity = useTransform(scrollYProgress, [0.76, 0.84, 0.86, 0.92], [0, 1, 1, 0]);
  const fourthY = useTransform(scrollYProgress, [0.76, 0.84, 0.92], [35, 0, -35]);
  const fourthVisibility = useTransform(scrollYProgress, [0.76, 0.92, 0.921], ['visible', 'visible', 'hidden']);
  const fourthPointer = useTransform(scrollYProgress, [0.76, 0.92, 0.921], ['auto', 'auto', 'none']);

  const portfolioOpacity = useTransform(scrollYProgress, [0.96, 1], [0, 1]);
  const portfolioVisibility = useTransform(scrollYProgress, [0.96, 0.961], ['hidden', 'visible']);
  const portfolioPointer = useTransform(scrollYProgress, [0.96, 0.961], ['none', 'auto']);

  if (shouldReduceMotion || isMobile) {
    return <>{portfolio}</>;
  }

  return (
    <div ref={containerRef} className="opening-sequence h-[380vh] relative">
      <div className="sticky top-0 h-screen overflow-hidden bg-[#FFFFFF]">
        <a
          href="#portfolio-hero"
          className="fixed right-6 top-6 z-50 border-b border-[#D6D6D6] pb-1 font-mono text-[11px] text-[#666666] transition-colors hover:border-[#D52232] hover:text-[#D52232] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D52232] md:right-10 md:top-8"
        >
          Skip to portfolio ↓
        </a>

        <motion.div
          aria-hidden={activeFrame !== 'intro'}
          style={{ opacity: introOpacity, y: introY, visibility: introVisibility, pointerEvents: introPointer }}
          className="absolute inset-0 flex items-center justify-center px-6 text-center"
        >
          <h2 className="font-serif text-5xl leading-[1.02] tracking-tight text-[#171717] sm:text-7xl md:text-[86px]">
            <span>Hi, I'm Sanya.</span>
            <br />
            <span className="relative inline-block">
              I like building things.
              <svg
                className="pointer-events-none absolute left-[-1%] top-1/2 h-[1.05em] w-[102%] -translate-y-1/2 overflow-visible"
                viewBox="0 0 1000 100"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <motion.path d="M 10 47 C 210 28, 330 60, 515 43 C 688 29, 825 55, 990 38" fill="none" stroke="#D52232" strokeWidth="13" strokeLinecap="round" style={{ pathLength: scratch1 }} />
                <motion.path d="M 28 58 C 205 42, 374 69, 548 53 C 710 40, 840 66, 972 50" fill="none" stroke="#D52232" strokeWidth="9" strokeLinecap="round" style={{ pathLength: scratch2 }} />
                <motion.path d="M 52 34 C 238 20, 408 43, 588 31 C 746 21, 865 38, 954 29" fill="none" stroke="#D52232" strokeWidth="7" strokeLinecap="round" style={{ pathLength: scratch3 }} />
              </svg>
            </span>
          </h2>

          <motion.p
            aria-hidden={activeFrame !== 'intro'}
            style={{ opacity: annotationOpacity }}
            className="pointer-events-none absolute left-1/2 top-[calc(50%+8rem)] -translate-x-1/2 rotate-[-5deg] font-serif text-2xl italic text-[#D52232] sm:left-[calc(50%+13rem)] sm:top-[calc(50%+7rem)] sm:translate-x-0 sm:text-3xl"
          >
            Okay, scratch that.
          </motion.p>
        </motion.div>

        <motion.div
          aria-hidden={activeFrame !== 'third'}
          style={{ opacity: thirdOpacity, y: thirdY, visibility: thirdVisibility, pointerEvents: thirdPointer }}
          className="absolute inset-0 flex items-center justify-center px-8 text-center"
        >
          <h2 className="max-w-[13ch] font-serif text-5xl leading-[1.02] tracking-tight text-[#171717] sm:text-7xl md:text-[86px]">
            Building is getting easier.<br /><em className="font-normal text-[#D52232]">Being original isn't.</em>
          </h2>
        </motion.div>

        <motion.div
          aria-hidden={activeFrame !== 'fourth'}
          style={{ opacity: fourthOpacity, y: fourthY, visibility: fourthVisibility, pointerEvents: fourthPointer }}
          className="absolute inset-0 flex items-center justify-center px-8 text-center"
        >
          <h2 className="max-w-[13ch] font-serif text-5xl leading-[1.05] tracking-tight text-[#171717] sm:text-7xl md:text-[86px]">
            I like to think differently.<br /><em className="font-normal text-[#D52232]">Then build accordingly.</em>
          </h2>
        </motion.div>

        <motion.div
          aria-hidden={activeFrame !== 'portfolio'}
          style={{ opacity: portfolioOpacity, visibility: portfolioVisibility, pointerEvents: portfolioPointer }}
          className="absolute inset-0 flex items-start justify-center bg-[#FFFFFF] px-0"
        >
          <div id="portfolio-hero" className="w-full bg-[#FFFFFF]">
            {portfolio}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
