import {useEffect, useState} from 'react';
import {Flame} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  fallbackTitle = 'Manual São Cipriano',
}: ResilientImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#18080A] via-[#0E0A0C] to-[#070709] border border-[#DC2626]/25 p-8 text-center ${className}`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center border border-[#DC2626]/40 bg-[#DC2626]/10 text-[#DC2626]">
          <Flame className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="font-display text-lg font-semibold text-[#F5F2EB]">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      decoding="async"
      referrerPolicy={currentSrc.startsWith('http') ? 'no-referrer' : undefined}
      onError={() => {
        if (fallbackSrc && currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        } else {
          setHasError(true);
        }
      }}
      className={className}
    />
  );
}
