import { useEffect, useRef, useState } from 'react';
import { useStickyProgress } from '@/hooks/useStickyProgress';
import './ArchPrinciples.css';

const START = 1.6; // seconds: where the line drawing begins in the video
const END = 10.6; // fully rendered again

/**
 * Four principles, one per scroll beat. On the left, the project assembles
 * with the scroll: construction lines draw in, then the render-to-drawing
 * video is scrubbed from bare lines to the finished render.
 */
export function ArchPrinciples({ items, video, poster }) {
  const ref = useRef(null);
  const videoRef = useRef(null);
  const target = useRef(START);
  const [index, setIndex] = useState(0);

  useStickyProgress(ref, (p) => {
    const next = Math.min(items.length - 1, Math.floor(p * items.length));
    setIndex((cur) => (cur === next ? cur : next));
    target.current = START + Math.min(1, Math.max(0, (p - 0.08) / 0.84)) * (END - START);
    const v = videoRef.current;
    if (v && v.readyState >= 1 && Math.abs(v.currentTime - target.current) > 0.03) {
      v.currentTime = target.current;
    }
  });

  // first frame once metadata is in
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return undefined;
    const sync = () => {
      v.currentTime = target.current;
    };
    v.addEventListener('loadedmetadata', sync);
    return () => v.removeEventListener('loadedmetadata', sync);
  }, []);

  const item = items[index];

  return (
    <section ref={ref} className="arch-principles" aria-label="Principles">
      <div className="arch-principles__stage">
        <svg className="arch-principles__lines" viewBox="0 0 600 900" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <path pathLength="1" d="M300 40 L470 250 L300 460 L130 250 Z" />
          <path pathLength="1" d="M300 250 L420 400 L300 550 L180 400 Z" />
          <path pathLength="1" d="M300 440 L470 650 L300 860 L130 650 Z" />
          <path pathLength="1" d="M-200 120 L800 780" />
          <path pathLength="1" d="M800 120 L-200 780" />
          <path pathLength="1" d="M300 0 L300 900" />
        </svg>

        <div className="arch-principles__object">
          <video ref={videoRef} src={video} poster={poster} muted playsInline preload="auto" aria-hidden="true" tabIndex={-1} />
        </div>

        <div className="arch-principles__copy">
          {items.map((it, i) => (
            <div key={it.title} className={`arch-principles__item ${i === index ? 'is-on' : ''}`.trim()} aria-hidden={i !== index}>
              <h3 className="arch-principles__title">{it.title}</h3>
              <p className="arch-principles__text">{it.text}</p>
            </div>
          ))}
        </div>

        <p className="arch-principles__counter" aria-hidden="true">
          <span>{item.step}</span>
          <span>{String(index + 1).padStart(2, '0')}</span>
          <span className="arch-principles__total">{String(items.length).padStart(2, '0')}</span>
        </p>
      </div>
    </section>
  );
}
