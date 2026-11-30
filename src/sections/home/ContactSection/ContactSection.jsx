import { useEffect, useState } from 'react';
import { MorseDivider } from '@/components/ui/MorseDivider';
import { ContactForm } from './ContactForm';
import './ContactSection.css';

/**
 * Contact: a giant CONTACT word with a lime card laid over it. The card
 * starts as a short "start a project" intro; pressing the button opens the
 * inquiry form inside the same card. Any link to #start-project opens it too.
 */
export function ContactSection({ label, heading, channels, formTo, formKey, morseCode, tone = 'dark' }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fromHash = () => {
      if (window.location.hash === '#start-project') {
        setOpen(true);
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-heading">
      <MorseDivider code={morseCode} label={label} labelId="contact-heading" tone={tone} />

      <div className="contact-section__stage">
        <p className="contact-section__word" aria-hidden="true">Contact</p>

        <div id="start-project" className={`contact-card ${open ? 'is-open' : ''}`.trim()}>
          <div className="contact-card__head">
            <h2 className="contact-card__title">{open ? 'PROJECT INTRO' : 'START A PROJECT'}</h2>
            {open ? (
              <button type="button" className="contact-card__close" onClick={() => setOpen(false)} aria-label="Close the form">
                ×
              </button>
            ) : (
              <p className="contact-card__lede">{heading}. Tell us what you’re making and we’ll reply within 2 working days.</p>
            )}
          </div>

          {open ? (
            <ContactForm to={formTo} accessKey={formKey} />
          ) : (
            <button type="button" className="contact-form__send" onClick={() => setOpen(true)} aria-expanded="false" aria-controls="start-project">
              Let’s figure it out →
            </button>
          )}
        </div>
      </div>

      <address className="contact-section__channels">
        {channels.map((channel) => (
          <a
            key={channel.id}
            className="contact-section__channel"
            href={channel.href}
            {...(channel.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            {channel.label}
          </a>
        ))}
      </address>
    </section>
  );
}
