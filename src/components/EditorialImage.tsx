import { useState } from 'react';
import { Coffee } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
}

export function EditorialImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  fallbackTitle,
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
          className="flex h-full min-h-[240px] w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#35251E] via-[#211A16] to-[#35251E] p-8 text-center text-[#EAE0D3]"
        >
          <Coffee className="h-8 w-8 text-[#B99A68]" strokeWidth={1.5} />
          <p className="font-display text-base font-medium text-[#F7F3ED]">
            {fallbackTitle}
          </p>
          <p className="text-xs text-[#B99A68]">URUK للقهوة وتوريد المشروبات</p>
        </div>
      )}
    </figure>
  );
}
