import { useState } from 'react';
import { Coffee } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  caption?: string;
}

export function EditorialImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  fallbackTitle,
  caption,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="relative h-full w-full overflow-hidden">
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={className}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full min-h-[260px] w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#35251E] via-[#211A16] to-[#35251E] p-8 text-center text-[#EAE0D3]"
        >
          <Coffee className="h-9 w-9 text-[#B99A68]" strokeWidth={1.5} />
          <p className="font-display text-base font-medium text-[#F7F3ED]">
            {fallbackTitle}
          </p>
          <p className="font-latin text-xs tracking-widest text-[#B99A68]" dir="ltr">
            URUK · Coffee &amp; Beverage Supply
          </p>
        </div>
      )}
      {caption && (
        <figcaption className="mt-2.5 text-xs text-[#75513B]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
