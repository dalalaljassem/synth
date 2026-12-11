import { useRef } from 'react';
import { useStickyProgress } from '@/hooks/useStickyProgress';
import './ArchApproach.css';

/** "WE" on the left; four verbs slide in on the right, one per scroll beat; then the headline. */
export function ArchApproach({ we, label, verbs, headline, intro }) {
  const ref = useRef(null);
  useStickyProgress(ref);

  return (
    <section className="arch-approach" aria-label={label}>
      <div ref={ref} className="arch-approach__track">
        <div className="arch-approach__stage">
          <p className="arch-approach__we" aria-hidden="true">{we}</p>
          <p className="arch-approach__label">{label}</p>
          <p className="arch-approach__verbs">
            {verbs.map((verb, i) => (
              <span key={verb} style={{ '--i': i, '--n': verbs.length }}>{verb}</span>
            ))}
          </p>
        </div>
      </div>
      <div className="arch-approach__copy">
        <p className="arch-approach__headline">{headline}</p>
        <p className="arch-approach__intro">{intro}</p>
      </div>
    </section>
  );
}
