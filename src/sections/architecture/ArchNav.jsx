import { useEffect, useRef, useState } from 'react';
import { useMenu } from '@/context/MenuContext';
import './ArchNav.css';

/**
 * Column nav: a "+" (opens the SYNTH project menu) then each section label on
 * its own grid column, with a tick and a line that fills as you read that section.
 * `live` = false renders a static copy (used by the looping end screen).
 */
export function ArchNav({ items, live = true }) {
  const { toggleMenu, isOpen } = useMenu();
  const refs = useRef([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!live) return undefined;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const vh = window.innerHeight;
      items.forEach((item, i) => {
        const section = document.getElementById(item.id);
        const el = refs.current[i];
        if (!section || !el) return;
        const box = section.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh * 0.5 - box.top) / box.height));
        el.style.setProperty('--np', p.toFixed(4));
        el.classList.toggle('is-active', p > 0 && p < 1);
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [items, live]);

  const go = (event, id) => {
    event.preventDefault();
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`arch-nav ${live ? 'arch-nav--live' : ''} ${open ? 'is-open' : ''}`.trim()} aria-label={live ? 'Sections' : undefined} aria-hidden={live ? undefined : true}>
      <button
        type="button"
        className="arch-nav__plus"
        onClick={toggleMenu}
        aria-label={isOpen ? 'Close project menu' : 'Open project menu'}
        aria-expanded={isOpen}
        tabIndex={live ? 0 : -1}
      >
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 0h4v6h6v4h-6v6H6v-6H0V6h6z" /></svg>
      </button>

      <button type="button" className="arch-nav__menu" onClick={() => setOpen((o) => !o)} aria-expanded={open} tabIndex={live ? 0 : -1}>
        {open ? 'Close' : 'Menu'}
      </button>

      <ul className="arch-nav__list">
        {items.map((item, i) => (
          <li key={item.id} ref={(el) => (refs.current[i] = el)} className="arch-nav__item" style={{ '--col': item.col, '--span': (items[i + 1]?.col ?? 9) - item.col }}>
            <a href={`#${item.id}`} onClick={(e) => go(e, item.id)} tabIndex={live ? 0 : -1}>
              {item.label}
            </a>
            <span className="arch-nav__tick" aria-hidden="true" />
            <span className="arch-nav__line" aria-hidden="true" />
          </li>
        ))}
      </ul>
    </nav>
  );
}
