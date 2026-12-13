interface EditorialHeadingProps {
  chapter: string;
  title: string;
  subtitle?: string;
  annotation?: string;
  dark?: boolean;
}

export function EditorialHeading({
  chapter,
  title,
  subtitle,
  annotation,
  dark = false
}: EditorialHeadingProps) {
  const ruleColor = dark ? 'border-[#2E2E2E]' : 'border-[#D6D6D6]';
  const titleColor = dark ? 'text-[#FFFFFF]' : 'text-[#171717]';
  const subtitleColor = dark ? 'text-[#B5B5B5]' : 'text-[#666666]';
  const annotationColor = dark ? 'text-[#8C8C8C]' : 'text-[#666666]';

  return (
    <div className={`border-b ${ruleColor} pb-6`}>
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <span className={`font-mono text-xs ${dark ? 'text-[#FF5964]' : 'text-[#D52232]'}`}>
          {chapter}
        </span>
        {annotation && (
          <span className={`font-mono text-xs ${annotationColor}`}>{annotation}</span>
        )}
      </div>

      <div className="mt-3 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
        <h2
          className={`lg:col-span-6 font-serif text-4xl md:text-5xl font-normal tracking-tight leading-[1.06] ${titleColor}`}
          style={{ textWrap: 'balance' }}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={`lg:col-span-5 lg:col-start-8 font-sans text-sm md:text-[15px] leading-relaxed ${subtitleColor}`}
          >
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
