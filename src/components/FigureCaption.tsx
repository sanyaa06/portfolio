interface FigureCaptionProps {
  figureNumber: string;
  title?: string;
  caption: string;
  dark?: boolean;
}

export function FigureCaption({
  figureNumber,
  title,
  caption,
  dark = false
}: FigureCaptionProps) {
  return (
    <figcaption
      className={`mt-3 flex flex-col gap-1 border-t pt-3 ${
        dark ? 'border-[#2E2E2E]' : 'border-[#D6D6D6]'
      }`}
    >
      <div className="flex flex-wrap items-baseline gap-2">
        <span className="font-mono text-xs font-medium text-[#D52232] tabular-nums">
          {figureNumber}
        </span>
        {title && (
          <>
            <span aria-hidden="true" className={dark ? 'text-[#555]' : 'text-[#D6D6D6]'}>
              ·
            </span>
            <span
              className={`font-sans text-xs font-medium ${
                dark ? 'text-[#FFFFFF]' : 'text-[#171717]'
              }`}
            >
              {title}
            </span>
          </>
        )}
      </div>
      <p
        className={`font-sans text-xs leading-relaxed ${
          dark ? 'text-[#A3A3A3]' : 'text-[#666666]'
        }`}
      >
        {caption}
      </p>
    </figcaption>
  );
}
