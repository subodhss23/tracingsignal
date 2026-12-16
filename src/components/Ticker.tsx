import { Fragment, useEffect, useRef } from 'react';
import { tickerItems } from '../data/site';
import { isMotionPaused } from '../lib/motion';

/**
 * The ticker marquee drifts at a calm base speed and gets a gentle, heavily
 * damped forward boost from scrolling. It never reverses or snaps between
 * frames, pauses on hover, and respects reduced motion and the motion toggle.
 */
export function Ticker() {
  const tickerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ticker = tickerRef.current;
    const track = trackRef.current;
    const group = groupRef.current;
    if (!ticker || !track || !group) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const baseSpeed = 32; // px/s at rest
    let raf = 0;
    let last = performance.now();
    let offset = 0;
    let groupWidth = Math.max(1, group.getBoundingClientRect().width);
    let hovered = false;
    let scrollY = window.scrollY;
    let lastScrollY = scrollY;
    let smoothedScrollSpeed = 0; // px/s, heavily damped
    let currentSpeed = baseSpeed;

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const onEnter = () => {
      hovered = true;
    };
    const onLeave = () => {
      hovered = false;
    };

    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      // Measure scroll velocity per frame, then damp it so wheel steps or
      // anchor jumps cannot produce abrupt speed changes.
      const instantScrollSpeed = dt > 0 ? (scrollY - lastScrollY) / dt : 0;
      lastScrollY = scrollY;
      smoothedScrollSpeed += (instantScrollSpeed - smoothedScrollSpeed) * (1 - Math.exp(-dt * 6));

      const boost = Math.min(Math.abs(smoothedScrollSpeed) * 0.08, 64);
      const targetSpeed = baseSpeed + boost;
      currentSpeed += (targetSpeed - currentSpeed) * (1 - Math.exp(-dt * 4.5));

      if (!hovered && !isMotionPaused()) {
        offset += currentSpeed * dt;
      }

      if (groupWidth > 0) {
        offset = ((offset % groupWidth) + groupWidth) % groupWidth;
        track.style.transform = `translate3d(${-offset.toFixed(2)}px,0,0)`;
      }

      raf = requestAnimationFrame(loop);
    };

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver === 'function') {
      resizeObserver = new ResizeObserver(() => {
        groupWidth = Math.max(1, group.getBoundingClientRect().width);
      });
      resizeObserver.observe(group);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    ticker.addEventListener('pointerenter', onEnter);
    ticker.addEventListener('pointerleave', onLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      ticker.removeEventListener('pointerenter', onEnter);
      ticker.removeEventListener('pointerleave', onLeave);
      resizeObserver?.disconnect();
    };
  }, []);

  return (
    <div
      className="ticker"
      data-nav-theme="light"
      data-nav-bg="ink"
      aria-hidden="true"
      ref={tickerRef}
    >
      <div className="ticker__track" ref={trackRef}>
        {[0, 1].map((index) => (
          <div className="ticker__group" key={index} ref={index === 0 ? groupRef : undefined}>
            {tickerItems.map((item) => (
              <Fragment key={item}>
                <span className="ticker__item">{item}</span>
                <span className="ticker__dot"></span>
              </Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
