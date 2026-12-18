import { useCallback, useEffect, useRef, useState } from 'react';
import { PanelGallery } from '@/sections/objects/ObjectField/ObjectField';
import '@/sections/objects/ObjectField/ObjectField.css';
import './ObjectTurntable.css';

const TAU = Math.PI * 2;
const TILT = 0.3;          // how flat the record looks (height / width of the ellipse)
const RING = 0.8;          // objects stand on this share of the record's radius
const AUTO = 0.08;         // idle spin, radians per second
const FRICTION = 0.94;     // per frame, after you let go

/**
 * synth.objects as a turntable: a record seen at an angle (like the Track
 * List vinyl) with the objects standing around its edge. Drag to spin it;
 * they travel round, larger at the front. Clicking one opens its panel.
 */
export function ObjectTurntable({ items = [], label = 'Objects' }) {
  const stageRef = useRef(null);
  const discRef = useRef(null);
  const objRefs = useRef([]);
  const geo = useRef({ w: 0, h: 0, cx: 0, cy: 0, r: 0, size: 0 });
  const motion = useRef({ angle: 0, v: 0, dragging: false, lastX: 0, lastT: 0, moved: 0, id: null });
  const reduced = useRef(false);
  const [selected, setSelected] = useState(null);
  const [front, setFront] = useState(0);
  const frontRef = useRef(0);
  const n = items.length;

  const layout = useCallback(() => {
    const g = geo.current;
    const { angle } = motion.current;
    if (discRef.current) {
      discRef.current.style.transform = `translate(-50%, -50%) scaleY(${TILT}) rotate(${(-angle * 180) / Math.PI}deg)`;
    }
    let best = 0;
    let bestDepth = -2;
    objRefs.current.forEach((el, i) => {
      if (!el) return;
      const a = angle + (i / n) * TAU;
      const depth = Math.cos(a); // 1 = front, −1 = back
      const x = g.cx + Math.sin(a) * g.r * RING;
      const y = g.cy + depth * g.r * RING * TILT;
      const s = 0.6 + 0.4 * ((depth + 1) / 2);
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -92%) scale(${s.toFixed(3)})`;
      el.style.zIndex = String(100 + Math.round(depth * 100));
      el.style.setProperty('--depth', ((depth + 1) / 2).toFixed(3));
      if (depth > bestDepth) {
        bestDepth = depth;
        best = i;
      }
    });
    if (best !== frontRef.current) {
      frontRef.current = best;
      setFront(best);
    }
  }, [n]);

  // size the record to the stage
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const measure = () => {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      const size = Math.min(h * 0.26, w * 0.2, 210); // front object height
      const r = Math.min(w * 0.45, (h - size * 1.6) / (TILT * 2 + 0.2));
      // centre the whole thing (back objects' tops → record's front edge) in the stage
      const top = r * RING * TILT + size * 0.6 * 0.92;
      const bottom = r * TILT + 14;
      const cy = (h - top - bottom) / 2 + top + h * 0.04;
      geo.current = { w, h, size, r, cx: w / 2, cy };
      stage.style.setProperty('--disc', `${(r * 2).toFixed(0)}px`);
      stage.style.setProperty('--obj', `${size.toFixed(0)}px`);
      stage.style.setProperty('--cx', `${geo.current.cx.toFixed(0)}px`);
      stage.style.setProperty('--cy', `${geo.current.cy.toFixed(0)}px`);
      layout();
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [layout]);

  // spin loop: idle turn, drag, then a glide that slows down
  useEffect(() => {
    let frame = 0;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const m = motion.current;
      if (!m.dragging) {
        if (Math.abs(m.v) > 0.02 && !reduced.current) {
          m.angle += m.v * dt;
          m.v *= FRICTION;
        } else if (!reduced.current && !selected) {
          m.v = 0;
          m.angle += AUTO * dt;
        }
      }
      layout();
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [layout, selected]);

  const onPointerDown = (e) => {
    const m = motion.current;
    m.dragging = true;
    m.id = e.pointerId;
    m.lastX = e.clientX;
    m.lastT = performance.now();
    m.moved = 0;
    m.v = 0;
  };
  const onPointerMove = (e) => {
    const m = motion.current;
    if (!m.dragging || e.pointerId !== m.id) return;
    const dx = e.clientX - m.lastX;
    const now = performance.now();
    m.moved += Math.abs(dx);
    if (m.moved > 6 && !stageRef.current.hasPointerCapture(e.pointerId)) {
      stageRef.current.setPointerCapture(e.pointerId);
      stageRef.current.classList.add('is-dragging');
    }
    const da = dx / Math.max(120, geo.current.r * RING);
    m.angle += da;
    m.v = da / Math.max(0.008, (now - m.lastT) / 1000);
    m.lastX = e.clientX;
    m.lastT = now;
  };
  const onPointerUp = (e) => {
    const m = motion.current;
    if (e.pointerId !== m.id) return;
    m.dragging = false;
    stageRef.current.classList.remove('is-dragging');
    if (performance.now() - m.lastT > 60) m.v = 0; // held still before letting go
    m.v = Math.max(-6, Math.min(6, m.v));
  };

  // keyboard: arrows turn it a step
  const onKeyDown = (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    motion.current.angle += (e.key === 'ArrowLeft' ? 1 : -1) * (TAU / Math.max(n, 1));
  };

  // phones and tablets: the open object covers the whole page, so the page behind stays still
  useEffect(() => {
    if (!selected || !window.matchMedia('(max-width: 63.99rem)').matches) return undefined;
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = before;
    };
  }, [selected]);

  useEffect(() => {
    if (!selected) return undefined;
    const onKey = (event) => event.key === 'Escape' && setSelected(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  const nowPlaying = items[front];

  return (
    <section className={`object-field object-turntable ${selected ? 'has-panel' : ''}`.trim()} aria-label={label}>
      <div
        ref={stageRef}
        className="object-turntable__stage"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
      >
        <div className="object-turntable__edge" aria-hidden="true" />
        <div ref={discRef} className="object-turntable__disc" aria-hidden="true">
          <span className="object-turntable__mark" />
        </div>

        <ul className="object-turntable__objects">
          {items.map((item, i) => (
            <li
              key={item.id}
              ref={(el) => (objRefs.current[i] = el)}
              className="object-turntable__object"
            >
              <button
                type="button"
                className="object-turntable__button"
                onClick={() => {
                  if (motion.current.moved > 6) return; // that was a drag, not a click
                  setSelected(item);
                }}
                aria-label={`Open ${item.name}`}
              >
                <img
                  src={item.image}
                  alt=""
                  draggable="false"
                  decoding="async"
                  onLoad={(e) => {
                    // same visual weight for every object: each one covers the same area,
                    // so slim chairs stand taller and wide pieces sit lower
                    const { naturalWidth: w, naturalHeight: h } = e.currentTarget;
                    if (!w || !h) return;
                    const k = Math.min(1.3, 0.8 / Math.sqrt(w / h));
                    e.currentTarget.closest('li')?.style.setProperty('--item-scale', k.toFixed(3));
                  }}
                />
                <span className="object-turntable__tag">+ {item.name}</span>
              </button>
            </li>
          ))}
        </ul>

        <p className="object-turntable__playing" aria-live="polite">
          <span>Now playing</span>
          {nowPlaying?.name}
        </p>
        <p className="object-field__count">
          ({String(n).padStart(2, '0')}) {n === 1 ? 'Object' : 'Objects'}
        </p>
        <p className="object-turntable__hint">
          <span aria-hidden="true">↔</span> Drag to spin
        </p>
      </div>

      <aside className="object-field__panel" aria-hidden={!selected} aria-label={selected?.name}>
        {selected && (
          <div key={selected.id} className="object-field__panel-inner">
            <p className="object-field__panel-meta">synth.objects — {selected.meta ?? 'Object'}</p>
            <h2 className="object-field__panel-title">{selected.name}</h2>
            <PanelGallery key={selected.id} item={selected} />
            {selected.description && <p className="object-field__panel-text">{selected.description}</p>}
          </div>
        )}
        <button type="button" className="object-field__close" onClick={() => setSelected(null)} aria-label="Close" tabIndex={selected ? 0 : -1}>
          ×
        </button>
      </aside>
    </section>
  );
}
