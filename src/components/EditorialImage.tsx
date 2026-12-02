import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  caption?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  caption,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`relative overflow-hidden bg-[#E9EDF1] ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div
          className="flex h-full min-h-[220px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#10243A] via-[#1C3856] to-[#315B85] p-6 text-center text-[#F8F6F0]"
          role="img"
          aria-label={alt}
        >
          <BookOpen className="mb-3 h-8 w-8 text-[#C5A46D]" strokeWidth={1.5} />
          <p className="font-serif text-base font-medium tracking-wide">{alt}</p>
        </div>
      )}
      {caption ? (
        <figcaption className="mt-2.5 text-xs tracking-wide text-[#10243A]/65">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
