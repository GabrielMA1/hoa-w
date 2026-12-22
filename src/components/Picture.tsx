import { useState } from 'react';
import { asset } from '@/data/site';
import { LogoMark } from './Logo';

interface Props {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  width?: number;
  height?: number;
}

/** Image with a branded fallback, used for every catalog image. */
export function Picture({ src, alt, className = '', eager = false, width, height }: Props) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) {
    return (
      <span className={`flex items-center justify-center bg-g100 text-g300 ${className}`} {...(alt ? { role: 'img', 'aria-label': alt } : { 'aria-hidden': true })}>
        <LogoMark className="h-10 w-10" />
      </span>
    );
  }
  return (
    <img
      src={/^(blob|data):/.test(src) ? src : asset(src)}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding={eager ? 'sync' : 'async'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
