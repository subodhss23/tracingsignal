import { useState, type CSSProperties } from 'react';
import { capabilities } from '../data/site';

export function Capabilities() {
  const [openId, setOpenId] = useState<number | null>(null);

  return (
    <section className="section caps" id="capabilities" data-nav-theme="dark" data-nav-bg="bone">
      <div className="section-head" data-reveal>
        <span className="label">02, The architecture</span>
        <span className="label">Systems, intelligence, execution</span>
      </div>
      <div className="caps__intro">
        <h2 className="mask-lines">
          <span className="line" style={{ '--i': 0 } as CSSProperties}>
            <span className="line__in">Make ambition</span>
          </span>
          <span className="line" style={{ '--i': 1 } as CSSProperties}>
            <span className="line__in">
              <em>operational.</em>
            </span>
          </span>
        </h2>
        <p data-reveal style={{ '--d': '.1s' } as CSSProperties}>
          Identity is only one dimension of evolution. Behind every exceptional organization lies an
          architecture of systems, intelligence, and execution.
        </p>
      </div>
      <div className="caps__list">
        {capabilities.map((cap) => {
          const isOpen = openId === cap.id;
          const detailId = `cap-${cap.id}`;
          return (
            <div className={`cap${cap.ai ? ' cap--ai' : ''}${isOpen ? ' is-open' : ''}`} key={cap.id}>
              <button
                className="cap__row"
                type="button"
                aria-expanded={isOpen}
                aria-controls={detailId}
                onClick={() => setOpenId(isOpen ? null : cap.id)}
              >
                <span className="cap__num mono">{String(cap.id).padStart(2, '0')}</span>
                <span className="cap__title">{cap.title}</span>
                <span className="cap__sub">{cap.sub}</span>
                <span className="cap__plus" aria-hidden="true">
                  +
                </span>
              </button>
              <div className="cap__detail" id={detailId}>
                <div className="cap__detail-in">
                  <div className="cap__detail-body">
                    <p>{cap.description}</p>
                    <div className="cap__tags">
                      {cap.tags.map((tag, index) => (
                        <span key={tag} style={{ '--tag-i': index } as CSSProperties}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
