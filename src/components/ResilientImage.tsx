import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className = '',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-[#ECECE8] dark:bg-[#191918] text-[#52524E] dark:text-[#A3A39E] p-6 text-center ${className}`}
      >
        <ImageOff className="h-6 w-6 stroke-[1.5]" aria-hidden="true" />
        <span className="font-display text-base font-normal tracking-tight text-[#141413] dark:text-[#F2F2EE]">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
}
