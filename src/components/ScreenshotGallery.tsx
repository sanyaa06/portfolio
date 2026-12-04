import { useState } from 'react';

interface Screenshot {
  src: string;
  alt: string;
  caption: string;
}

interface ScreenshotGalleryProps {
  screenshots?: Screenshot[];
}

function ScreenshotItem({ screen }: { screen: Screenshot }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) return null;

  return (
    <figure>
      <img
        src={screen.src}
        alt={screen.alt}
        onError={() => setHasError(true)}
        className="block h-auto w-full border border-[#D6D6D6] bg-[#FFFFFF] object-contain"
      />
      <figcaption className="mt-2 border-t border-[#D6D6D6] pt-2 font-sans text-xs leading-relaxed text-[#666666]">
        {screen.caption}
      </figcaption>
    </figure>
  );
}

export function ScreenshotGallery({ screenshots }: ScreenshotGalleryProps) {
  const availableScreenshots = screenshots?.filter((screen) => screen.src?.trim()) ?? [];
  if (availableScreenshots.length === 0) return null;

  return (
    <section className="mt-10 border-t border-[#171717] pt-6" aria-label="Project screenshots">
      <h2 className="font-serif text-2xl md:text-3xl text-[#171717]">Project Screenshots</h2>
      <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
        {availableScreenshots.map((screen) => (
          <ScreenshotItem key={screen.src} screen={screen} />
        ))}
      </div>
    </section>
  );
}
