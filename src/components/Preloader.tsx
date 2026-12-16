import { useLayoutEffect, useRef, useState } from 'react';

/**
 * The site's opening curtain. Counts to 100, reveals the hero (body.loaded),
 * then exits upward and unmounts. Skipped visually for reduced motion, and
 * hard-stopped after 2.6s so a throttled tab can never stay trapped.
 */
export function Preloader() {
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const finishedRef = useRef(false);

  useLayoutEffect(() => {
    const body = document.body;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let raf = 0;
    let finishTimer = 0;
    let removeTimer = 0;
    let hardStop = 0;

    const finishLoad = () => {
      if (finishedRef.current) return;
      finishedRef.current = true;

      setDone(true);
      body.classList.add('loaded');
      body.classList.remove('is-loading');
      body.classList.remove('is-scrolled');

      if (window.location.hash) {
        try {
          history.replaceState(null, '', window.location.pathname + window.location.search);
        } catch {
          // ignore history failures (sandboxed contexts)
        }
      }

      const docEl = document.documentElement;
      const previousBehavior = docEl.style.scrollBehavior;
      docEl.style.scrollBehavior = 'auto';
      window.scrollTo(0, 0);
      docEl.style.scrollBehavior = previousBehavior;
      window.dispatchEvent(new Event('scroll'));

      removeTimer = window.setTimeout(() => {
        setGone(true);
      }, 1200);
    };

    if (reduceMotion) {
      if (countRef.current) countRef.current.textContent = '100';
      if (barRef.current) barRef.current.style.width = '100%';
      finishLoad();
    } else {
      body.classList.add('is-loading');

      const start = performance.now();
      const duration = 1280;

      const tick = (now: number) => {
        const progress = Math.min(1, Math.max(0, (now - start) / duration));
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.round(eased * 100);

        if (countRef.current) countRef.current.textContent = String(value).padStart(3, '0');
        if (barRef.current) barRef.current.style.width = `${eased * 100}%`;

        if (progress < 1) {
          raf = requestAnimationFrame(tick);
        } else {
          finishTimer = window.setTimeout(finishLoad, 160);
        }
      };

      raf = requestAnimationFrame(tick);
      hardStop = window.setTimeout(finishLoad, 2600);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(finishTimer);
      window.clearTimeout(removeTimer);
      window.clearTimeout(hardStop);
      if (!finishedRef.current) body.classList.remove('is-loading');
    };
  }, []);

  if (gone) return null;

  return (
    <div className={`preloader${done ? ' is-done' : ''}`} id="preloader" aria-hidden="true">
      <div className="preloader__top mono">
        <span>TRACING SIGNAL®</span>
        <span>2026, CALIFORNIA</span>
      </div>
      <div className="preloader__mid">
        <span className="preloader__word">
          TRACING SIGNAL<sup>®</sup>
        </span>
        <span className="preloader__bar">
          <span id="load-bar" ref={barRef} />
        </span>
        <span className="preloader__caption mono">Tuning in to the signal</span>
      </div>
      <div className="preloader__bottom">
        <span className="mono">California, Worldwide</span>
        <span className="preloader__count" id="load-count" ref={countRef}>
          000
        </span>
      </div>
    </div>
  );
}
