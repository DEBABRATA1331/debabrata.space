import { CATEGORIES, WORKS, type CategoryId } from '../data/portfolio';
import { CardArt } from './CardArt';

interface WorksSectionProps {
  activeFilter: CategoryId;
  onSelectFilter: (cat: CategoryId) => void;
  onBlip: (freq: number) => void;
}

export function WorksSection({
  activeFilter,
  onSelectFilter,
  onBlip,
}: WorksSectionProps) {
  return (
    <section className="band" id="works">
      <div className="wrap">
        <div className="sec-h">
          <h2>Works</h2>
          <p>
            Roles, products, games and apps. Filter with the list in the stage
            above or the chips here.
          </p>
        </div>

        <div
          className="cats cats-inline"
          id="cats2"
          role="group"
          aria-label="Filter work"
        >
          {CATEGORIES.map(([id, label]) => (
            <button
              key={id}
              type="button"
              data-f={id}
              aria-pressed={activeFilter === id}
              onClick={() => {
                onSelectFilter(id);
                onBlip(520);
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <div id="grid">
          {WORKS.map((w, index) => {
            const hidden = activeFilter !== 'all' && w.c !== activeFilter;
            const isExternal = Boolean(w.u && w.u.startsWith('http'));
            const linkLabel = w.u
              ? w.u.startsWith('#')
                ? 'Details ↓'
                : w.u.includes('canva')
                  ? 'Open in Canva ↗'
                  : 'Live site ↗'
              : null;

            return (
              <article
                key={w.id}
                className={`tile${hidden ? ' hide' : ''}`}
                data-c={w.c}
              >
                <div className="art">
                  <CardArt work={w} index={index} />
                </div>
                <div className="tx">
                  <h3>{w.t}</h3>
                  <div className="k">{w.k}</div>
                  <p>{w.d}</p>
                  <div className="gos">
                    {w.u && linkLabel && (
                      <a
                        className="go"
                        href={w.u}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                      >
                        {linkLabel}
                      </a>
                    )}
                    {w.dd && (
                      <a className="go" href={w.dd}>
                        Deep dive ↓
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
