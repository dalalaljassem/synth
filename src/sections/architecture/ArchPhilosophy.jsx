import { useRef, useState } from 'react';
import { useStickyProgress } from '@/hooks/useStickyProgress';
import './ArchPhilosophy.css';

const Words = ({ text }) =>
  text.split(' ').map((word, i) => (
    <span key={i} className="arch-words__w" style={{ '--i': i }}>
      {word}{' '}
    </span>
  ));

/** On grid paper: three values, one at a time, each heading and line revealing word by word. */
export function ArchPhilosophy({ items }) {
  const ref = useRef(null);
  const [index, setIndex] = useState(-1);

  useStickyProgress(ref, (p) => {
    const next = p < 0.06 ? -1 : Math.min(items.length - 1, Math.floor((p - 0.06) / (0.94 / items.length)));
    setIndex((cur) => (cur === next ? cur : next));
  });

  return (
    <section ref={ref} className="arch-philosophy" aria-label="Our vision">
      <div className="arch-philosophy__stage">
        {items.map((item, i) => (
          <div key={item.title} className={`arch-philosophy__item ${i === index ? 'is-on' : ''}`.trim()} aria-hidden={i !== index}>
            <h2 className="arch-philosophy__title arch-words">
              <Words text={item.title} />
            </h2>
            <p className="arch-philosophy__text arch-words">
              <Words text={item.text} />
            </p>
          </div>
        ))}

        <p className="arch-philosophy__counter">
          <span>Our Vision</span>
          <span className="arch-philosophy__num">{String(Math.max(0, index) + 1).padStart(2, '0')}</span>
          <span className="arch-philosophy__total">{String(items.length).padStart(2, '0')}</span>
        </p>
      </div>
    </section>
  );
}
