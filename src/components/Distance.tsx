import { useRef } from 'react';
import { useDistanceScene } from '../hooks/useDistanceScene';

export function Distance() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const valueRef = useRef<HTMLElement>(null);
  const hintRef = useRef<HTMLSpanElement>(null);

  useDistanceScene({
    section: sectionRef,
    stage: stageRef,
    canvas: canvasRef,
    value: valueRef,
    hint: hintRef,
  });

  return (
    <section className="distance" id="distance" data-nav-theme="light" data-nav-bg="ink" ref={sectionRef}>
      <div className="distance__sticky">
        <div className="section-head">
          <span className="label">03, The gap</span>
          <span className="label">(The work)</span>
        </div>
        <div className="distance__stage" id="distance-stage" ref={stageRef}>
          <canvas id="distance-canvas" ref={canvasRef} aria-hidden="true"></canvas>
          <p className="distance__note">
            The work is not to explain the gap.
            <br />
            It is to close it.
          </p>
          <div className="distance__label distance__label--left mono">
            <span>What you are</span>
          </div>
          <div className="distance__label distance__label--right mono">
            <span>How the world sees you</span>
          </div>
          <div className="distance__readout mono" aria-hidden="true">
            <span>Interval</span>
            <span>
              <b id="distance-value" ref={valueRef}>
                100
              </b>
              %
            </span>
          </div>
          <div className="distance__becoming" aria-hidden="true">
            <span className="mono">The distance, closed.</span>
            <p>
              Becoming<span className="distance__dot">.</span>
            </p>
          </div>
        </div>
        <div className="distance__foot mono">
          <span id="distance-hint" ref={hintRef}>
            Scroll to close
          </span>
          <span>The space between</span>
          <span>2026</span>
        </div>
      </div>
    </section>
  );
}
