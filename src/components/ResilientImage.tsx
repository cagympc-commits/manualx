import {useState} from 'react';
import {Flame} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Manual São Cipriano',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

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
      src={src}
      alt={alt}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
