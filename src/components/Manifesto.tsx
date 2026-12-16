import { useRef } from 'react';
import { useManifestoScene } from '../hooks/useManifestoScene';

export function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const wordsRef = useRef<Array<HTMLSpanElement | null>>([]);

  useManifestoScene(sectionRef, textRef, wordsRef);

  const setWord = (index: number) => (el: HTMLSpanElement | null) => {
    wordsRef.current[index] = el;
  };

  return (
    <section
      className="manifesto"
      data-nav-theme="dark"
      data-nav-bg="orange"
      id="manifesto"
      ref={sectionRef}
    >
      <div className="section-head">
        <span className="label">A note on modernization</span>
        <span className="label">(Not a manifesto)</span>
      </div>
      <p className="manifesto__text" id="manifesto-text" ref={textRef}>
        <span className="m-line">
          <em className="mark">
            <span className="w" ref={setWord(0)}>
              Engineer
            </span>
          </em>
        </span>
        <span className="m-line m-indent">
          <span className="w" ref={setWord(1)}>
            what
          </span>{' '}
          <span className="w" ref={setWord(2)}>
            comes
          </span>
        </span>
        <span className="m-line">
          <span className="w" ref={setWord(3)}>
            next.
          </span>
        </span>
      </p>
      <div className="manifesto__foot">
        <p className="manifesto__support">
          The future will not distinguish between organizations that use technology and those that
          do not. It will distinguish between those that leverage it exceptionally well, and those
          that fail to realize its potential.
        </p>
        <div className="manifesto__sign mono">
          <span>Tracing Signal, California, 2026</span>
          <span>End of note</span>
        </div>
      </div>
    </section>
  );
}
