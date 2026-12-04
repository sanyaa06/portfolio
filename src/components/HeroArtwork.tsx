import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { PROJECT_VOLUMES } from '../data/projects';
import { PublicationCover } from './PublicationCover';

const COVER_SLOTS = [
  { left: '3%', top: '8%', rotate: -7, scale: 0.96, zIndex: 1 },
  { left: '26%', top: '13%', rotate: 4, scale: 1, zIndex: 3 },
  { left: '49%', top: '18%', rotate: -2, scale: 0.96, zIndex: 2 }
];

export function HeroArtwork() {
  const [shuffleStep, setShuffleStep] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isHovered || shouldReduceMotion) return;

    const interval = window.setInterval(() => {
      setShuffleStep((current) => (current + 1) % 3);
    }, 1800);

    return () => window.clearInterval(interval);
  }, [isHovered, shouldReduceMotion]);

  const handleLeave = () => {
    setIsHovered(false);
    setShuffleStep(0);
  };

  return (
    <figure className="relative flex flex-col" aria-label="Selected project covers">
      <div
        className="relative min-h-[440px] overflow-hidden border border-[#D6D6D6] bg-[#F4F4F4] p-5 md:p-6"
        onMouseEnter={() => {
          if (!shouldReduceMotion) setIsHovered(true);
        }}
        onMouseLeave={handleLeave}
        onPointerLeave={handleLeave}
      >
        <div className="mb-4 flex items-center justify-between border-b border-[#D6D6D6] pb-2 font-mono text-[11px] text-[#666666]">
          <span>Selected work · Project covers</span>
          <span className="tabular-nums">I to IV</span>
        </div>

        <div className="relative mx-auto h-[360px] max-w-[420px]">
          {PROJECT_VOLUMES.slice(0, 3).map((project, index) => {
            const slotIndex = (index - shuffleStep + 3) % 3;
            const slot = COVER_SLOTS[slotIndex];

            return (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 12, rotate: slot.rotate, scale: slot.scale }}
                animate={{
                  opacity: 1,
                  y: 0,
                  left: slot.left,
                  top: slot.top,
                  rotate: slot.rotate,
                  scale: slot.scale
                }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.95,
                  ease: [0.16, 1, 0.3, 1]
                }}
                className="absolute w-[48%]"
                style={{
                  zIndex: slot.zIndex,
                  boxShadow: '0 18px 36px -18px rgba(23,23,23,0.38)'
                }}
              >
                <PublicationCover project={project} displayOnly />
              </motion.div>
            );
          })}
        </div>
      </div>
      <figcaption className="mt-2.5 flex items-center justify-between font-mono text-[11px] text-[#666666]">
        <span>Fig. 0.1: Selected projects</span>
        <span>Editorial composition</span>
      </figcaption>
    </figure>
  );
}
