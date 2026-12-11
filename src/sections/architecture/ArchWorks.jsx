import { useRef, useState } from 'react';
import { useStickyProgress } from '@/hooks/useStickyProgress';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import './ArchWorks.css';

/**
 * A black column opens to full width, then three columns of projects drift
 * at different speeds. "Load more" reveals the rest.
 */
export function ArchWorks({ label, items, initial }) {
  const reveal = useRef(null);
  const grid = useRef(null);
  const [count, setCount] = useState(initial);
  useStickyProgress(reveal);
  useScrollProgress(grid, (p) => grid.current?.style.setProperty('--wp', p.toFixed(4)));

  const shown = items.slice(0, count);
  const columns = [[], [], []];
  shown.forEach((item, i) => columns[i % 3].push({ ...item, n: i + 1 }));

  return (
    <section id="works" className="arch-works" aria-label={label}>
      <div ref={reveal} className="arch-works__reveal">
        <div className="arch-works__stage">
          <div className="arch-works__panel">
            <h2 className="arch-works__label">
              <span>Our</span> {label}
            </h2>
          </div>
        </div>
      </div>

      <div ref={grid} className="arch-works__grid">
        {columns.map((column, c) => (
          <div key={c} className="arch-works__col" style={{ '--speed': [-6, 10, -14][c] }}>
            {column.map((item) => (
              <figure key={item.n} className="arch-works__item">
                <img src={item.image} alt={item.title} loading="lazy" decoding="async" style={{ aspectRatio: item.ratio }} />
                <figcaption>
                  <span>Project {String(item.n).padStart(3, '0')}</span>
                  {item.title}
                </figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>

      {count < items.length && (
        <div className="arch-works__more">
          <button type="button" className="arch-button arch-button--light" onClick={() => setCount(items.length)}>
            <span data-text="Load more">Load more</span>
          </button>
        </div>
      )}
    </section>
  );
}
