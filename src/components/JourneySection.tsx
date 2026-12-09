import { EDUCATION, EXPERIENCE, TIMELINE_ROWS } from '../data/portfolio';

const pct = (year: number) => ((year - 2022) / 5) * 100;

export function JourneySection() {
  return (
    <section className="band" id="path">
      <div className="wrap">
        <div className="sec-h">
          <h2>Journey</h2>
          <p>2022 to now, drawn to scale.</p>
        </div>

        <div className="tl" id="tl">
          <div className="axis">
            <span>2022</span>
            <span>2023</span>
            <span>2024</span>
            <span>2025</span>
            <span>2026</span>
          </div>

          {TIMELINE_ROWS.map((row) => (
            <div key={row.org} className="row">
              <div className="l">
                <b>{row.org}</b>
                {row.role}
              </div>
              <div className="tr">
                <span
                  className={`bar${row.pink ? ' p' : ''}`}
                  style={{
                    left: `${pct(row.start)}%`,
                    width: `${pct(row.end) - pct(row.start)}%`,
                  }}
                >
                  {row.end - row.start > 0.5 ? row.role : ''}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="exp" id="exp">
          {EXPERIENCE.map((item) => (
            <div key={item.role}>
              <h3>{item.role}</h3>
              <p className="w">{item.meta}</p>
              <ul>
                {item.bullets.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="edu">
          {EDUCATION.map((item) => (
            <div key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
