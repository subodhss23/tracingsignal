import { useRef } from 'react';
import { useMagnetic } from '../hooks/useMagnetic';

export function Header() {
  const ctaRef = useRef<HTMLAnchorElement>(null);
  useMagnetic(ctaRef, 0.22);

  return (
    <header className="nav" id="nav">
      <a className="nav__mark" href="#index" aria-label="Tracing Signal home">
        <span className="nav__glyph" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
        <span>
          TRACING SIGNAL<sup>®</sup>
        </span>
      </a>
      <nav className="nav__links" aria-label="Primary">
        <a className="u-link" href="#capabilities">
          Systems
        </a>
        <a className="u-link" href="#distance">
          Gap
        </a>
        <a className="u-link" href="#method">
          Leverage
        </a>
      </nav>
      <a className="nav__cta" href="#contact" ref={ctaRef}>
        Start a trace
        <svg viewBox="0 0 12 12" aria-hidden="true">
          <path d="M2 10L10 2M4 2h6v6" fill="none" stroke="currentColor" strokeWidth="1.1" />
        </svg>
      </a>
    </header>
  );
}
