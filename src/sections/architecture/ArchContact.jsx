import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStickyProgress } from '@/hooks/useStickyProgress';
import './ArchContact.css';

/** Dark corners pull back into a light cross; inside it the contact details, then the footer. */
export function ArchContact({ cta, ctaHref, emails, address, notesTitle, notesLead, notes }) {
  const ref = useRef(null);
  const [more, setMore] = useState(false);
  useStickyProgress(ref);

  return (
    <section id="contact" className="arch-contact" aria-label="Contact">
      <div ref={ref} className="arch-contact__track">
        <div className="arch-contact__stage">
          <span className="arch-contact__corner arch-contact__corner--tl" aria-hidden="true" />
          <span className="arch-contact__corner arch-contact__corner--tr" aria-hidden="true" />
          <span className="arch-contact__corner arch-contact__corner--bl" aria-hidden="true" />
          <span className="arch-contact__corner arch-contact__corner--br" aria-hidden="true" />

          <div className="arch-contact__content">
            <Link to={ctaHref} className="arch-contact__cta">{cta}</Link>

            <div className="arch-contact__col arch-contact__col--enquire">
              <h3>Enquire</h3>
              {emails.map((e) => (
                <p key={e.email}>
                  <a href={`mailto:${e.email}`}>{e.email}</a>
                  <span>{e.label}</span>
                </p>
              ))}
            </div>

            <div className="arch-contact__col arch-contact__col--address">
              <h3>Address</h3>
              <p>{address}</p>
            </div>

            <div className="arch-contact__col arch-contact__col--notes">
              <h3>{notesTitle}</h3>
              <p className="arch-contact__lead">{notesLead}</p>
              <div className={`arch-contact__notes ${more ? 'is-open' : ''}`.trim()} id="arch-notes">
                <div>
                  {notes.map((n) => (
                    <p key={n}>{n}</p>
                  ))}
                </div>
              </div>
              <button type="button" className="arch-contact__more" aria-expanded={more} aria-controls="arch-notes" onClick={() => setMore((m) => !m)}>
                {more ? 'Read Less' : 'Read More'} <span aria-hidden="true">{more ? '↑' : '→'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <footer className="arch-footer">
        <button type="button" className="arch-footer__top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Back to top
        </button>
        <p>Copyright © {new Date().getFullYear()} SYNTH. All Rights Reserved.</p>
        <Link to="/build">synth.build</Link>
      </footer>
    </section>
  );
}
