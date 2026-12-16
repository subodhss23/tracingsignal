import { useEffect, type RefObject } from 'react';
import { isMotionPaused, subscribeMotion } from '../lib/motion';

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

type ClickRipple = { x: number; t: number };

/**
 * The hero signal canvas: a live waveform that reacts to the pointer across
 * the hero, shows a tuning reticle over the stage, and sends a ripple through
 * the trace on pointer-down. Pauses when offscreen, hidden, or motion-paused;
 * caps DPR at 2; renders one static frame for reduced motion.
 */
export function useHeroSignal(
  heroRef: RefObject<HTMLElement | null>,
  canvasRef: RefObject<HTMLCanvasElement | null>,
  readoutRef: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const hero = heroRef.current;
    const canvas = canvasRef.current;
    if (!hero || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const stage = canvas.parentElement;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let sw = 0;
    let sh = 0;
    let dpr = 1;
    let time = 6;
    let lastFrame = performance.now();
    let pointer = 0.55;
    let pointerTarget = 0.55;
    let energy = 0;
    let energyTarget = 0;
    let burst = 0;
    let raf: number | null = null;
    let visible = true;
    let pointerOnCanvas = false;
    let ripples: ClickRipple[] = [];
    let lastReadout = '';

    const renderSignal = () => {
      if (!sw || !sh) return;
      ctx.clearRect(0, 0, sw, sh);

      ctx.save();
      ctx.strokeStyle = 'rgba(42,54,245,.18)';
      ctx.lineWidth = 1;
      ctx.setLineDash([1, 7]);
      ctx.beginPath();
      ctx.moveTo(0, sh * 0.52);
      ctx.lineTo(sw, sh * 0.52);
      ctx.stroke();
      ctx.restore();

      ctx.strokeStyle = 'rgba(42,54,245,.24)';
      ctx.lineWidth = 1;
      for (let x = 0; x <= sw; x += sw / 12) {
        ctx.beginPath();
        ctx.moveTo(x, sh - 5);
        ctx.lineTo(x, sh);
        ctx.stroke();
      }

      const n = Math.max(130, Math.floor(sw / 5));
      const pts: Array<[number, number]> = new Array(n);
      const mid = sh * 0.52;
      const bx = ((time * 0.16) % 1.5) - 0.25;

      for (let i = 0; i < n; i += 1) {
        const nx = i / (n - 1);
        const x = nx * sw;
        const wob =
          Math.sin(nx * 7.2 + time * 1.05) * 0.46 +
          Math.sin(nx * 16.4 - time * 1.7) * 0.2 +
          Math.sin(nx * 32.0 + time * 0.65) * 0.075;
        const env = 0.62 + 0.38 * Math.sin(time * 0.62 + 0.5);
        let y = mid + wob * sh * 0.22 * env;
        const d = nx - pointer;
        y -= Math.exp(-(d * d) / 0.0032) * sh * 0.27 * energy * (0.82 + 0.18 * Math.sin(time * 2.3));
        const bd = nx - bx;
        y -= Math.exp(-(bd * bd) / 0.0009) * sh * 0.36 * burst;
        pts[i] = [x, y];
      }

      const tracePath = () => {
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length; i += 1) ctx.lineTo(pts[i][0], pts[i][1]);
      };

      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      tracePath();
      ctx.strokeStyle = 'rgba(42,54,245,.78)';
      ctx.lineWidth = 1.1;
      ctx.stroke();

      const gx = ((time * 0.082) % 1.55) - 0.25;
      const grad = ctx.createLinearGradient(sw * (gx - 0.17), 0, sw * (gx + 0.17), 0);
      grad.addColorStop(0, 'rgba(255,74,31,0)');
      grad.addColorStop(0.45, 'rgba(255,74,31,.96)');
      grad.addColorStop(1, 'rgba(255,74,31,0)');
      tracePath();
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      const headX = clamp(gx, 0, 1) * sw;
      let idx = Math.round((headX / sw) * (pts.length - 1));
      idx = clamp(idx, 0, pts.length - 1);
      const hy = pts[idx][1];

      ctx.beginPath();
      ctx.arc(headX, hy, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = '#FF4A1F';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(headX, hy, 7.5, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,74,31,.34)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Tuning reticle + locked point on the trace while the pointer is on the stage.
      if (!reduceMotion && pointerOnCanvas && energy > 0.01) {
        const px = clamp(pointer, 0, 1) * sw;
        ctx.save();
        ctx.strokeStyle = `rgba(13,13,11,${(0.16 * Math.min(1, energy * 1.4)).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 6]);
        ctx.beginPath();
        ctx.moveTo(px, 9);
        ctx.lineTo(px, sh - 10);
        ctx.stroke();
        ctx.restore();

        ctx.beginPath();
        ctx.moveTo(px, 11);
        ctx.lineTo(px - 4, 4);
        ctx.lineTo(px + 4, 4);
        ctx.closePath();
        ctx.fillStyle = '#FF4A1F';
        ctx.fill();

        const pidx = clamp(Math.round(clamp(pointer, 0, 1) * (pts.length - 1)), 0, pts.length - 1);
        const [wx, wy] = pts[pidx];
        ctx.beginPath();
        ctx.arc(wx, wy, 3.1, 0, Math.PI * 2);
        ctx.fillStyle = '#FF4A1F';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(wx, wy, 8 + energy * 2, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,74,31,.36)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Expanding shock ellipses from clicks on the hero.
      for (const ripple of ripples) {
        const progress = ripple.t / 0.95;
        const alpha = Math.pow(1 - progress, 2) * 0.42;
        if (alpha <= 0.004) continue;
        const rx = ripple.x * sw;
        const ry = sh * 0.52;
        const radius = progress * sw * 0.42;
        ctx.beginPath();
        ctx.ellipse(rx, ry, radius, radius * 0.42, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255,74,31,${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(rx, ry, radius * 0.62, radius * 0.26, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255,74,31,${(alpha * 0.5).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      const readout = readoutRef.current;
      if (readout) {
        const value = pointer.toFixed(3);
        if (value !== lastReadout) {
          lastReadout = value;
          readout.textContent = value;
        }
      }
    };

    const sizeSignal = () => {
      const rect = canvas.getBoundingClientRect();
      sw = Math.max(1, rect.width);
      sh = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(sw * dpr);
      canvas.height = Math.round(sh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduceMotion) renderSignal();
    };

    const loop = (now: number) => {
      const dt = Math.min((now - lastFrame) / 1000, 0.05);
      lastFrame = now;
      time += dt;
      pointer += (pointerTarget - pointer) * 0.05;
      energy += (energyTarget - energy) * 0.045;
      burst *= 0.965;
      for (const ripple of ripples) ripple.t += dt;
      if (ripples.length) ripples = ripples.filter((ripple) => ripple.t < 0.95);
      renderSignal();
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (reduceMotion || raf || !visible || isMotionPaused()) return;
      lastFrame = performance.now();
      raf = requestAnimationFrame(loop);
    };

    const stop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = null;
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0) return;
      pointerTarget = clamp((event.clientX - rect.left) / rect.width, 0, 1);
      const relY = event.clientY - rect.top;
      pointerOnCanvas = relY >= -18 && relY <= rect.height + 26;
      if (reduceMotion) return;
      energyTarget = 1;
    };

    const onPointerLeave = () => {
      energyTarget = 0;
      pointerOnCanvas = false;
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Element && event.target.closest('a, button')) return;
      burst = Math.min(1.25, burst + 0.95);
      const rect = canvas.getBoundingClientRect();
      const relY = event.clientY - rect.top;
      if (rect.width > 0 && relY >= -40 && relY <= rect.height + 60) {
        const x = clamp((event.clientX - rect.left) / rect.width, 0, 1);
        ripples.push({ x, t: 0 });
        if (ripples.length > 5) ripples.shift();
      }
    };

    hero.addEventListener('pointermove', onPointerMove, { passive: true });
    hero.addEventListener('pointerleave', onPointerLeave);
    hero.addEventListener('pointerdown', onPointerDown);

    let observer: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            visible = entry.isIntersecting;
            if (visible) start();
            else stop();
          });
        },
        { threshold: 0.01 },
      );
      observer.observe(canvas);
    }

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else if (visible) start();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const unsubscribeMotion = subscribeMotion((isPaused) => {
      if (isPaused) stop();
      else if (visible) start();
    });

    let resizeObserver: ResizeObserver | null = null;
    if ('ResizeObserver' in window && stage) {
      resizeObserver = new ResizeObserver(sizeSignal);
      resizeObserver.observe(stage);
    } else {
      window.addEventListener('resize', sizeSignal);
    }

    sizeSignal();
    if (!reduceMotion) start();

    return () => {
      stop();
      unsubscribeMotion();
      hero.removeEventListener('pointermove', onPointerMove);
      hero.removeEventListener('pointerleave', onPointerLeave);
      hero.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      observer?.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener('resize', sizeSignal);
    };
  }, [heroRef, canvasRef, readoutRef]);
}
