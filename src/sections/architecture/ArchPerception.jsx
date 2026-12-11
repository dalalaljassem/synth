import { useMemo, useRef, useState } from 'react';
import { useStickyProgress } from '@/hooks/useStickyProgress';
import './ArchPerception.css';

const COLS = 8;
const ROWS = 6;

/**
 * Dark intro: three words light up one by one, then the camera falls into a
 * field of wireframe cubes with words on their faces, all driven by scroll.
 */
export function ArchPerception({ words, cubeWords }) {
  const ref = useRef(null);
  const [phase, setPhase] = useState(0);

  useStickyProgress(ref, (p) => {
    const next = p < 0.06 ? 0 : p < 0.13 ? 1 : p < 0.2 ? 2 : 3;
    setPhase((cur) => (cur === next ? cur : next));
  });

  const cubes = useMemo(
    () =>
      Array.from({ length: COLS * ROWS }, (_, i) => ({
        top: cubeWords[i % cubeWords.length],
        side: cubeWords[(i * 3 + 2) % cubeWords.length],
        lit: i % 7 === 3 || i % 11 === 5,
      })),
    [cubeWords],
  );

  return (
    <section ref={ref} className="arch-perception" aria-label={words.join(' ')}>
      <div className="arch-perception__stage">
        <div className="arch-perception__space" aria-hidden="true">
          <div className="arch-perception__field" style={{ '--cols': COLS }}>
            {cubes.map((cube, i) => (
              <div key={i} className={`arch-cube ${cube.lit ? 'is-lit' : ''}`.trim()}>
                <span className="arch-cube__face arch-cube__face--front" />
                <span className="arch-cube__face arch-cube__face--top">{cube.top}</span>
                <span className="arch-cube__face arch-cube__face--side">{cube.side}</span>
              </div>
            ))}
          </div>
        </div>

        <p className={`arch-perception__words ${phase === 3 ? 'is-gone' : ''}`.trim()}>
          {words.map((word, i) => (
            <span key={word} className={i <= Math.min(phase, 2) ? 'is-on' : ''}>{word}</span>
          ))}
        </p>
      </div>
    </section>
  );
}
