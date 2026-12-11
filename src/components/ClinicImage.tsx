import React, { useState } from 'react';
import { ServiceVectorIcon } from './ClinicIllustrations';

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackIconId?: string;
}

export function ClinicImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'CloverPaws Veterinary',
  fallbackIconId = 'consultation',
}: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#E8F5EF] via-[#FFF9EF] to-[#FFE5D6]"
        role="img"
        aria-label={alt}
      >
        <ServiceVectorIcon id={fallbackIconId} className="w-14 h-14 mb-3" />
        <span className="font-display font-semibold text-sm text-[#193B50]">{fallbackTitle}</span>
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
