import { useRef, useState } from 'react';
import { SynthMark } from '@/components/ui/SynthMark';

/**
 * "Start a project" inquiry form: the 9 questions from the studio's brief
 * ("what's in the contact form"), checks and messages from the developer
 * handover, then a visitor-pass thank-you card.
 *
 * Sending: Web3Forms (web3forms.com) emails every answer to the studio inbox,
 * with reply-to set to the client. The Google Sheet row and the automatic
 * email to the client need a small server (see handover) — not wired yet.
 */
const ENDPOINT = 'https://api.web3forms.com/submit';
const TIMEOUT_MS = 15000;

export const DIVISIONS = [
  { id: 'formed', label: 'synth.formed', color: 'var(--color-formed)' },
  { id: 'objects', label: 'synth.objects', color: 'var(--color-objects)' },
  { id: 'build', label: 'synth.build', color: 'var(--color-build)' },
  { id: 'systems', label: 'synth.systems', color: 'var(--color-systems)' },
  { id: 'unsure', label: 'not sure yet', color: 'var(--color-black)' },
];

const SERVICES = {
  formed: ['campaign', 'still visuals', 'animated videos', 'art direction', 'social content'],
  objects: ['product design', 'furniture', 'collectible objects', 'merchandise', 'prototyping'],
  build: ['spatial design', 'installations', 'architecture', 'landscape', 'pop-ups'],
  systems: ['brand strategy', 'identity', 'social media management', 'brand guidelines', 'research'],
};

const TYPES = ['one-off project', 'monthly retainer', 'not sure yet'];
const BUDGETS = ['under 500', '500–1,500', '1,500–5,000', '5,000+', 'prefer to discuss'];
const SOURCES = ['instagram', 'referral', 'saw our work', 'search', 'other'];

const MSG = {
  division: 'please choose a division — or "not sure yet" — before sending.',
  required: 'this one’s needed so we can get back to you.',
  email: 'that email doesn’t look right — please check it.',
  phone: 'please add a number we can reach on whatsapp.',
};

const EMPTY = {
  division: '', services: [], type: '', name: '', brand: '', email: '', phone: '+965 ',
  social: '', brief: '', deadline: '', budget: '', source: '',
};

const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
const validPhone = (v) => v.replace(/\D/g, '').length >= 8;

const STEP_ONE = ['division', 'type', 'brief'];

function check(v) {
  const e = {};
  if (!v.division) e.division = MSG.division;
  if (!v.type) e.type = MSG.required;
  if (!v.name.trim()) e.name = MSG.required;
  if (!v.brand.trim()) e.brand = MSG.required;
  if (!v.email.trim()) e.email = MSG.required;
  else if (!validEmail(v.email)) e.email = MSG.email;
  if (!validPhone(v.phone)) e.phone = MSG.phone;
  if (!v.brief.trim()) e.brief = MSG.required;
  return e;
}

/** Inquiry reference until the sheet hands out 0001, 0002…: day+month · hour+minute */
function makeRef(date = new Date()) {
  const p = (n) => String(n).padStart(2, '0');
  return `${p(date.getDate())}${p(date.getMonth() + 1)}-${p(date.getHours())}${p(date.getMinutes())}`;
}

/** Single-choice chip row (radio semantics, keyboard friendly) */
function Chips({ name, options, value, onChange, error, colors }) {
  return (
    <div className="contact-form__chips" role="radiogroup" aria-invalid={!!error}>
      {options.map((option) => {
        const id = typeof option === 'string' ? option : option.id;
        const label = typeof option === 'string' ? option : option.label;
        return (
          <label key={id} className={`contact-form__chip ${value === id ? 'is-on' : ''}`.trim()}>
            <input type="radio" name={name} value={id} checked={value === id} onChange={() => onChange(id)} />
            {colors && <span className="contact-form__swatch" style={{ background: option.color }} aria-hidden="true" />}
            {label}
          </label>
        );
      })}
    </div>
  );
}

function Field({ n, title, hint, error, children }) {
  return (
    <fieldset className={`contact-form__q ${error ? 'has-error' : ''}`.trim()}>
      <legend>
        <span className="contact-form__n">{String(n).padStart(2, '0')}</span>
        {title}
        {hint && <span className="contact-form__hint">{hint}</span>}
      </legend>
      {children}
      {error && <p className="contact-form__error" role="alert">{error}</p>}
    </fieldset>
  );
}

export function ContactForm({ to, accessKey, initialDivision }) {
  // ?division=build (from the contact track list) arrives already picked
  const [values, setValues] = useState(() => ({
    ...EMPTY,
    division: DIVISIONS.some((d) => d.id === initialDivision) ? initialDivision : '',
  }));
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | error | sent
  const [sent, setSent] = useState(null);
  const [step, setStep] = useState(1); // 1: the project · 2: about you
  const formRef = useRef(null);

  const toTop = () => formRef.current?.closest('.contact-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const next = () => {
    const found = Object.fromEntries(Object.entries(check(values)).filter(([k]) => STEP_ONE.includes(k)));
    setErrors(found);
    if (Object.keys(found).length) {
      setTimeout(() => formRef.current?.querySelector('.has-error')?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
      return;
    }
    setStep(2);
    toTop();
  };

  const set = (key, value) => {
    setValues((v) => ({ ...v, [key]: value, ...(key === 'division' ? { services: [] } : {}) }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };
  const toggleService = (s) =>
    setValues((v) => ({ ...v, services: v.services.includes(s) ? v.services.filter((x) => x !== s) : [...v.services, s] }));

  const onSubmit = async (event) => {
    event.preventDefault();
    if (new FormData(event.currentTarget).get('botcheck')) return; // honeypot
    if (step === 1) {
      next();
      return;
    }
    const found = check(values);
    setErrors(found);
    if (Object.keys(found).length) {
      if (Object.keys(found).some((k) => STEP_ONE.includes(k))) setStep(1);
      setTimeout(() => formRef.current?.querySelector('.has-error')?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
      return;
    }

    const division = DIVISIONS.find((d) => d.id === values.division);
    const ref = makeRef();
    const now = new Date();
    const answers = {
      'Inquiry ref': ref,
      Date: now.toLocaleDateString('en-GB'),
      Time: now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
      Division: division.label,
      Services: values.services.join(', ') || '—',
      'Project type': values.type,
      Name: values.name,
      Brand: values.brand,
      Email: values.email,
      'WhatsApp': values.phone,
      'Instagram / website': values.social || '—',
      Brief: values.brief,
      Deadline: values.deadline || '—',
      'Budget (KWD)': values.budget || '—',
      'How they found us': values.source || '—',
    };

    if (!accessKey) {
      const body = Object.entries(answers).map(([k, v]) => `${k}: ${v}`).join('\n');
      window.location.href = `mailto:${to}?subject=${encodeURIComponent(`new inquiry — ${division.label} — ${values.brand}`)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus('sending');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `new inquiry ${ref} — ${division.label} — ${values.brand} — ${values.budget || 'budget not given'}`,
          from_name: 'synth. website',
          replyto: values.email,
          ...answers,
        }),
        signal: controller.signal,
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === false) throw new Error(result.message || String(response.status));
      setSent({ ref, division, type: values.type });
      setStatus('sent');
    } catch {
      setStatus('error'); // keep everything they typed
    } finally {
      clearTimeout(timer);
    }
  };

  if (status === 'sent' && sent) {
    return (
      <div className="contact-thanks" role="status">
        <div className="contact-thanks__copy">
          <p className="contact-thanks__label"><span aria-hidden="true">●</span> transmission received</p>
          <h3 className="contact-thanks__heading">Received. Thank you.</h3>
          <p className="contact-thanks__text">
            we’ll review your brief and reply by email within 2 working days.
          </p>
          <button
            type="button"
            className="contact-form__send contact-form__send--ghost"
            onClick={() => { setValues(EMPTY); setErrors({}); setSent(null); setStep(1); setStatus('idle'); }}
          >
            ← start another inquiry
          </button>
        </div>

        {/* visitor pass, like the one in synth. world */}
        <div className="visitor-pass" style={{ '--pass': sent.division.color }}>
          <span className="visitor-pass__clip" aria-hidden="true" />
          <div className="visitor-pass__stripe" />
          <SynthMark className="visitor-pass__mark" />
          <span className="visitor-pass__barcode" aria-hidden="true" />
          <p className="visitor-pass__title">Visitor’s pass</p>
          <dl className="visitor-pass__rows">
            <div><dt>inquiry no.</dt><dd>{sent.ref}</dd></div>
            <div><dt>year</dt><dd>{new Date().getFullYear()}</dd></div>
            <div><dt>division</dt><dd>{sent.division.label}</dd></div>
            <div><dt>type</dt><dd>{sent.type}</dd></div>
            <div><dt>status</dt><dd>in review</dd></div>
          </dl>
        </div>
      </div>
    );
  }

  const services = SERVICES[values.division];

  return (
    <form ref={formRef} className="contact-form" onSubmit={onSubmit} noValidate>
      <ol className="contact-form__steps" aria-label="Steps">
        <li className={step === 1 ? 'is-current' : 'is-done'}>
          <span>01</span> the project
        </li>
        <li className={step === 2 ? 'is-current' : ''}>
          <span>02</span> about you
        </li>
      </ol>

      {step === 1 ? (
        <div key="step-1" className="contact-form__step">
          <Field n={1} title="which division?" hint="pick one" error={errors.division}>
            <Chips name="division" options={DIVISIONS} value={values.division} onChange={(v) => set('division', v)} error={errors.division} colors />
          </Field>

          {services && (
            <Field n={2} title="what do you need?" hint="tap any">
              <div className="contact-form__chips">
                {services.map((s) => (
                  <label key={s} className={`contact-form__chip ${values.services.includes(s) ? 'is-on' : ''}`.trim()}>
                    <input type="checkbox" checked={values.services.includes(s)} onChange={() => toggleService(s)} />
                    {s}
                  </label>
                ))}
              </div>
            </Field>
          )}

          <Field n={services ? 3 : 2} title="one-off or monthly?" hint="pick one" error={errors.type}>
            <Chips name="type" options={TYPES} value={values.type} onChange={(v) => set('type', v)} error={errors.type} />
          </Field>

          <Field n={services ? 4 : 3} title="tell us about the project" error={errors.brief}>
            <textarea className="contact-form__input" rows="4" placeholder="what it is, who it’s for, what you need from us" value={values.brief} onChange={(e) => set('brief', e.target.value)} />
          </Field>

          <Field n={services ? 5 : 4} title="deadline + budget (kwd)" hint="optional">
            <input className="contact-form__input" placeholder="e.g. mid-february" value={values.deadline} onChange={(e) => set('deadline', e.target.value)} />
            <Chips name="budget" options={BUDGETS} value={values.budget} onChange={(v) => set('budget', v)} />
          </Field>

          <div className="contact-form__foot">
            <span className="contact-form__count">step 1 of 2</span>
            <button className="contact-form__send" type="button" onClick={next}>
              next →
            </button>
          </div>
        </div>
      ) : (
        <div key="step-2" className="contact-form__step">
          <div className="contact-form__pair">
            <Field n={1} title="name" error={errors.name}>
              <input className="contact-form__input" placeholder="full name" autoComplete="name" value={values.name} onChange={(e) => set('name', e.target.value)} />
            </Field>
            <Field n={2} title="brand" error={errors.brand}>
              <input className="contact-form__input" placeholder="brand / company" autoComplete="organization" value={values.brand} onChange={(e) => set('brand', e.target.value)} />
            </Field>
          </div>

          <div className="contact-form__pair">
            <Field n={3} title="email" error={errors.email}>
              <input className="contact-form__input" type="email" placeholder="name@brand.com" autoComplete="email" value={values.email} onChange={(e) => set('email', e.target.value)} />
            </Field>
            <Field n={4} title="whatsapp" error={errors.phone}>
              <input className="contact-form__input" type="tel" placeholder="+965" autoComplete="tel" value={values.phone} onChange={(e) => set('phone', e.target.value)} />
            </Field>
          </div>

          <Field n={5} title="instagram or website" hint="optional">
            <input className="contact-form__input" placeholder="@brand or link" value={values.social} onChange={(e) => set('social', e.target.value)} />
          </Field>

          <Field n={6} title="how did you find us?" hint="optional">
            <Chips name="source" options={SOURCES} value={values.source} onChange={(v) => set('source', v)} />
          </Field>

          <input className="contact-form__trap" type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" />

          {status === 'error' && (
            <p className="contact-form__error" role="alert">
              something went wrong. try again, or email us at <a href={`mailto:${to}`}>{to}</a>.
            </p>
          )}
          <div className="contact-form__foot">
            <button className="contact-form__send contact-form__send--ghost" type="button" onClick={() => { setStep(1); toTop(); }}>
              ← back
            </button>
            <button className="contact-form__send" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'sending…' : 'send inquiry →'}
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
