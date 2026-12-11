import { useRef } from 'react';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import './ArchCompany.css';

/** Team row, then a giant line of type that travels sideways as you scroll, then where we work. */
export function ArchCompany({ intro, team, marquee, places, placesNote }) {
  const ref = useRef(null);
  useScrollProgress(ref, (p) => ref.current?.style.setProperty('--mp', p.toFixed(4)));

  return (
    <section id="company" ref={ref} className="arch-company" aria-label="Company">
      <p className="arch-company__intro">{intro}</p>

      <ul className="arch-company__team">
        {team.map((person, i) => (
          <li key={i} className="arch-company__person">
            <div className="arch-company__portrait" aria-hidden="true">
              <span>Portrait</span>
            </div>
            <p className="arch-company__name">{person.name}</p>
            <p className="arch-company__role">{person.role}</p>
          </li>
        ))}
      </ul>

      <p className="arch-company__marquee" aria-hidden="true">
        <span>{marquee}</span>
      </p>

      <div className="arch-company__places">
        <ul>
          {places.map((place) => (
            <li key={place}>{place}</li>
          ))}
        </ul>
        <p>{placesNote}</p>
      </div>
    </section>
  );
}
