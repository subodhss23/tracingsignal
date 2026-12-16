import { useEffect, useRef, useState } from 'react';
import { useMagnetic } from '../hooks/useMagnetic';

type CopyState = 'idle' | 'copied' | 'error';

export function Contact() {
  const ctaRef = useRef<HTMLAnchorElement>(null);
  useMagnetic(ctaRef, 0.09);

  const [copyState, setCopyState] = useState<CopyState>('idle');
  const resetTimer = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      window.clearTimeout(resetTimer.current);
    },
    [],
  );

  const copyEmail = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText('hi@tracingsignal.com');
      setCopyState('copied');
    } catch {
      setCopyState('error');
    }
    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setCopyState('idle'), 2200);
  };

  const copyLabel =
    copyState === 'copied' ? 'Email copied' : copyState === 'error' ? 'Copy failed' : 'Copy email';
  const copyStatus =
    copyState === 'copied'
      ? 'Email address copied to clipboard'
      : copyState === 'error'
        ? 'Could not copy the email address'
        : '';

  return (
    <section className="contact" id="contact" data-nav-theme="light" data-nav-bg="ink">
      <div className="section-head">
        <span className="label">05, The beginning</span>
        <span className="label">One shared pursuit</span>
      </div>
      <div className="contact__body">
        <p className="mono contact__kicker">Your ambition. Our technological conviction.</p>
        <a
          className="contact__cta"
          href="mailto:hi@tracingsignal.com"
          ref={ctaRef}
        >
          <span className="contact__address">hi@tracingsignal.com</span>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path
              d="M3 13L13 3M5 3h8v8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            />
          </svg>
        </a>
        <div className="contact__meta">
          <p>
            Tell us what you are building. We will tell you if we are the right partner. No decks.
            Just a conversation.
          </p>
          <div className="contact__side">
            <p className="mono contact__local">
              California, <time data-ca-time>00:00:00</time>
            </p>
            <button
              type="button"
              className={`contact__copy${copyState === 'copied' ? ' is-copied' : ''}`}
              onClick={copyEmail}
            >
              <svg viewBox="0 0 12 12" aria-hidden="true">
                <rect x="4" y="4" width="6" height="6" fill="none" stroke="currentColor" strokeWidth="1" />
                <path d="M8 4V2H2v6h2" fill="none" stroke="currentColor" strokeWidth="1" />
              </svg>
              <span>{copyLabel}</span>
            </button>
            <span className="sr-only" role="status" aria-live="polite">
              {copyStatus}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
