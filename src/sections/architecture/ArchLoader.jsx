import { useEffect, useRef, useState } from 'react';
import './ArchLoader.css';

const KEY = 'synth:arch-loaded';

/** Opening screen: a black band with words building up and a counter to 100%, then the band floods the screen and lifts. Once per session. */
export function ArchLoader({ words, top, bottom }) {
  const [state, setState] = useState(() => {
    if (typeof window === 'undefined') return 'done';
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return reduce || sessionStorage.getItem(KEY) ? 'done' : 'loading';
  });
  const [pct, setPct] = useState(0);
  const timer = useRef(0);

  useEffect(() => {
    if (state !== 'loading') return undefined;
    const root = document.documentElement;
    root.style.overflow = 'hidden';
    const start = performance.now();
    const duration = 1900;
    let frame = 0;
    const tick = (now) => {
      const k = Math.min(1, (now - start) / duration);
      setPct(Math.round((1 - (1 - k) ** 3) * 100));
      if (k < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setState('leaving');
        timer.current = window.setTimeout(() => {
          sessionStorage.setItem(KEY, '1');
          setState('done');
        }, 1100);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      root.style.overflow = '';
    };
  }, [state]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  if (state === 'done') return null;
  const shown = Math.min(words.length, Math.floor(pct / (100 / words.length)) + 1);

  return (
    <div className={`arch-loader ${state === 'leaving' ? 'is-leaving' : ''}`.trim()} aria-hidden="true">
      <p className="arch-loader__top">{top}</p>
      <div className="arch-loader__band">
        <p className="arch-loader__words">
          {words.map((w, i) => (
            <span key={i} className={i < shown ? 'is-on' : ''}>{w}</span>
          ))}
        </p>
      </div>
      <p className="arch-loader__pct">Loading {pct}%</p>
      <p className="arch-loader__bottom">{bottom}</p>
    </div>
  );
}
