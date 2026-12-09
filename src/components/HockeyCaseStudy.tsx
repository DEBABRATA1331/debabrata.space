import { useMemo, useState } from 'react';
import { HOCKEY_SPECS, HOCKEY_STEPS } from '../data/portfolio';

interface HockeyCaseStudyProps {
  onBlip: (freq: number) => void;
}

const CRICKET_SECTORS = [
  { label: '4', angle: 305 },
  { label: '2', angle: 352 },
  { label: '6', angle: 38 },
  { label: 'OUT', angle: 125 },
  { label: '0', angle: 170 },
  { label: '1', angle: 212 },
];

export function HockeyCaseStudy({ onBlip }: HockeyCaseStudyProps) {
  const [spinAngle, setSpinAngle] = useState(0);
  const [outcome, setOutcome] = useState<string | null>(null);

  const checkerNodes = useMemo(() => {
    const nodes: {
      key: string;
      x: number;
      y: number;
      dark: boolean;
      piece?: string;
    }[] = [];

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const x = 57 + c * 25;
        const y = 50 + r * 25;
        const dark = (r + c) % 2 === 1;
        const piece =
          dark && (r < 2 || r > 5) ? (r < 2 ? '#ff2a5c' : '#7b2cff') : undefined;
        nodes.push({ key: `${r}-${c}`, x, y, dark, piece });
      }
    }
    return nodes;
  }, []);

  const handleSpin = () => {
    const pick =
      CRICKET_SECTORS[Math.floor(Math.random() * CRICKET_SECTORS.length)];
    // Spin forward at least 2 full turns from current angle and land cleanly on sector
    const currentMod = ((spinAngle % 360) + 360) % 360;
    const deltaToTarget = ((pick.angle - currentMod + 360) % 360) + 720;
    setSpinAngle((prev) => prev + deltaToTarget);
    setOutcome(pick.label);
    onBlip(pick.label === 'OUT' ? 240 : pick.label === '6' ? 880 : 620);
  };

  return (
    <section className="band" id="hockey">
      <div className="wrap">
        <div className="sec-h">
          <h2>Case study: String Hockey 3-in-1</h2>
          <p>
            Turning a single-game board into three games without changing the
            board, so the same box sells for more.
          </p>
        </div>

        <div className="views">
          <figure>
            <svg
              viewBox="0 0 585 300"
              role="img"
              aria-label="Front view: string hockey board with wooden frame, centre divider and two strings"
            >
              <rect x="6" y="6" width="573" height="288" rx="14" fill="#9a6a3c" />
              <rect x="22" y="22" width="541" height="256" rx="6" fill="#e9cfa3" />
              <g fill="#7b2cff" opacity=".85">
                <path d="M80 150 l40 -26 v14 h40 v24 h-40 v14z" />
                <path d="M505 150 l-40 -26 v14 h-40 v24 h40 v14z" />
              </g>
              <rect x="286" y="22" width="13" height="256" fill="#9a6a3c" />
              <rect x="286" y="128" width="13" height="44" fill="#e9cfa3" />
              <line
                x1="22"
                y1="100"
                x2="563"
                y2="100"
                stroke="#222"
                strokeWidth="2"
              />
              <line
                x1="22"
                y1="200"
                x2="563"
                y2="200"
                stroke="#222"
                strokeWidth="2"
              />
              <circle cx="200" cy="150" r="12" fill="#16121f" />
              <text
                x="292"
                y="72"
                textAnchor="middle"
                fontFamily="Archivo, Inter, sans-serif"
                fontWeight="900"
                fontSize="28"
                fill="#7b2cff"
              >
                STRING HOCKEY
              </text>
            </svg>
            <figcaption>Front: the original game, unchanged</figcaption>
          </figure>

          <figure>
            <svg
              className="hockey-back-svg"
              viewBox="0 0 585 300"
              role="img"
              aria-label="Back view: mini checkers on the left half, paper cricket with an interactive arrow spinner on the right half"
              onClick={handleSpin}
            >
              <rect x="6" y="6" width="573" height="288" rx="14" fill="#9a6a3c" />
              <rect x="22" y="22" width="541" height="256" rx="6" fill="#fff" />
              <g id="ck">
                {checkerNodes.map((cell) => (
                  <g key={cell.key}>
                    <rect
                      x={cell.x}
                      y={cell.y}
                      width="25"
                      height="25"
                      fill={cell.dark ? '#16121f' : '#f1ebff'}
                    />
                    {cell.piece && (
                      <circle
                        cx={cell.x + 12.5}
                        cy={cell.y + 12.5}
                        r="8"
                        fill={cell.piece}
                      />
                    )}
                  </g>
                ))}
              </g>
              <line
                x1="292"
                y1="32"
                x2="292"
                y2="268"
                stroke="#ddd"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
              <ellipse cx="440" cy="150" rx="110" ry="100" fill="#3aa356" />
              <ellipse cx="440" cy="150" rx="40" ry="62" fill="#d8c48a" />
              <g
                fontFamily="Archivo, Inter, sans-serif"
                fontWeight="800"
                fontSize="15"
                fill="#fff"
                textAnchor="middle"
              >
                <text x="440" y="70">4</text>
                <text x="530" y="155">6</text>
                <text x="440" y="240">OUT</text>
                <text x="350" y="155">1</text>
                <text x="505" y="90">2</text>
                <text x="375" y="215">0</text>
              </g>
              <g
                className="cricket-spinner"
                style={{ transform: `rotate(${spinAngle}deg)` }}
              >
                <path
                  d="M440 150 L500 108"
                  stroke="#16121f"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <path
                  d="M500 108 l-16 0 l8 12z"
                  fill="#16121f"
                  transform="rotate(-35 500 108)"
                />
                <circle cx="440" cy="150" r="9" fill="#ff2a5c" />
              </g>
            </svg>
            <figcaption>
              <span>
                Back: a sticker with mini checkers and arrow-spin paper cricket
              </span>
              <button
                type="button"
                className="spin-btn"
                onClick={handleSpin}
              >
                Spin cricket arrow
              </button>
              {outcome && (
                <span className="spin-result">
                  {outcome === 'OUT' ? 'Howzat — OUT!' : `Scored: ${outcome}`}
                </span>
              )}
            </figcaption>
          </figure>
        </div>

        <div className="hk">
          <div>
            <table className="spec">
              <tbody>
                {HOCKEY_SPECS.map(([label, value]) => (
                  <tr key={label}>
                    <th>{label}</th>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="price">
              <s>₹550</s>→ ₹599
              <span>average selling price today vs 3-in-1 target</span>
            </div>
          </div>

          <ol className="steps">
            {HOCKEY_STEPS.map((step, i) => (
              <li key={step.title}>
                <i>{i + 1}</i>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
