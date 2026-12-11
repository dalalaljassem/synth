import './ArchHero.css';

/** The giant wordmark across the top of the page (also reused on the looping end screen). */
export function ArchWord({ word }) {
  return (
    <div className="arch-word" aria-hidden="true">
      {word.split('').map((letter, i) => (
        <span key={i}>{letter}</span>
      ))}
    </div>
  );
}

/** Hero under the nav: a long diagonal, a short tagline, the statement and a scroll cue. */
export function ArchHero({ tagline, statement, labels, as: Tag = 'section' }) {
  return (
    <Tag className="arch-hero" aria-label={Tag === 'section' ? 'Introduction' : undefined}>
      <svg className="arch-hero__diagonal" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <line x1="12.5" y1="-12" x2="100" y2="100" vectorEffect="non-scaling-stroke" />
      </svg>
      <p className="arch-hero__tagline">
        {tagline.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </p>
      <h1 className="arch-hero__statement">
        {statement}
        <span className="visually-hidden"> {labels.join(' ')}</span>
      </h1>
      <p className="arch-hero__scroll" aria-hidden="true">
        <span className="arch-hero__scroll-line" />
        Scroll to discover
      </p>
    </Tag>
  );
}
