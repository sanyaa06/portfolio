import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';

interface OpeningSequenceProps {
  portfolio: ReactNode;
}

interface ScratchLine {
  left: number;
  top: number;
  width: number;
  height: number;
}

function ScratchText({ scratch1, scratch2, scratch3 }: {
  scratch1: MotionValue<number>;
  scratch2: MotionValue<number>;
  scratch3: MotionValue<number>;
}) {
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const [lines, setLines] = useState<ScratchLine[]>([]);

  useLayoutEffect(() => {
    const measure = () => {
      if (!wrapperRef.current || !textRef.current) return;

      const wrapperRect = wrapperRef.current.getBoundingClientRect();
      const range = document.createRange();
      range.selectNodeContents(textRef.current);

      const measured = Array.from(range.getClientRects()).map((rect) => {
        const height = Math.max(10, rect.height * 0.42);
        return {
          left: rect.left - wrapperRect.left,
          top: rect.top - wrapperRect.top + rect.height * 0.5 - height * 0.5,
          width: rect.width,
          height
        };
      });

      setLines(measured);
    };

    measure();

    const observer = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(measure)
      : null;
    if (observer && wrapperRef.current) observer.observe(wrapperRef.current);
    window.addEventListener('resize', measure);

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  return (
    <span ref={wrapperRef} className="relative inline-block max-w-full">
      <span ref={textRef}>I like building things.</span>
      {lines.map((line, index) => (
        <svg
          key={index}
          className="pointer-events-none absolute overflow-visible"
          style={{ left: line.left, top: line.top, width: line.width, height: line.height }}
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <motion.path d="M 10 48 C 210 27, 340 64, 515 43 C 688 28, 830 58, 990 38" fill="none" stroke="#D52232" strokeWidth="13" strokeLinecap="round" style={{ pathLength: scratch1 }} />
          <motion.path d="M 28 59 C 205 43, 374 70, 548 53 C 710 40, 840 67, 972 51" fill="none" stroke="#D52232" strokeWidth="9" strokeLinecap="round" style={{ pathLength: scratch2 }} />
          <motion.path d="M 52 35 C 238 20, 408 43, 588 31 C 746 21, 865 39, 954 29" fill="none" stroke="#D52232" strokeWidth="7" strokeLinecap="round" style={{ pathLength: scratch3 }} />
        </svg>
      ))}
    </span>
  );
}

export function OpeningSequence({ portfolio }: OpeningSequenceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });
  const [activeFrame, setActiveFrame] = useState<'intro' | 'third' | 'fourth' | 'portfolio'>('intro');

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (progress) => {
      if (progress < 0.44) setActiveFrame('intro');
      else if (progress < 0.72) setActiveFrame('third');
      else if (progress < 0.92) setActiveFrame('fourth');
      else setActiveFrame('portfolio');
    });

    return () => unsubscribe();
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

  if (shouldReduceMotion) {
    return <>{portfolio}</>;
  }

  return (
    <div ref={containerRef} className="opening-sequence relative h-[260svh] md:h-[380vh]">
      <div className="sticky top-0 h-[100svh] h-[100dvh] overflow-hidden bg-[#FFFFFF]">
        <a
          href="#portfolio-hero"
          onClick={(event) => {
            event.preventDefault();
            const end = containerRef.current?.offsetHeight ?? 0;
            window.scrollTo({ top: end, behavior: 'smooth' });
          }}
          className="fixed right-5 top-5 z-50 border-b border-[#D6D6D6] pb-1 font-mono text-[10px] text-[#666666] transition-colors hover:border-[#D52232] hover:text-[#D52232] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D52232] md:right-10 md:top-8 md:text-[11px]"
        >
          Skip to portfolio ↓
        </a>

        <motion.div
          aria-hidden={activeFrame !== 'intro'}
          style={{ opacity: introOpacity, y: introY, visibility: introVisibility, pointerEvents: introPointer }}
          className="absolute inset-0 flex items-center justify-center px-5 text-center md:px-6"
        >
          <div className="relative flex max-w-full flex-col items-center">
            <h2 className="max-w-[12ch] font-serif text-[clamp(2.35rem,10.5vw,5.375rem)] leading-[1.04] tracking-tight text-[#171717] md:max-w-none">
              <span>Hi, I'm Sanya.</span>
              <br />
              <ScratchText scratch1={scratch1} scratch2={scratch2} scratch3={scratch3} />
            </h2>

            <motion.p
              aria-hidden={activeFrame !== 'intro'}
              style={{ opacity: annotationOpacity }}
              className="pointer-events-none mt-6 rotate-[-5deg] font-serif text-[clamp(1.35rem,6vw,2rem)] italic text-[#D52232] sm:absolute sm:bottom-[-4.5rem] sm:left-1/2 sm:mt-0 sm:-translate-x-1/2"
            >
              Okay, scratch that.
            </motion.p>
          </div>
        </motion.div>

        <motion.div
          aria-hidden={activeFrame !== 'third'}
          style={{ opacity: thirdOpacity, y: thirdY, visibility: thirdVisibility, pointerEvents: thirdPointer }}
          className="absolute inset-0 flex items-center justify-center px-5 text-center md:px-8"
        >
          <h2 className="max-w-[12ch] font-serif text-[clamp(2.35rem,10.5vw,5.375rem)] leading-[1.04] tracking-tight text-[#171717] md:max-w-[13ch]">
            Building is getting easier.<br /><em className="font-normal text-[#D52232]">Being original isn't.</em>
          </h2>
        </motion.div>

        <motion.div
          aria-hidden={activeFrame !== 'fourth'}
          style={{ opacity: fourthOpacity, y: fourthY, visibility: fourthVisibility, pointerEvents: fourthPointer }}
          className="absolute inset-0 flex items-center justify-center px-5 text-center md:px-8"
        >
          <h2 className="max-w-[12ch] font-serif text-[clamp(2.35rem,10.5vw,5.375rem)] leading-[1.04] tracking-tight text-[#171717] md:max-w-[13ch]">
            I like to think differently.<br /><em className="font-normal text-[#D52232]">Then build accordingly.</em>
          </h2>
        </motion.div>
      </div>

      {portfolio}
    </div>
  );
}
