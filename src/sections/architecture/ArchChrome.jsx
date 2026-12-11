import { useEffect, useState } from 'react';

/** Fixed column lines over the whole page (they read on light and dark). */
export function ArchLines() {
  return (
    <div className="arch-lines" aria-hidden="true">
      <span className="arch-lines__v arch-lines__v--1" />
      <span className="arch-lines__v arch-lines__v--2" />
      <span className="arch-lines__h" />
    </div>
  );
}

/** Bottom-left switch that flips the whole page's colours (photos stay true). */
export function ArchInvert() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('arch-inverted', on);
    return () => root.classList.remove('arch-inverted');
  }, [on]);

  return (
    <button type="button" className="arch-invert" aria-pressed={on} onClick={() => setOn((v) => !v)}>
      <span className="arch-invert__dot" aria-hidden="true" />
      Invert color
    </button>
  );
}
