import { useState } from 'react';
import { Sparkles } from 'lucide-react';

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel = '',
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-primary/15 via-surface-container-low to-accent-gold/20 dark:from-inverse-surface dark:via-surface-obsidian dark:to-primary/20 text-primary dark:text-accent-gold p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sparkles className="w-7 h-7 mb-2 opacity-80" aria-hidden="true" />
        <span className="text-label-sm font-semibold max-w-[16rem] leading-snug">
          {fallbackLabel || alt}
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
