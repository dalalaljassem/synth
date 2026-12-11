import { useState } from 'react';
import './ArchProcess.css';

/** Ghost heading, a one-line intro, and the stages as an accordion (+ opens each). */
export function ArchProcess({ title, intro, stages }) {
  const [open, setOpen] = useState(-1);

  return (
    <section id="process" className="arch-process" aria-labelledby="arch-process-title">
      <h2 id="arch-process-title" className="arch-process__ghost">{title}</h2>
      <p className="arch-process__intro">{intro}</p>

      <ol className="arch-process__list">
        {stages.map((stage, i) => {
          const isOpen = open === i;
          return (
            <li key={stage.title} className={`arch-process__stage ${isOpen ? 'is-open' : ''}`.trim()}>
              <button type="button" className="arch-process__head" aria-expanded={isOpen} aria-controls={`arch-stage-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                <span className="arch-process__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="arch-process__title">{stage.title}</span>
                <span className="arch-process__plus" aria-hidden="true" />
              </button>
              <div id={`arch-stage-${i}`} className="arch-process__body" role="region" aria-label={stage.title}>
                <div className="arch-process__inner">
                  <p>{stage.text}</p>
                  <p className="arch-process__scope-label">Scope</p>
                  <ul className="arch-process__scope">
                    {stage.scope.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
