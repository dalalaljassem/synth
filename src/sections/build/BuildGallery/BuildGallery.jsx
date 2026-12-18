import './BuildGallery.css';

const pad = (n) => String(n).padStart(2, '0');

/**
 * A project's views: the wide (16:9-ish) ones stacked full width first, then
 * the upright ones as an even bento grid below. Captions read "View 01",
 * "View 02"… in that order. A view with `video` plays muted on a loop.
 * `ratio` (width / height) on each view decides which group it goes in.
 * `tone`: 'dark' (black, default) or 'light' (white), set per project.
 */
export function BuildGallery({ label = 'Project views', items = [], tone = 'dark' }) {
  const wide = items.filter((item) => (item.ratio ?? 1) >= 1.3);
  const upright = items.filter((item) => (item.ratio ?? 1) < 1.3);
  const ordered = [...wide, ...upright];

  const figure = (item, kind) => (
    <figure key={item.video ?? item.image} className={`build-gallery__item is-${kind}`}>
      {item.video ? (
        <video src={item.video} poster={item.image} autoPlay muted loop playsInline aria-label={item.label} style={{ aspectRatio: item.ratio }} />
      ) : (
        <img
          src={item.image}
          alt={item.label}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: item.focus, aspectRatio: kind === 'wide' ? item.ratio : undefined }}
        />
      )}
      <figcaption>
        <span>View {pad(ordered.indexOf(item) + 1)}</span>
        {item.label}
      </figcaption>
    </figure>
  );

  return (
    <section className={`build-gallery build-gallery--${tone}`} aria-label={label}>
      <div className="container">
        <h2 className="build-gallery__label">{label}</h2>
        {wide.length > 0 && <div className="build-gallery__wide">{wide.map((item) => figure(item, 'wide'))}</div>}
        {upright.length > 0 && <div className="build-gallery__bento">{upright.map((item) => figure(item, 'upright'))}</div>}
      </div>
    </section>
  );
}
