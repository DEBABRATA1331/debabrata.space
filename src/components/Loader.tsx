import { useEffect, useState } from 'react';

export function Loader() {
  const [out, setOut] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const outDelay = reduced ? 150 : 1500;
    const removeDelay = reduced ? 350 : 2600;

    const t1 = window.setTimeout(() => setOut(true), outDelay);
    const t2 = window.setTimeout(() => setGone(true), removeDelay);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  if (gone) return null;

  return (
    <div id="loader" className={out ? 'out' : undefined} aria-hidden="true">
      <svg viewBox="0 0 200 80">
        <ellipse
          cx="100"
          cy="40"
          rx="92"
          ry="30"
          fill="none"
          stroke="#0b0b0d"
          strokeWidth="12"
        />
        <text
          x="100"
          y="54"
          textAnchor="middle"
          fontFamily="Archivo, Inter, sans-serif"
          fontWeight="900"
          fontSize="40"
          fill="#0b0b0d"
        >
          DS
        </text>
      </svg>
    </div>
  );
}
