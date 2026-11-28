interface SectionHeadingProps {
  number: string;
  kicker: string;
  title: string;
  description: string;
  dark?: boolean;
}

export function SectionHeading({
  number,
  kicker,
  title,
  description,
  dark = false,
}: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-3xl">
      <div
        className={`mb-3 flex items-center gap-2 text-xs font-medium ${
          dark ? 'text-[#B99A68]' : 'text-[#75513B]'
        }`}
      >
        <span className="font-latin tabular-nums">{number}</span>
        <span aria-hidden="true">·</span>
        <span>{kicker}</span>
      </div>
      <h2
        className={`text-2xl font-bold leading-snug tracking-tight sm:text-3xl lg:text-[2.125rem] ${
          dark ? 'text-[#F7F3ED]' : 'text-[#211A16]'
        }`}
      >
        {title}
      </h2>
      <p
        className={`mt-3 max-w-2xl text-base leading-relaxed ${
          dark ? 'text-[#EAE0D3]/85' : 'text-[#292521]/80'
        }`}
      >
        {description}
      </p>
      <div
        className={`mt-6 h-px w-20 ${
          dark ? 'bg-[#B99A68]/50' : 'bg-[#B99A68]/70'
        }`}
        aria-hidden="true"
      />
    </div>
  );
}
