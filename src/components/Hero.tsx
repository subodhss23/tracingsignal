import { useRef, type CSSProperties } from 'react';
import { useHeroSignal } from '../hooks/useHeroSignal';

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const readoutRef = useRef<HTMLElement>(null);
  useHeroSignal(heroRef, canvasRef, readoutRef);

  return (
    <section
      className="hero"
      id="index"
      data-nav-theme="dark"
      data-nav-bg="bone"
      ref={heroRef}
    >
      <span className="hero__side mono" aria-hidden="true">
        Tracing Signal, California, 2026
      </span>
      <div className="hero__inner">
        <div className="hero__main">
          <h1 className="hero__title">
            <span className="line" style={{ '--i': 0 } as CSSProperties}>
              <span className="line__in">It is time to</span>
            </span>
            <span className="line" style={{ '--i': 1 } as CSSProperties}>
              <span className="line__in">
                <em>reimagine</em>
              </span>
            </span>
            <span className="line" style={{ '--i': 2 } as CSSProperties}>
              <span className="line__in">
                your identity
                <span className="hero__dot" aria-hidden="true"></span>
              </span>
            </span>
          </h1>
          <aside className="hero__aside">
            <p>
              The next era belongs to those who build for it. We leverage technology for competitive
              advantage through identity, systems, and intelligence.
            </p>
          </aside>
        </div>
      </div>
      <div className="signal">
        <div className="signal__stage">
          <canvas id="signal" ref={canvasRef} aria-hidden="true"></canvas>
          <span className="signal__hud mono" aria-hidden="true">
            Trace <b ref={readoutRef}>0.550</b>
          </span>
        </div>
        <div className="signal__foot mono">
          <span className="signal__status">
            <i></i>Signal live
          </span>
          <span>Scroll to tune in ↓</span>
          <span className="signal__local">
            California <time data-ca-time>00:00:00</time>
          </span>
        </div>
      </div>
    </section>
  );
}
