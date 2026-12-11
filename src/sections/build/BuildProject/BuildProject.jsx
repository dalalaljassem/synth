import { useEffect, useState } from 'react';
import './BuildProject.css';

/**
 * synth.build project (after an architecture landing page reference):
 * a full-width render with the project name set huge across it, then a black
 * panel playing the render-to-drawing video beside a light panel of key
 * facts. The arrows (or thumbnails) step through the renders in the hero.
 */
export function BuildProject({ name, title, description, facts = [], views = [], video, poster }) {
  const [index, setIndex] = useState(0);
  const count = views.length;
  const go = (step) => setIndex((i) => (i + step + count) % count);
  const view = views[index];
  const nextView = views[(index + 1) % count];

  // preload the next render so switching never flashes
  useEffect(() => {
    if (nextView) new Image().src = nextView.image;
  }, [nextView]);

  if (!view) return null;

  return (
    <section className="build-project" aria-label={name}>
      <div className="build-project__hero">
        {views.map((v, i) => (
          <img
            key={v.image}
            className={`build-project__image ${i === index ? 'is-on' : ''}`.trim()}
            src={v.image}
            alt={i === index ? `${name}, ${v.label}` : ''}
            style={{ objectPosition: v.focus ?? '50% 50%' }}
            loading={i === index || i === (index + 1) % count ? 'eager' : 'lazy'}
            decoding="async"
          />
        ))}
        <div className="build-project__shade" aria-hidden="true" />
        <h2 className="build-project__name">{title ?? name}</h2>
        {description && <p className="build-project__lede">{description}</p>}
        <span className="build-project__count" aria-live="polite">
          {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
        </span>
      </div>

      <div className="build-project__panels">
        <div className="build-project__drawing">
          {video ? (
            <video className="build-project__video" src={video} poster={poster} autoPlay muted loop playsInline aria-label={`${name}: from render to drawing`} />
          ) : (
            poster && <img className="build-project__video" src={poster} alt="" />
          )}
        </div>

        <div className="build-project__facts">
          <dl className="build-project__stats">
            {facts.map((fact) => (
              <div key={fact.label} className="build-project__stat">
                <dt>{fact.label}:</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="build-project__nav">
            <div className="build-project__arrows">
              <button type="button" onClick={() => go(-1)} aria-label="Previous view">‹</button>
              <button type="button" onClick={() => go(1)} aria-label="Next view">›</button>
            </div>
            <p className="build-project__view">{view.label}</p>
            <div className="build-project__thumbs">
              <button type="button" className="build-project__thumb is-current" onClick={() => go(0)} aria-label={`Current view: ${view.label}`}>
                <img src={view.thumb ?? view.image} alt="" />
              </button>
              <button type="button" className="build-project__thumb" onClick={() => go(1)} aria-label={`Next view: ${nextView.label}`}>
                <img src={nextView.thumb ?? nextView.image} alt="" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
