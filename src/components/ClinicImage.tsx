import { useState } from 'react';

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
  width?: number;
  height?: number;
  fallbackLabel?: string;
}

export function ClinicImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  priority = false,
  width = 1200,
  height = 900,
  fallbackLabel = 'The Maison Dental',
}: ClinicImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EDF2F1] text-[#163C3B] px-6 text-center ${aspectClass} ${className}`}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="mb-3 opacity-75"
        >
          <rect width="48" height="48" rx="10" fill="#163C3B" />
          <path
            d="M13 33V16.5C13 15.67 13.67 15 14.5 15H16.2L24 27.2L31.8 15H33.5C34.33 15 35 15.67 35 16.5V33"
            stroke="#FAF9F6"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="font-display text-sm font-medium">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`block w-full h-full object-cover ${className}`}
    />
  );
}
