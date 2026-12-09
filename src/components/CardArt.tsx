import { useMemo, type ReactNode } from 'react';
import type { WorkItem } from '../data/portfolio';

interface CardArtProps {
  work: WorkItem;
  index: number;
}

export function CardArt({ work, index }: CardArtProps) {
  const fg = work.dark ? '#0b0b0d' : '#ffffff';

  const shapes = useMemo(() => {
    let seed = (index + 1) * 1013 + 7;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };

    const nodes: ReactNode[] = [];
    if (work.a === 'rings') {
      for (let i = 6; i > 0; i--) {
        nodes.push(
          <circle
            key={`r-${i}`}
            cx={150}
            cy={190}
            r={i * 26}
            fill="none"
            stroke={fg}
            strokeOpacity={0.15 + i * 0.08}
            strokeWidth={10}
          />
        );
      }
    } else if (work.a === 'grid') {
      for (let x = 0; x < 8; x++) {
        for (let y = 0; y < 6; y++) {
          const w = rnd() * 22 + 6;
          const h = rnd() * 22 + 6;
          const op = rnd() * 0.6 + 0.2;
          nodes.push(
            <rect
              key={`g-${x}-${y}`}
              x={12 + x * 36}
              y={12 + y * 36}
              width={w}
              height={h}
              fill={fg}
              opacity={op}
            />
          );
        }
      }
    } else if (work.a === 'waves') {
      for (let i = 0; i < 7; i++) {
        nodes.push(
          <path
            key={`w-${i}`}
            d={`M-10 ${40 + i * 30} Q 75 ${10 + i * 30} 150 ${40 + i * 30} T 310 ${40 + i * 30}`}
            fill="none"
            stroke={fg}
            strokeWidth={8}
            opacity={0.25 + i * 0.1}
          />
        );
      }
    } else if (work.a === 'dots') {
      for (let i = 0; i < 70; i++) {
        const cx = rnd() * 300;
        const cy = rnd() * 225;
        const r = rnd() * 10 + 2;
        const op = rnd() * 0.7 + 0.2;
        nodes.push(
          <circle key={`d-${i}`} cx={cx} cy={cy} r={r} fill={fg} opacity={op} />
        );
      }
    } else if (work.a === 'bars') {
      for (let i = 0; i < 10; i++) {
        const h = 40 + rnd() * 160;
        nodes.push(
          <rect
            key={`b-${i}`}
            x={10 + i * 29}
            y={225 - h}
            width={20}
            height={h}
            fill={fg}
            opacity={0.3 + i * 0.07}
          />
        );
      }
    }
    return nodes;
  }, [work.a, fg, index]);

  return (
    <svg viewBox="0 0 300 225" preserveAspectRatio="xMidYMid slice">
      <rect width="300" height="225" fill={work.bg} />
      {shapes}
      <text
        x="16"
        y="44"
        fontFamily="Archivo, Inter, sans-serif"
        fontWeight="900"
        fontSize="30"
        fill={fg}
      >
        {work.t.split(' ')[0]}
      </text>
    </svg>
  );
}
