import { useEffect } from 'react';

/**
 * Adds `is-in` to [data-reveal] and .mask-lines elements as they enter the
 * viewport. Respects prefers-reduced-motion and reveals everything immediately
 * where IntersectionObserver is unavailable.
 */
export function useReveal() {
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal], .mask-lines'),
    );

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => {
        el.classList.add('is-in');
        el.setAttribute('data-revealed', 'true');
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            entry.target.setAttribute('data-revealed', 'true');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -9% 0px', threshold: 0.12 },
    );

    elements.forEach((el) => {
      if (el.closest('.hero')) return;
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);
}
