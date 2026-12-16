import { useEffect, type RefObject } from 'react';
import { isMotionPaused, subscribeMotion } from '../lib/motion';

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

type DistanceRefs = {
  section: RefObject<HTMLElement | null>;
  stage: RefObject<HTMLDivElement | null>;
  canvas: RefObject<HTMLCanvasElement | null>;
  value: RefObject<HTMLElement | null>;
  hint: RefObject<HTMLSpanElement | null>;
};

/**
 * The gap section: a sticky scroll scene where the interval between "what you
 * are" and "how the world sees you" closes as the visitor scrolls, on desktop,
 * tablet and mobile alike, with pointer and tap ripples on the trace. Only
 * prefers-reduced-motion falls back to a static 88% panel.
 */
export function useDistanceScene(refs: DistanceRefs) {
  const { section: sectionRef, stage: stageRef, canvas: canvasRef, value: valueRef, hint: hintRef } =
    refs;

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!section || !stage || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let dw = 0;
    let dh = 0;
    let dpr = 1;
    let dtime = 0;
    let dlast = performance.now();
    let raf: number | null = null;
    let visible = true;
    let pointerX = 0.5;
    let pointerTarget = 0.5;
    let energy = 0;
    let energyTarget = 0;
    let distanceTarget = 0;
    let distanceProgress = 0;
    let lastPercent = -1;
    let tapBoost = 0;
    let ripples: Array<{ x: number; t: number }> = [];

    const isStatic = () => reduceMotion;

    const setDistanceMeta = (close: number) => {
      const c = clamp(close, 0, 1);
      section.style.setProperty('--close', c.toFixed(4));

      const percent = Math.round((1 - c) * 100);
      if (valueRef.current && percent !== lastPercent) {
        lastPercent = percent;
        valueRef.current.textContent = String(percent);
      }

      const nextHint = isStatic() || c > 0.9 ? 'The distance is the work.' : 'Scroll to close';
      if (hintRef.current && hintRef.current.textContent !== nextHint) {
        hintRef.current.textContent = nextHint;
      }
    };

    const render = () => {
      if (!dw || !dh) return;
      ctx.clearRect(0, 0, dw, dh);

      const p = clamp(distanceProgress, 0, 1);
      const mid = dh * 0.54;
      const cx = dw / 2;
      const left = dw * (0.07 + p * 0.43);
      const right = dw * (0.93 - p * 0.43);
      const span = Math.max(0.001, right - left);

      const maxR = Math.max(dw * 0.62, dh * 0.92);
      for (let i = 0; i < 16; i += 1) {
        const rr =
          maxR *
          ((i + 1) / 16) *
          (0.78 + 0.06 * Math.sin(dtime * 0.45 + i * 0.5)) *
          (1 - p * 0.38);
        ctx.beginPath();
        ctx.ellipse(cx, mid, rr, rr * 0.4, 0, 0, Math.PI * 2);
        const alpha = 0.04 + (1 - i / 16) * 0.075 + Math.max(0, p - 0.65) * 0.05;
        ctx.strokeStyle = `rgba(117,128,255,${alpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      ctx.strokeStyle = 'rgba(237,234,226,.06)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx, dh * 0.18);
      ctx.lineTo(cx, dh * 0.86);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(237,234,226,.045)';
      ctx.lineWidth = 1;
      for (let l = 1; l < 5; l += 1) {
        const yy = dh * (0.14 + l * 0.18);
        ctx.beginPath();
        ctx.moveTo(dw * 0.03, yy);
        ctx.lineTo(dw * 0.97, yy);
        ctx.stroke();
      }

      ctx.strokeStyle = 'rgba(237,234,226,.13)';
      for (let x = 0; x <= dw; x += dw / 48) {
        ctx.beginPath();
        ctx.moveTo(x, mid - 4);
        ctx.lineTo(x, mid + 4);
        ctx.stroke();
      }

      const n = 180;
      const pts: Array<[number, number]> = new Array(n);
      const amp = dh * 0.014 * (1 - p * 0.8);
      for (let j = 0; j < n; j += 1) {
        const nx = j / (n - 1);
        const xx = left + span * nx;
        let wave =
          Math.sin(nx * Math.PI * 2.1 + dtime * 1.2) * amp +
          Math.sin(nx * Math.PI * 5.3 - dtime * 0.7) * amp * 0.4;
        const d = nx - pointerX;
        wave += Math.exp(-(d * d) / 0.006) * 12 * energy * Math.sin(dtime * 1.8);
        wave += Math.exp(-(d * d) / 0.006) * 30 * tapBoost * Math.sin(dtime * 2.4);
        pts[j] = [xx, mid + wave];
      }

      const linePath = () => {
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length; i += 1) ctx.lineTo(pts[i][0], pts[i][1]);
      };

      linePath();
      ctx.strokeStyle = 'rgba(237,234,226,.7)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      const gx = ((dtime * 0.09) % 1.45) - 0.2;
      const gleft = left + span * (gx - 0.14);
      const gright = left + span * (gx + 0.14);
      const grad = ctx.createLinearGradient(gleft, 0, gright, 0);
      grad.addColorStop(0, 'rgba(255,74,31,0)');
      grad.addColorStop(0.45, 'rgba(255,74,31,.95)');
      grad.addColorStop(1, 'rgba(255,74,31,0)');
      linePath();
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.8;
      ctx.stroke();

      const headIndex = Math.round(clamp(gx, 0, 1) * (n - 1));
      const hx = pts[headIndex][0];
      const hy = pts[headIndex][1];
      ctx.beginPath();
      ctx.arc(hx, hy, 2.4, 0, Math.PI * 2);
      ctx.fillStyle = '#FF4A1F';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(hx, hy, 8, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,74,31,.35)';
      ctx.lineWidth = 1;
      ctx.stroke();

      [left, right].forEach((ex) => {
        ctx.beginPath();
        ctx.arc(ex, mid, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = '#FF4A1F';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(ex, mid, 10 + p * 4, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,74,31,.32)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.strokeStyle = 'rgba(255,74,31,.22)';
        ctx.beginPath();
        ctx.moveTo(ex, mid - 22);
        ctx.lineTo(ex, mid + 22);
        ctx.stroke();
      });

      if (p > 0.45) {
        const gp = clamp((p - 0.45) / 0.55, 0, 1);
        const rad = 30 + gp * 110;
        const rg = ctx.createRadialGradient(cx, mid, 0, cx, mid, rad);
        rg.addColorStop(0, `rgba(255,74,31,${(0.28 * gp).toFixed(3)})`);
        rg.addColorStop(1, 'rgba(255,74,31,0)');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(cx, mid, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      if (p > 0.9) {
        const lock = clamp((p - 0.9) / 0.1, 0, 1);
        const arm = 28 + (1 - lock) * 18;
        const corner = 12;
        ctx.save();
        ctx.strokeStyle = `rgba(237,234,226,${(0.58 * lock).toFixed(3)})`;
        ctx.lineWidth = 1;
        ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as Array<[number, number]>).forEach(([sx, sy]) => {
          const bx = cx + sx * arm;
          const by = mid + sy * arm;
          ctx.beginPath();
          ctx.moveTo(bx - sx * corner, by);
          ctx.lineTo(bx, by);
          ctx.lineTo(bx, by - sy * corner);
          ctx.stroke();
        });
        ctx.restore();

        for (let ring = 0; ring < 2; ring += 1) {
          const pulse = (dtime * 0.55 + ring * 0.5) % 1;
          const pulseRadius = 18 + pulse * Math.min(dw, dh) * 0.22;
          const pulseAlpha = (1 - pulse) * lock * 0.32;
          ctx.beginPath();
          ctx.arc(cx, mid, pulseRadius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255,74,31,${pulseAlpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Tap / click ripples from touch and pointer interactions on the stage.
      for (const ripple of ripples) {
        const progress = ripple.t / 0.9;
        const alpha = Math.pow(1 - progress, 2) * 0.42;
        if (alpha <= 0.004) continue;
        const rx = ripple.x * dw;
        const radius = progress * Math.min(dw, dh) * 0.44;
        ctx.beginPath();
        ctx.ellipse(rx, mid, radius, radius * 0.42, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255,74,31,${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(rx, mid, radius * 0.62, radius * 0.26, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255,74,31,${(alpha * 0.5).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    };

    const sizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      dw = Math.max(1, rect.width);
      dh = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(dw * dpr);
      canvas.height = Math.round(dh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduceMotion) render();
    };

    const updateDistance = () => {
      if (isStatic()) {
        distanceTarget = 0.12;
        distanceProgress = 0.12;
        setDistanceMeta(0.12);
        if (hintRef.current) hintRef.current.textContent = 'The distance is the work.';
        if (reduceMotion) render();
        return;
      }

      const max = Math.max(1, section.offsetHeight - window.innerHeight);
      const rect = section.getBoundingClientRect();
      const p = clamp(-rect.top / max, 0, 1);
      distanceTarget = p;
      if (hintRef.current) hintRef.current.textContent = 'Scroll to close';
    };

    const layoutDistance = () => {
      const staticMode = isStatic();
      section.classList.toggle('is-static', staticMode);
      if (staticMode) {
        section.style.height = '';
      } else {
        section.style.height = `${window.innerHeight + Math.round(window.innerHeight * 1.15)}px`;
      }
      updateDistance();
    };

    const loop = (now: number) => {
      const dt = Math.min((now - dlast) / 1000, 0.05);
      dlast = now;
      dtime += dt;
      distanceProgress += (distanceTarget - distanceProgress) * 0.1;
      if (Math.abs(distanceTarget - distanceProgress) < 0.0005) {
        distanceProgress = distanceTarget;
      }
      setDistanceMeta(distanceProgress);
      pointerX += (pointerTarget - pointerX) * 0.06;
      energy += (energyTarget - energy) * 0.05;
      tapBoost *= Math.exp(-dt * 4.2);
      for (const ripple of ripples) ripple.t += dt;
      if (ripples.length) ripples = ripples.filter((ripple) => ripple.t < 0.9);
      render();
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (reduceMotion || raf || !visible || isMotionPaused()) return;
      dlast = performance.now();
      raf = requestAnimationFrame(loop);
    };

    const stop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = null;
      }
    };

    const onStagePointerMove = (event: PointerEvent) => {
      if (reduceMotion) return;
      const rect = stage.getBoundingClientRect();
      if (rect.width <= 0) return;
      pointerTarget = clamp((event.clientX - rect.left) / rect.width, 0, 1);
      energyTarget = 1;
    };
    const onStagePointerLeave = () => {
      energyTarget = 0;
    };
    const onStagePointerDown = (event: PointerEvent) => {
      if (reduceMotion) return;
      const rect = stage.getBoundingClientRect();
      if (rect.width <= 0) return;
      pointerTarget = clamp((event.clientX - rect.left) / rect.width, 0, 1);
      pointerX = pointerTarget;
      energyTarget = 1;
      tapBoost = 1;
      ripples.push({ x: pointerTarget, t: 0 });
      if (ripples.length > 5) ripples.shift();
    };
    const onStagePointerUp = () => {
      energyTarget = 0;
    };
    stage.addEventListener('pointermove', onStagePointerMove, { passive: true });
    stage.addEventListener('pointerleave', onStagePointerLeave);
    stage.addEventListener('pointerdown', onStagePointerDown);
    stage.addEventListener('pointerup', onStagePointerUp);
    stage.addEventListener('pointercancel', onStagePointerUp);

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

    let queued = false;
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        updateDistance();
        if (!isStatic() && isMotionPaused()) {
          distanceProgress = distanceTarget;
          setDistanceMeta(distanceProgress);
          render();
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    let resizeTimer: number | undefined;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        layoutDistance();
        sizeCanvas();
      }, 140);
    };
    window.addEventListener('resize', onResize);

    let resizeObserver: ResizeObserver | null = null;
    if ('ResizeObserver' in window) {
      resizeObserver = new ResizeObserver(sizeCanvas);
      resizeObserver.observe(stage);
    }

    const relayout = () => {
      layoutDistance();
      sizeCanvas();
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(relayout).catch(() => undefined);
    }
    const lateTimer = window.setTimeout(relayout, 1800);

    relayout();
    if (!reduceMotion) start();

    return () => {
      stop();
      window.clearTimeout(resizeTimer);
      window.clearTimeout(lateTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      stage.removeEventListener('pointermove', onStagePointerMove);
      stage.removeEventListener('pointerleave', onStagePointerLeave);
      stage.removeEventListener('pointerdown', onStagePointerDown);
      stage.removeEventListener('pointerup', onStagePointerUp);
      stage.removeEventListener('pointercancel', onStagePointerUp);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      unsubscribeMotion();
      observer?.disconnect();
      resizeObserver?.disconnect();
    };
  }, [sectionRef, stageRef, canvasRef, valueRef, hintRef]);
}
