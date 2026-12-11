import { useEffect, useRef, useState } from 'react';
import { MorseDivider } from '@/components/ui/MorseDivider';
import { SynthMark } from '@/components/ui/SynthMark';
import { ContactForm, DIVISIONS } from './ContactForm';
import './ContactSection.css';

const PICKS = DIVISIONS.filter((d) => d.id !== 'unsure');

/**
 * Contact, studio handover option A ("calm") in look, option C in journey,
 * all in place (the page never changes):
 *   intro  → "start a project" button
 *   pick   → choose a division (or "just say hello")
 *   form   → the inquiry form with that division already chosen
 * Contact rows sit in corner brackets beside it. Any link to #start-project
 * opens the division step.
 */
export function ContactSection({ label, heading, channels = [], formTo, formKey, morseCode, tone = 'dark' }) {
  const [step, setStep] = useState('intro');
  const [division, setDivision] = useState('');
  const ref = useRef(null);
  const moved = useRef(false);

  const go = (next, pick = '') => {
    moved.current = true;
    setDivision(pick);
    setStep(next);
  };

  // keep the section in view when the step changes
  useEffect(() => {
    if (!moved.current) return;
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [step]);

  useEffect(() => {
    const fromHash = () => {
      if (window.location.hash === '#start-project') go('pick');
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  return (
    <section id="contact" ref={ref} className="contact-section" aria-labelledby="contact-heading">
      <MorseDivider code={morseCode} label={label} tone={tone} />

      <div id="start-project" className="contact-calm">
        {step === 'intro' && (
          <div className="contact-calm__step" key="intro">
            <h2 id="contact-heading" className="contact-calm__title">{heading}.</h2>
            <p className="contact-calm__lede">Tell us what you’re making. We reply within 2 working days.</p>
            <button type="button" className="contact-calm__button" onClick={() => go('pick')}>
              Start a project <span className="contact-calm__arrow" aria-hidden="true">→</span>
            </button>
          </div>
        )}

        {step === 'pick' && (
          <div className="contact-calm__step" key="pick">
            <h2 id="contact-heading" className="contact-calm__title">Start a project.</h2>
            <p className="contact-calm__lede">Pick a division to begin. We reply within 2 working days.</p>
            <ul className="contact-calm__choices">
              {PICKS.map((d) => (
                <li key={d.id}>
                  <button type="button" className="contact-calm__choice" style={{ '--choice-color': d.color }} onClick={() => go('form', d.id)}>
                    <span className="contact-calm__dot" aria-hidden="true" />
                    <SynthMark name={d.id} />
                    <span className="contact-calm__arrow" aria-hidden="true">→</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="contact-calm__links">
              <button type="button" className="contact-calm__link" onClick={() => go('form', '')}>
                Not sure? Just say hello →
              </button>
              <button type="button" className="contact-calm__link" onClick={() => go('intro')}>
                ← Back
              </button>
            </div>
          </div>
        )}

        {step === 'form' && (
          <div className="contact-calm__step contact-calm__form" key="form">
            <div className="contact-card is-open">
              <div className="contact-card__head">
                <h2 id="contact-heading" className="contact-card__title">START A PROJECT</h2>
                <button type="button" className="contact-card__close" onClick={() => go('intro')} aria-label="Close the form">
                  ×
                </button>
              </div>
              <ContactForm key={division} to={formTo} accessKey={formKey} initialDivision={division} />
            </div>
          </div>
        )}

        {step !== 'form' && (
          <address className="contact-calm__frame">
            <span className="contact-calm__corner contact-calm__corner--tl" aria-hidden="true" />
            <span className="contact-calm__corner contact-calm__corner--tr" aria-hidden="true" />
            <span className="contact-calm__corner contact-calm__corner--bl" aria-hidden="true" />
            <span className="contact-calm__corner contact-calm__corner--br" aria-hidden="true" />
            {channels.map((c) => (
              <a key={c.id} className="contact-calm__row" href={c.href} {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                <span className="contact-calm__row-name">{c.name}</span>
                <span className="contact-calm__row-value">{c.label}</span>
                <span className="contact-calm__row-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </address>
        )}

        <p className="contact-calm__foot">
          <span>Kuwait City, Kuwait</span>
          <span className="contact-calm__dots" aria-hidden="true">
            {PICKS.map((d) => <span key={d.id} style={{ background: d.color }} />)}
          </span>
          <span>Working worldwide</span>
        </p>
      </div>
    </section>
  );
}
