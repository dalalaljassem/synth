import { useEffect, useState } from 'react';
import './ArtDrawing.css';

const cache = new Map();

/**
 * A sub-brand drawing (/images/art/<name>.svg) placed inline so its layers can
 * move: plates breathe apart, walls open, orbits turn, the dot pulses and the
 * dashed lines run. Layer ids become data-part attributes and the drawing's
 * own classes get a per-drawing prefix, so nothing clashes with the page.
 * Shows the plain image until the drawing has loaded.
 */
export function ArtDrawing({ name, label, className = '' }) {
  const src = `/images/art/${name}.svg`;
  const [markup, setMarkup] = useState(() => cache.get(name) ?? null);

  useEffect(() => {
    if (cache.has(name)) {
      setMarkup(cache.get(name));
      return undefined;
    }
    let alive = true;
    fetch(src)
      .then((r) => (r.ok ? r.text() : Promise.reject(r.status)))
      .then((text) => {
        const prefix = `art-${name}-`;
        const svg = text
          .replace(/<\?xml[^>]*\?>/, '')
          .replace(/\.st(\d+)/g, `.${prefix}st$1`)
          .replace(/class="st(\d+)"/g, `class="${prefix}st$1"`)
          .replace(/\sid="([^"]+)"/g, ' data-part="$1"')
          .replace('<svg ', `<svg aria-hidden="true" focusable="false" `);
        cache.set(name, svg);
        if (alive) setMarkup(svg);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [name, src]);

  return (
    <div className={`art-drawing art-drawing--${name} ${className}`.trim()} role="img" aria-label={label}>
      {markup ? (
        <div className="art-drawing__svg" dangerouslySetInnerHTML={{ __html: markup }} />
      ) : (
        <img className="art-drawing__svg" src={src} alt="" />
      )}
    </div>
  );
}
