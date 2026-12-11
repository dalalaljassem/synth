import { useLayoutEffect, useRef, useState } from 'react';
import { useStickyProgress } from '@/hooks/useStickyProgress';
import './ArchServices.css';

/**
 * A row of service names slides so the current one sits on the centre line,
 * lit white; its image opens as a strip below it while you scroll that step.
 */
export function ArchServices({ items }) {
  const ref = useRef(null);
  const row = useRef(null);
  const words = useRef([]);
  const [index, setIndex] = useState(0);
  const [shift, setShift] = useState(0);

  useStickyProgress(ref, (p) => {
    const scaled = Math.min(items.length - 0.0001, p * items.length);
    const next = Math.floor(scaled);
    ref.current?.style.setProperty('--local', (scaled - next).toFixed(4));
    setIndex((cur) => (cur === next ? cur : next));
  });

  useLayoutEffect(() => {
    const measure = () => {
      const word = words.current[index];
      if (word && row.current) setShift(row.current.parentElement.clientWidth / 2 - word.offsetLeft);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [index]);

  const item = items[index];

  return (
    <section id="services" ref={ref} className="arch-services" aria-label="Services">
      <div className="arch-services__stage">
        <h2 className="arch-services__ghost" aria-hidden="true">We do</h2>

        <ul ref={row} className="arch-services__row" style={{ transform: `translateX(${shift}px)` }}>
          {items.map((it, i) => (
            <li key={it.name} ref={(el) => (words.current[i] = el)} className={i === index ? 'is-on' : ''} aria-current={i === index ? 'true' : undefined}>
              {it.name}
            </li>
          ))}
        </ul>

        <div className="arch-services__strip" aria-hidden="true">
          {items.map((it, i) => (
            <img key={it.name} src={it.image} alt="" className={i === index ? 'is-on' : ''} loading="lazy" decoding="async" />
          ))}
        </div>

        <p key={item.name} className="arch-services__text">{item.text}</p>

        <p className="arch-services__counter" aria-hidden="true">
          <span>{item.name}</span>
          <span>{String(index + 1).padStart(2, '0')}</span>
          <span className="arch-services__total">{String(items.length).padStart(2, '0')}</span>
        </p>
      </div>
    </section>
  );
}
