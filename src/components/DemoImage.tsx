import { useState } from 'react';
import { Monitor } from 'lucide-react';

interface DemoImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function DemoImage({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  className = '',
  loading = 'lazy',
}: DemoImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0c0f14] via-[#102f6d]/90 to-[#4a392d] p-6 text-center text-[#f4f3f1] ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <Monitor className="h-7 w-7 text-[#c9b7a6]" />
        <p className="max-w-[28ch] text-xs leading-relaxed text-[#e4e2de]">{alt}</p>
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
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
