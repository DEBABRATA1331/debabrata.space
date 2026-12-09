import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  CATEGORIES,
  CLIENTS,
  STAGE_POSITIONS,
  WORKS,
  type CategoryId,
} from '../data/portfolio';
import { CardArt } from './CardArt';

interface HeroStageProps {
  activeFilter: CategoryId;
  onSelectFilter: (cat: CategoryId) => void;
  onBlip: (freq: number) => void;
}

const MINI_PINS = Array.from({ length: 8 }, (_, i) => 62 + i * 24);

export function HeroStage({
  activeFilter,
  onSelectFilter,
  onBlip,
}: HeroStageProps) {
  const topRef = useRef<HTMLElement | null>(null);
  const chipRef = useRef<HTMLDivElement | null>(null);
  const spinRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const fpRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [zeroGravity, setZeroGravity] = useState(true);
  const [dragging, setDragging] = useState(false);

  // Physics refs for 360° portrait spinner
  const spinState = useRef({ ang: 0, vel: 0, drag: false, lx: 0 });

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    const loop = () => {
      const s = spinState.current;
      if (!s.drag) {
        s.vel *= 0.95;
        s.ang += (still ? 0 : 0.35) + s.vel;
        if (spinRef.current) {
          spinRef.current.style.transform = `rotateY(${s.ang}deg)`;
        }
      }
      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  // Reset gravity drop transforms when resized below mobile breakpoint
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth <= 760) {
        cardRefs.current.forEach((el) => {
          if (el) {
            el.style.transform = '';
          }
        });
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleChipPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    const s = spinState.current;
    s.drag = true;
    s.lx = e.clientX;
    s.vel = 0;
    setDragging(true);
    chipRef.current?.setPointerCapture(e.pointerId);
  };

  const handleChipPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const s = spinState.current;
    if (!s.drag) return;
    const d = e.clientX - s.lx;
    s.lx = e.clientX;
    s.ang += d * 0.6;
    s.vel = d * 0.6;
    if (spinRef.current) {
      spinRef.current.style.transform = `rotateY(${s.ang}deg)`;
    }
  };

  const handleChipPointerEnd = () => {
    spinState.current.drag = false;
    setDragging(false);
  };

  const handleStagePointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (!zeroGravity || !topRef.current) return;
    const r = topRef.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    fpRefs.current.forEach((p, idx) => {
      if (!p) return;
      const z = ((idx % 3) + 1) * 6;
      p.style.transform = `translate(${-x * z * 2}px,${-y * z * 2}px)`;
    });
  };

  const handleToggleGravity = () => {
    const next = !zeroGravity;
    setZeroGravity(next);
    const H = topRef.current?.clientHeight ?? 700;

    cardRefs.current.forEach((c, i) => {
      if (!c) return;
      if (next) {
        c.style.transform = '';
        c.style.transitionTimingFunction = 'cubic-bezier(.2,.8,.3,1)';
      } else {
        const b = c.offsetTop + c.offsetHeight;
        const dropOffset = ((i * 23) % 30);
        const rot = ((i * 37) % 30) - 15;
        c.style.transitionTimingFunction = 'cubic-bezier(.55,0,.85,.35)';
        c.style.transform = `translateY(${H - b - 70 - dropOffset}px) rotate(${rot}deg)`;
      }
    });

    if (!next) {
      fpRefs.current.forEach((p) => {
        if (p) p.style.transform = '';
      });
    }

    onBlip(next ? 880 : 220);
  };

  return (
    <section
      id="top"
      ref={topRef}
      className={zeroGravity ? undefined : 'ground'}
      aria-label="Intro"
      onPointerMove={handleStagePointerMove}
    >
      <div className="hero-t">
        <h1>Debabrata Sahoo</h1>
        <p>
          Head of Business Operations at Crazinos. Vibe coder and proud jugadu: I
          take a raw idea, hack it together fast, and keep pushing until it’s a
          great product.
        </p>
      </div>

      <div
        id="chip"
        ref={chipRef}
        className={dragging ? 'drag' : undefined}
        onPointerDown={handleChipPointerDown}
        onPointerMove={handleChipPointerMove}
        onPointerUp={handleChipPointerEnd}
        onPointerCancel={handleChipPointerEnd}
      >
        <div className="spin" id="spin" ref={spinRef}>
          <div className="face f1">
            <img
              className="me"
              src="/me-jump.webp"
              alt="Debabrata Sahoo mid-leap, swinging a leather bag"
              width={900}
              height={921}
            />
          </div>
          <div className="face f2">
            <img
              src="/me-head.webp"
              alt="Portrait of Debabrata Sahoo in sunglasses against a glowing sun"
              width={800}
              height={875}
            />
          </div>
        </div>
        <div id="mini" aria-hidden="true">
          <svg viewBox="0 0 300 300">
            {MINI_PINS.map((y) => (
              <g key={y}>
                <rect x="18" y={y} width="34" height="10" rx="2" fill="#b9b9c2" />
                <rect x="248" y={y} width="34" height="10" rx="2" fill="#b9b9c2" />
              </g>
            ))}
            <rect x="46" y="40" width="208" height="220" rx="14" fill="#141418" />
            <rect x="46" y="40" width="208" height="12" rx="6" fill="#2a2a31" />
            <circle cx="72" cy="70" r="7" fill="#2a2a31" />
            <rect x="84" y="96" width="132" height="110" rx="8" fill="#ff2a5c" />
            <path d="M84 180 L216 120 V206 H84Z" fill="#000" opacity=".14" />
            <text
              x="150"
              y="160"
              textAnchor="middle"
              fontFamily="Archivo, Inter, sans-serif"
              fontWeight="900"
              fontSize="64"
              fill="#fff"
            >
              DS
            </text>
            <text
              x="150"
              y="238"
              textAnchor="middle"
              fontFamily="Inter, sans-serif"
              fontWeight="600"
              fontSize="14"
              fill="#8a8a95"
            >
              DS-2026 · OPS/R&amp;D
            </text>
          </svg>
        </div>
      </div>

      <div className="hint">Drag me to spin 360°</div>

      <div id="stage">
        {STAGE_POSITIONS.map((p, i) => {
          const w = WORKS[i];
          const isExternal = Boolean(w.u && w.u.startsWith('http'));
          const dimmed = activeFilter !== 'all' && w.c !== activeFilter;
          const fiStyle = {
            '--d': `${7 + (i % 4) * 2}s`,
            '--dl': `-${i * 1.3}s`,
            '--r0': `${p[3]}deg`,
            '--r1': `${p[4]}deg`,
            '--dx': `${(i % 2 ? 1 : -1) * 14}px`,
            '--dy': `${18 + (i % 3) * 8}px`,
          } as CSSProperties;

          const cardStyle = { '--w': `${p[2]}px` } as CSSProperties;
          const captionSub = w.k.split(' · ')[w.c === 'prod' ? 1 : 0];

          return (
            <div
              key={w.id}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className={`fc${dimmed ? ' dim' : ''}`}
              data-c={w.c}
              style={{ left: `${p[0]}%`, top: `${p[1]}%` }}
            >
              <div
                className="fp"
                ref={(el) => {
                  fpRefs.current[i] = el;
                }}
              >
                <div className="fi" style={fiStyle}>
                  <a
                    className="card"
                    href={w.u || '#works'}
                    style={cardStyle}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    onMouseEnter={() => onBlip(380 + ((i * 73) % 400))}
                  >
                    <span className="art">
                      <CardArt work={w} index={i} />
                    </span>
                    <span className="cap">
                      <b>{w.t}</b>
                      {captionSub}
                    </span>
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="side clients">
        <small>Places I’ve built with</small>
        <ul>
          {CLIENTS.map((client) => (
            <li key={client}>{client}</li>
          ))}
        </ul>
      </div>

      <div className="side cats" role="group" aria-label="Filter work" id="cats">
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

      <div className="foot-row">
        <span>2026 © Debabrata Sahoo</span>
        <button
          className="tog"
          id="grav"
          type="button"
          aria-pressed={zeroGravity}
          onClick={handleToggleGravity}
        >
          <span>Zero gravity</span>
          <i />
        </button>
      </div>
    </section>
  );
}
