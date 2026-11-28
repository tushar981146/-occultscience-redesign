import { useState } from 'react';
import { Sparkles } from 'lucide-react';

export function ResilientImage({ src, alt, className = '', fallbackLabel }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#e5c158]/15 via-[#f4eee0] to-[#9a7215]/15 dark:from-[#231f16] dark:via-[#1b1811] dark:to-[#332a17] text-[#9a7215] dark:text-[#e5c158] p-3 text-center ${className}`}
      >
        <Sparkles className="w-6 h-6 mb-1 opacity-85" aria-hidden="true" />
        {fallbackLabel && (
          <span className="text-[11px] font-medium tracking-wide opacity-90 line-clamp-2">
            {fallbackLabel}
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
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
