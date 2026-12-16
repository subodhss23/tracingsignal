import { useState } from 'react';
import { isMotionPaused, setMotionPaused } from '../lib/motion';

export function Footer() {
  const [paused, setPaused] = useState(() => isMotionPaused());

  const toggleMotion = () => {
    const next = !paused;
    setMotionPaused(next);
    setPaused(next);
  };

  return (
    <footer className="footer" data-nav-theme="light" data-nav-bg="ink">
      <div className="footer__grid">
        <div className="footer__brand">
          <a href="#index" className="footer__logo u-link">
            TRACING SIGNAL<sup>®</sup>
          </a>
          <p className="mono">
            Identity. Systems. Intelligence.
            <br />
            California, Worldwide.
          </p>
        </div>
        <nav className="footer__nav" aria-label="Footer">
          <span className="footer__label mono">Index</span>
          <a className="u-link" href="#capabilities">
            Systems
          </a>
          <a className="u-link" href="#distance">
            Gap
          </a>
          <a className="u-link" href="#method">
            Leverage
          </a>
          <a className="u-link" href="#contact">
            Contact
          </a>
        </nav>
        <div className="footer__contact">
          <span className="footer__label mono">Signal</span>
          <a className="footer__mail" href="mailto:hi@tracingsignal.com">
            hi@tracingsignal.com
          </a>
          <p className="mono footer__local">
            California, <time data-ca-time>00:00:00</time>
          </p>
        </div>
        <div className="footer__top-wrap">
          <a className="footer__top-link mono u-link" href="#index">
            Back to top ↑
          </a>
        </div>
      </div>

      <div className="footer__wordmark" aria-hidden="true">
        <div className="footer__wordmark-row">
          {'TRACING SIGNAL'.split('').map((character, index) =>
            character === ' ' ? (
              <span className="footer__wordmark-space" key={`space-${index}`}></span>
            ) : (
              <span className="footer__wordmark-letter" key={`letter-${index}`}>
                {character}
              </span>
            ),
          )}
        </div>
        <span className="footer__wordmark-reg">®</span>
      </div>

      <div className="footer__base mono">
        <span>© 2026 Tracing Signal</span>
        <button
          type="button"
          className="footer__motion"
          aria-pressed={paused}
          onClick={toggleMotion}
        >
          <i aria-hidden="true"></i>
          <span>{paused ? 'Resume motion' : 'Pause motion'}</span>
        </button>
        <span>Built in California by Subodh</span>
      </div>
    </footer>
  );
}
