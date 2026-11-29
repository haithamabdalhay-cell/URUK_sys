interface SectionHeadingProps {
  number: string;
  title: string;
  description?: string;
  dark?: boolean;
}

export function SectionHeading({
  number,
  title,
  description,
  dark = false,
}: SectionHeadingProps) {
  return (
    <div className="mb-8 max-w-2xl">
      <div className="flex items-center gap-3">
        <span
          className={`text-xs font-bold tabular-nums ${
            dark ? 'text-[#B99A68]' : 'text-[#75513B]'
          }`}
        >
          {number}
        </span>
        <span
          aria-hidden="true"
          className={`h-px w-8 ${dark ? 'bg-[#B99A68]/50' : 'bg-[#B99A68]/70'}`}
        />
      </div>
      <h2
        className={`mt-2.5 text-2xl font-bold leading-snug sm:text-3xl ${
          dark ? 'text-[#F7F3ED]' : 'text-[#211A16]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-2 text-sm leading-relaxed sm:text-base ${
            dark ? 'text-[#EAE0D3]/80' : 'text-[#292521]/75'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
