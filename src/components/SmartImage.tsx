import React, { useState } from 'react';

export type PictureAnimateRole = 'hero' | 'gallery' | 'editorial' | 'lightbox';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
  animateRole?: PictureAnimateRole;
  isLoaderHero?: boolean;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
  loading = 'lazy',
  animateRole,
  isLoaderHero = false,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        data-picture-animate={animateRole}
        data-vsk-hero-img={isLoaderHero ? '' : undefined}
        className="w-full h-full bg-surface-container border border-hairline flex flex-col items-center justify-center p-6 text-center select-none"
      >
        <svg
          className="w-8 h-8 text-accent mb-3"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          aria-hidden="true"
        >
          <path d="M12 3L3 8l9 5 9-5-9-5z" />
          <path d="M5 10.5V17c0 1.66 3.13 3 7 3s7-1.34 7-3v-6.5" />
        </svg>
        <span className="font-headline text-headline-sm text-on-surface">
          {fallbackLabel || 'Vivekananda Shikya Kendra'}
        </span>
        <span className="font-label text-label-sm uppercase text-on-surface-muted mt-1">
          Kuruda · Balasore
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      data-picture-animate={animateRole}
      data-vsk-hero-img={isLoaderHero ? '' : undefined}
      className={className}
    />
  );
};
