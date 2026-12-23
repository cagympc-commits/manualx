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
  fallbackTitle = 'Livro da Capa Preta',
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
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1A150D] via-[#0E0C08] to-[#070709] border border-[#E5AF60]/30 p-8 text-center ${className}`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center border border-[#E5AF60]/45 bg-[#E5AF60]/10 text-[#E5AF60]">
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
