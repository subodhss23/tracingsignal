import { useEffect } from 'react';

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

/**
 * Owns the page-level scroll chrome:
 * - scrolled state on <body> (drives the nav background)
 * - the top scroll-progress bar
 * - the nav theme / background classes from [data-nav-theme] sections
 * - the hero title parallax
 */
export function useScrollChrome() {
  useEffect(() => {
    const body = document.body;
    const nav = document.getElementById('nav');
    const fill = document.getElementById('scroll-fill');
    const heroTitle = document.querySelector<HTMLElement>('.hero__title');
    const themedSections = Array.from(
      document.querySelectorAll<HTMLElement>('[data-nav-theme]'),
    );
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const updateNavTheme = () => {
      if (!nav) return;
      let theme = 'light';
      let bg = 'ink';
      const cutoff = 34;

      for (const section of themedSections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= cutoff && rect.bottom > cutoff) {
          theme = section.dataset.navTheme || 'dark';
          bg = section.dataset.navBg || (theme === 'light' ? 'ink' : 'bone');
          break;
        }
      }

      nav.classList.toggle('nav--light', theme === 'light');
      const bgClass = `nav--on-${bg}`;
      if (!nav.classList.contains(bgClass)) {
        nav.classList.remove('nav--on-bone', 'nav--on-ink', 'nav--on-cobalt', 'nav--on-orange');
        nav.classList.add(bgClass);
      }
    };

    const update = () => {
      body.classList.toggle('is-scrolled', window.scrollY > 24);

      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      if (fill) fill.style.transform = `scaleX(${clamp(progress, 0, 1)})`;

      updateNavTheme();

      if (!reduceMotion && heroTitle) {
        const y = window.scrollY;
        if (y < window.innerHeight * 1.15) {
          heroTitle.style.transform = `translate3d(0,${y * 0.055}px,0)`;
        } else {
          heroTitle.style.transform = '';
        }
      }
    };

    let queued = false;
    const queueUpdate = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        update();
      });
    };

    window.addEventListener('scroll', queueUpdate, { passive: true });
    window.addEventListener('resize', queueUpdate, { passive: true });

    update();

    if (document.fonts?.ready) {
      document.fonts.ready.then(queueUpdate).catch(() => undefined);
    }
    const lateTimer = window.setTimeout(queueUpdate, 1800);

    return () => {
      window.removeEventListener('scroll', queueUpdate);
      window.removeEventListener('resize', queueUpdate);
      window.clearTimeout(lateTimer);
    };
  }, []);
}
