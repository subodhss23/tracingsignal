import { useEffect, useState } from 'react';

const chapters = [
  { id: 'premise', num: '01', label: 'The shift' },
  { id: 'capabilities', num: '02', label: 'The architecture' },
  { id: 'distance', num: '03', label: 'The gap' },
  { id: 'method', num: '04', label: 'The leverage' },
  { id: 'contact', num: '05', label: 'The beginning' },
];

const inkChapters = new Set(['distance', 'contact']);

/**
 * A quiet fixed chapter rail that appears once the visitor leaves the hero,
 * marks the section crossing the viewport centre, and lets them jump between
 * chapters. Hidden on narrow screens where the nav CTA carries orientation.
 */
export function Chapters() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = chapters
      .map((chapter) => document.getElementById(chapter.id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (!sections.length) return;

    let queued = false;
    const update = () => {
      const line = window.innerHeight * 0.5;
      let current: string | null = null;

      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= line && rect.bottom > line) {
          current = section.id;
          break;
        }
      }

      if (!current) {
        const first = sections[0];
        if (first && line < first.getBoundingClientRect().top) {
          current = null;
        } else {
          let lastPassed: string | null = null;
          for (const section of sections) {
            if (section.getBoundingClientRect().top <= line) lastPassed = section.id;
          }
          current = lastPassed;
        }
      }

      setActive((previous) => (previous === current ? previous : current));
    };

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

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  if (!active) return null;

  const onInk = inkChapters.has(active);

  return (
    <nav
      className={`chapters${onInk ? ' chapters--light' : ' chapters--dark'}`}
      aria-label="Chapters"
    >
      <ol>
        {chapters.map((chapter) => {
          const isActive = chapter.id === active;
          return (
            <li key={chapter.id}>
              <a
                href={`#${chapter.id}`}
                className={`chapter${isActive ? ' is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
              >
                <span className="chapter__num mono">{chapter.num}</span>
                <span className="chapter__bar" aria-hidden="true"></span>
                <span className="chapter__label mono">{chapter.label}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
