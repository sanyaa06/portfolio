import { CelestialArt } from './CelestialArt';
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';

interface OpeningSequenceProps {
  portfolio: ReactNode;
}

interface ScratchLine {
  left: number;
  top: number;
  width: number;
  height: number;
}

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const lerp = (value: number, start: number, end: number) => clamp((value - start) / (end - start));

function ScratchText({ progress }: { progress: number }) {
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const [lines, setLines] = useState<ScratchLine[]>([]);

  useLayoutEffect(() => {
    const measure = () => {
      if (!wrapperRef.current || !textRef.current) return;

      const wrapperRect = wrapperRef.current.getBoundingClientRect();
      const range = document.createRange();
      range.selectNodeContents(textRef.current);

      setLines(Array.from(range.getClientRects()).map((rect) => {
        const height = Math.max(10, rect.height * 0.42);
        return {
          left: rect.left - wrapperRect.left,
          top: rect.top - wrapperRect.top + rect.height * 0.5 - height * 0.5,
          width: rect.width,
          height
        };
      }));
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

  const stroke1 = lerp(progress, 0.115, 0.18);
  const stroke2 = lerp(progress, 0.145, 0.20);
  const stroke3 = lerp(progress, 0.165, 0.22);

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
          <path d="M 10 48 C 210 27, 340 64, 515 43 C 688 28, 830 58, 990 38" fill="none" stroke="#9f3469" strokeWidth="13" strokeLinecap="round" strokeDasharray="1000" strokeDashoffset={1000 * (1 - stroke1)} />
          <path d="M 28 59 C 205 43, 374 70, 548 53 C 710 40, 840 67, 972 51" fill="none" stroke="#9f3469" strokeWidth="9" strokeLinecap="round" strokeDasharray="1000" strokeDashoffset={1000 * (1 - stroke2)} />
          <path d="M 52 35 C 238 20, 408 43, 588 31 C 746 21, 865 39, 954 29" fill="none" stroke="#9f3469" strokeWidth="7" strokeLinecap="round" strokeDasharray="1000" strokeDashoffset={1000 * (1 - stroke3)} />
        </svg>
      ))}
    </span>
  );
}

export function OpeningSequence({ portfolio }: OpeningSequenceProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) return;
    let frameId = 0;

    const updateProgress = () => {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        if (!trackRef.current) return;

        const rect = trackRef.current.getBoundingClientRect();
        const trackTop = rect.top + window.scrollY - 72;
        const distance = Math.max(1, trackRef.current.offsetHeight - (trackRef.current.firstElementChild?.clientHeight ?? window.innerHeight));

        setProgress(clamp((window.scrollY - trackTop) / distance));
      });
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) {
    return (
      <>
        <section aria-label="Introduction" className="flex min-h-[90svh] flex-col gap-5 items-center justify-center px-5 text-center font-serif text-3xl">
          <p className="max-w-[12ch] font-serif text-[clamp(2.35rem,10.5vw,5.375rem)] leading-[1.04] tracking-tight text-[#171707]">
            Hi, I'm Sanya.<br /><s>I like building things.</s>
          </p>
          <p className="italic text-orchid">Okay, scratch that.</p>
          <p>Building is getting easier.<br/>Being original isn't.</p>
          <p>I like to think differently.<br/>Then build accordingly.</p>
        </section>
        <div id="portfolio-hero" className="relative isolate scroll-mt-18 bg-[#FFFFFF]">
          {portfolio}
        </div>
      </>
    );
  }

  const introVisible = progress < 0.30;
  const introOpacity = progress < 0.22
    ? 1
    : progress < 0.30
      ? 1 - lerp(progress, 0.22, 0.30)
      : 0;

  const thirdVisible = progress >= 0.34 && progress < 0.58;
  const thirdOpacity = progress < 0.34
    ? 0
    : progress < 0.42
      ? lerp(progress, 0.34, 0.42)
      : progress < 0.50
        ? 1
        : progress < 0.58
          ? 1 - lerp(progress, 0.50, 0.58)
          : 0;

  const fourthVisible = progress >= 0.64 && progress < 0.92;
  const fourthOpacity = progress < 0.64
    ? 0
    : progress < 0.72
      ? lerp(progress, 0.64, 0.72)
      : progress < 0.84
        ? 1
        : progress < 0.92
          ? 1 - lerp(progress, 0.84, 0.92)
          : 0;

  const annotationOpacity = progress >= 0.16 && progress < 0.22
    ? lerp(progress, 0.16, 0.22)
    : progress >= 0.22 && progress < 0.30
      ? 1 - lerp(progress, 0.22, 0.30)
      : 0;

  return (
    <>
      <div ref={trackRef} className="opening-sequence relative isolate h-[300svh] md:h-[300vh]">
        <div className="sticky top-[72px] h-[calc(100svh-72px)] overflow-hidden bg-[#FFFFFF]">
          <div aria-hidden="true" className="opening-art" style={{ opacity: 1 - lerp(progress, .84, .96) }}>
            <div className="opening-ribbon" style={{transform: `translateY(${-12*progress}%) rotate(${-16+32*progress}deg)`}}>
              <CelestialArt object="ribbon" priority />
            </div>
            <div className="opening-nova" style={{transform: `rotate(${progress*70-12}deg) scale(${1-.18*Math.sin(progress*Math.PI)})`}}>
              <CelestialArt object="nova" priority />
            </div>
            <div className="opening-wing" style={{transform: `translateY(${-50*progress}%) rotate(${progress*45-16}deg)`}}>
              <CelestialArt object="butterfly" />
            </div>
          </div>
          <a
            href="#portfolio-hero"
            onClick={(event) => {
              event.preventDefault();
              document.getElementById('portfolio-hero')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="absolute right-5 top-5 z-50 border-b border-[#D6D6D6] pb-1 font-mono text-[10px] text-[#666666] transition-colors hover:border-[#9f3469] hover:text-orchid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9f3469] md:right-10 md:top-6 md:text-[11px]"
          >
            Skip to portfolio ↓
          </a>

          <div
            aria-hidden={!introVisible}
            style={{
              opacity: introOpacity,
              visibility: introVisible ? 'visible' : 'hidden',
              pointerEvents: introVisible ? 'auto' : 'none',
              transform: `translateY(${-28 * lerp(progress, 0, 0.30)}px)`
            }}
            className="absolute inset-0 z-10 flex items-center justify-center px-5 text-center md:px-10 lg:px-16"
          >
            <div className="relative flex max-w-full flex-col items-center">
              <p className="max-w-[12ch] font-serif text-[clamp(2.35rem,10.5vw,5.375rem)] leading-[1.04] tracking-tight text-[#171717] md:max-w-none">
                <span>Hi, I'm Sanya.</span>
                <br />
                <ScratchText progress={progress} />
              </p>

              <p
                aria-hidden={!introVisible}
                style={{ opacity: annotationOpacity }}
                className="pointer-events-none mt-6 rotate-[-5deg] font-serif text-[clamp(1.35rem,6vw,2rem)] italic text-orchid sm:absolute sm:bottom-[-4.5rem] sm:left-1/2 sm:mt-0 sm:-translate-x-1/2"
              >
                Okay, scratch that.
              </p>
            </div>
          </div>

          <div
            aria-hidden={!thirdVisible}
            style={{
              opacity: thirdOpacity,
              visibility: thirdVisible ? 'visible' : 'hidden',
              pointerEvents: thirdVisible ? 'auto' : 'none',
              transform: `translateY(${thirdVisible ? 30 * (1 - lerp(progress, 0.34, 0.42)) : -30}px)`
            }}
            className="absolute inset-0 z-10 flex items-center justify-center px-5 text-center md:px-10 lg:px-16"
          >
            <p className="max-w-[12ch] font-serif text-[clamp(2.35rem,10.5vw,5.375rem)] leading-[1.04] tracking-tight text-[#171717] md:max-w-[13ch]">
              Building is getting easier.<br /><em className="font-normal text-orchid">Being original isn't.</em>
            </p>
          </div>

          <div
            aria-hidden={!fourthVisible}
            style={{
              opacity: fourthOpacity,
              visibility: fourthVisible ? 'visible' : 'hidden',
              pointerEvents: fourthVisible ? 'auto' : 'none',
              transform: `translateY(${fourthVisible ? 30 * (1 - lerp(progress, 0.64, 0.72)) : -30}px)`
            }}
            className="absolute inset-0 z-10 flex items-center justify-center px-5 text-center md:px-10 lg:px-16"
          >
            <p className="max-w-[12ch] font-serif text-[clamp(2.35rem,10.5vw,5.375rem)] leading-[1.04] tracking-tight text-[#171717] md:max-w-[13ch]">
              I like to think differently.<br /><em className="font-normal text-orchid">Then build accordingly.</em>
            </p>
          </div>
        </div>
      </div>

      <div id="portfolio-hero" className="relative isolate scroll-mt-18 bg-[#FFFFFF]">
        {portfolio}
      </div>
    </>
  );
}
