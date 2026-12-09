import type { CSSProperties } from 'react';
import { BUILDS } from '../data/portfolio';

export function BuildsSection() {
  return (
    <section className="band" id="builds">
      <div className="wrap">
        <div className="sec-h">
          <h2>Builds, in depth</h2>
          <p>
            Everything here I designed and vibe-coded myself, from first idea to
            live link.
          </p>
        </div>

        {BUILDS.map((build) => (
          <article
            key={build.id}
            className="dd"
            id={build.id}
            style={{ '--c': build.accent } as CSSProperties}
          >
            <div>
              <h3>{build.title}</h3>
              <p className="tag">{build.tag}</p>
              <p className="lede">{build.lede}</p>
              {build.cta && (
                <a
                  className="btn"
                  href={build.cta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {build.cta.label}
                </a>
              )}
              <div className="facts">
                {build.facts.map((fact) => (
                  <div key={fact.label}>
                    <b>{fact.value}</b>
                    <span>{fact.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {build.features && (
              <div className="fg">
                {build.features.map((group) => (
                  <div key={group.title}>
                    <h4>{group.title}</h4>
                    <ul>
                      {group.items.map((item, idx) => (
                        <li key={idx}>
                          {group.title === 'How it plays' ||
                          group.title === 'Competitive layer' ? (
                            <>
                              {item.text}
                              {item.bold && <b>{item.bold}</b>}
                              {group.title === 'How it plays' && item.bold
                                ? ' board'
                                : ''}
                            </>
                          ) : (
                            <>
                              {item.bold && <b>{item.bold}</b>}
                              {item.text}
                            </>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {build.labs && (
              <div className="labs">
                {build.labs.map((lab) => (
                  <div
                    key={lab.title}
                    className="lab"
                    style={{ '--c': lab.accent } as CSSProperties}
                  >
                    <h4>{lab.title}</h4>
                    <p className="tag">{lab.tag}</p>
                    <ul>
                      {lab.bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                    <a href={lab.href} target="_blank" rel="noopener noreferrer">
                      {lab.linkLabel}
                    </a>
                  </div>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
