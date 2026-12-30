
import { motion } from 'motion/react';
import type { ProjectVolume } from '../data/projects';

interface PublicationCoverProps {
  project: ProjectVolume;
  onSelect?: (slug: string) => void;
  displayOnly?: boolean;
}

export function PublicationCover({
  project,
  onSelect,
  displayOnly = false
}: PublicationCoverProps) {
  const coverContent = (
    <span className="edition cover-paper-texture" data-edition={project.palette}>
      <span className="flex justify-between border-b border-black/25 pb-[5cqw] text-[6cqw]">
        <span>{project.romanNumeral}</span>
        <span>{project.year}</span>
      </span>
      <span className="edition-title">{project.title}</span>
      <span className="block italic text-[6.4cqw] leading-[1.1] mt-[4cqw] max-w-[75%]">{project.subtitle}</span>
      <span aria-hidden="true" className="metal-object" />
    </span>
  );

  if (displayOnly) {
    return <div className="w-full [container-type:inline-size]">{coverContent}</div>;
  }

  return (
    <motion.article
      className="group flex flex-col"
    >
      <button
        type="button"
        onClick={() => onSelect?.(project.slug)}
        onPointerMove={event => {
          if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
          const button = event.currentTarget;
          const box = button.getBoundingClientRect();
          const x = (event.clientX - box.left) / box.width;
          const y = (event.clientY - box.top) / box.height;
          button.style.setProperty('--shine', x * 100 + '%');
          button.style.setProperty('--tilt', `rotateX(${3-6*y}deg) rotateY(${7*x-3.5}deg)`);
        }}
        onPointerLeave={({currentTarget}) => {
          currentTarget.style.removeProperty('--tilt');
          currentTarget.style.removeProperty('--shine');
        }}
        className="volume [container-type:inline-size] w-full text-left cursor-pointer transition-shadow duration-300 group-hover:shadow-[0_18px_36px_-18px_rgba(23,23,23,0.28)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D52232]"
      >
        {coverContent}
      </button>

      {/* Project caption underneath the individual cover */}
      <div className="mt-6 border-t border-silver pt-3 flex flex-col flex-1">
        <span className="font-mono text-[11px] text-orchid">
          {project.category}
        </span>
        <p className="mt-2 flex-1 font-sans text-sm leading-[1.55] text-[#4A4A4A]">
          {project.abstract.split(/(?<=\.) /)[0]}
        </p>
        <div className="mt-3 flex items-center justify-between gap-3">
          {project.githubUrl && <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => event.stopPropagation()}
            className="editorial-link font-sans text-xs font-medium text-[#171717]"
          >
            GitHub ↗
          </a>}
          <button
            type="button"
            onClick={() => onSelect?.(project.slug)}
            className="font-sans text-xs font-medium text-[#666666] hover:text-orchid cursor-pointer"
          >
            View project →
          </button>
        </div>
      </div>
    </motion.article>
  );
}
