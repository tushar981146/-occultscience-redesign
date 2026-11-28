import { useState } from 'react';

export function PortalImage({
  src,
  alt,
  className = '',
  fallbackIcon = 'auto_stories',
  fallbackTitle = '',
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-surface-cream via-surface-container to-surface-container-high text-primary p-3 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="material-symbols-outlined text-[28px] opacity-80">{fallbackIcon}</span>
        {fallbackTitle && (
          <span className="font-label-sm text-[11px] text-on-surface-variant mt-1 line-clamp-2">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setHasError(true)}
    />
  );
}
