'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Green tile with a white "M" and an amber dot (same drawing as public/brand/mojoott-mark.svg). */
export function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="mi-logo__mark">
      <rect width="64" height="64" rx="14" fill="#0e7c66" />
      <path d="M13 47V19l19 17 19-17v28" fill="none" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="32" cy="47" r="5" fill="#f2a31b" />
    </svg>
  );
}

/** MojoOTT logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="MojoOTT home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">Mojo<span className="mi-logo__ott">OTT</span></span>
      </span>
    </Link>
  );
}
