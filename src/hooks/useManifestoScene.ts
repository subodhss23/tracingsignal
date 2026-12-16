import { useEffect, type RefObject } from 'react';

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

/**
 * Illuminates the manifesto's words as the note scrolls through the viewport
 * and draws the underline on "Engineer" once the section is in view.
 */
export function useManifestoScene(
  sectionRef: RefObject<HTMLElement | null>,
  textRef: RefObject<HTMLParagraphElement | null>,
  wordsRef: RefObject<Array<HTMLSpanElement | null>>,
) {
  useEffect(() => {
    const section = sectionRef.current;
    const text = textRef.current;
    if (!section || !text) return;

    const words = wordsRef.current.filter((word): word is HTMLSpanElement => Boolean(word));
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
      words.forEach((word) => {
        word.style.opacity = '1';
        word.style.setProperty('--lit', '1');
      });
      section.classList.add('is-in');
      return;
    }

    const update = () => {
      const rect = text.getBoundingClientRect();
      const vh = window.innerHeight;
      const startY = vh * 0.92;
      const endY = vh * 0.16;
      const p = clamp((startY - rect.top) / (rect.height + startY - endY), 0, 1);
      const n = words.length;

      for (let i = 0; i < n; i += 1) {
        const threshold = n > 1 ? i / (n - 1) : 0;
        const local = clamp((p * 1.18 - threshold * 0.72) / 0.28, 0, 1);
        words[i].style.opacity = (0.62 + 0.38 * local).toFixed(3);
        words[i].style.setProperty('--lit', local.toFixed(3));
      }
    };

    let queued = false;
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        update();
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();

    let observer: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) section.classList.add('is-in');
          });
        },
        { threshold: 0.28 },
      );
      observer.observe(section);
    } else {
      section.classList.add('is-in');
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      observer?.disconnect();
    };
  }, [sectionRef, textRef, wordsRef]);
}
