interface Screenshot {
  src: string;
  alt: string;
  caption: string;
}

interface ScreenshotGalleryProps {
  screenshots?: Screenshot[];
}

export function ScreenshotGallery({ screenshots }: ScreenshotGalleryProps) {
  if (!screenshots || screenshots.length === 0) return null;

  return (
    <section className="mt-10 border-t border-[#171717] pt-6" aria-label="Project screenshots">
      <h2 className="font-serif text-2xl md:text-3xl text-[#171717]">Project Screenshots</h2>
      <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
        {screenshots.map((screen) => (
          <figure key={screen.src}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={screen.src}
              alt={screen.alt}
              className="block w-full border border-[#D6D6D6] bg-[#FFFFFF]"
            />
            <figcaption className="mt-2 font-sans text-xs leading-relaxed text-[#666666]">
              {screen.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
