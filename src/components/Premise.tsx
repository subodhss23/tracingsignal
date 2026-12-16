import type { CSSProperties } from 'react';

export function Premise() {
  return (
    <section className="section premise" id="premise" data-nav-theme="dark" data-nav-bg="bone">
      <div className="section-head" data-reveal>
        <span className="label">01, The shift</span>
        <span className="label">The imperative</span>
      </div>
      <div className="premise__grid">
        <h2 className="statement mask-lines">
          <span className="line" style={{ '--i': 0 } as CSSProperties}>
            <span className="line__in">The distance between</span>
          </span>
          <span className="line" style={{ '--i': 1 } as CSSProperties}>
            <span className="line__in">what you are</span>
          </span>
          <span className="line" style={{ '--i': 2 } as CSSProperties}>
            <span className="line__in">and how the world</span>
          </span>
          <span className="line" style={{ '--i': 3 } as CSSProperties}>
            <span className="line__in">experiences you</span>
          </span>
          <span className="line" style={{ '--i': 4 } as CSSProperties}>
            <span className="line__in">
              <em>has never mattered more.</em>
            </span>
          </span>
        </h2>
        <aside className="premise__note" data-reveal style={{ '--d': '.18s' } as CSSProperties}>
          <p>
            Your digital presence is an extension of your identity. It carries your character,
            reflects your ambition, and speaks long before you enter the room. Perhaps it is time to
            refine that expression, or reimagine it entirely.
          </p>
          <p className="mono footnote">
            † Modernization is no longer a matter of preference. It is a strategic imperative.
          </p>
        </aside>
      </div>
    </section>
  );
}
