import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { steps } from '../data/site';

export function Method() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    let queued = false;

    const update = () => {
      const section = sectionRef.current;
      if (!section) return;

      const vh = window.innerHeight;
      const startTop = vh * 0.55;
      const endTop = vh * 0.85 - section.offsetHeight;
      const span = Math.max(1, startTop - endTop);
      const rect = section.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (startTop - rect.top) / span));
      const next = Math.min(3, Math.floor(progress * 4));
      setActiveStep((previous) => (previous === next ? previous : next));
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

  return (
    <section
      className="section method"
      id="method"
      data-nav-theme="dark"
      data-nav-bg="bone"
      ref={sectionRef}
    >
      <div className="section-head" data-reveal>
        <span className="label">04, The leverage</span>
        <span className="label">Gap to production, 4 weeks</span>
      </div>
      <div className="method__grid">
        <div className="method__left">
          <h2 className="mask-lines">
            <span className="line" style={{ '--i': 0 } as CSSProperties}>
              <span className="line__in">Think Deep,</span>
            </span>
            <span className="line" style={{ '--i': 1 } as CSSProperties}>
              <span className="line__in">
                <em>Execute fast.</em>
              </span>
            </span>
          </h2>
          <p className="mono" data-reveal style={{ '--d': '.1s' } as CSSProperties}>
            We take the complexity. You keep your eyes on the vision.
          </p>
          <div className="method__stat" data-reveal style={{ '--d': '.18s' } as CSSProperties}>
            <span className="mono">AI leverage</span>
            <p>
              Half the time.
              <br />
              <em>Twice the quality.</em>
            </p>
            <span className="mono method__stat-note">
              AI compresses production. Judgment stays human.
            </span>
          </div>
          <div className="method__mark" aria-hidden="true">
            <svg viewBox="0 0 120 120" fill="none">
              <circle cx="60" cy="60" r="59" stroke="currentColor" opacity=".18" />
              <g className="spin">
                <circle
                  cx="60"
                  cy="60"
                  r="47"
                  stroke="#2A36F5"
                  strokeDasharray="2 7"
                  opacity=".8"
                />
              </g>
              <circle cx="60" cy="60" r="35" stroke="currentColor" opacity=".14" />
              {[0, 1, 2, 3].map((index) => {
                const angle = ((-90 + index * 90) * Math.PI) / 180;
                return (
                  <line
                    key={index}
                    x1={60 + Math.cos(angle) * 52}
                    y1={60 + Math.sin(angle) * 52}
                    x2={60 + Math.cos(angle) * 56}
                    y2={60 + Math.sin(angle) * 56}
                    stroke="currentColor"
                    opacity=".4"
                  />
                );
              })}
              <g
                className="method__orbit"
                style={{ transform: `rotate(${activeStep * 90}deg)` }}
              >
                <circle cx="60" cy="6" r="3.6" fill="#FF4A1F" />
              </g>
              <text x="60" y="65" textAnchor="middle" className="method__dial-num">
                0{activeStep + 1}
              </text>
              <text x="60" y="78" textAnchor="middle" className="method__dial-of">
                / 04
              </text>
            </svg>
            <span className="method__mark-readout mono">Week 0{activeStep + 1} / 04</span>
          </div>
        </div>
        <ol className="steps">
          {steps.map((step, index) => (
            <li
              className="step"
              data-active={activeStep === index ? 'true' : 'false'}
              data-reveal
              key={step.num}
              style={{ '--d': `${index * 0.06}s` } as CSSProperties}
            >
              <span className="mono">{step.num}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
              <span className="step__meta mono">{step.meta}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
