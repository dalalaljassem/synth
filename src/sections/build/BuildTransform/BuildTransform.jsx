import { useRef, useState } from 'react';
import { useStickyProgress } from '@/hooks/useStickyProgress';
import './BuildTransform.css';

// sheet = the drawing plus margins for labels, levels and the title block,
// in the drawing's own pixels (864 × 1080)
const IMG = { w: 864, h: 1080 };
const M = { l: 150, r: 130, t: 110, b: 200 };
const SHEET = { w: IMG.w + M.l + M.r, h: IMG.h + M.t + M.b };

const clamp01 = (n) => Math.min(1, Math.max(0, n));
const span = (p, a, b) => clamp01((p - a) / (b - a));

/**
 * Drawing → render, played by scroll. One beat per principle:
 *  1. line: the section draws in, labelled like a presentation board
 *  2. structure: volumes gain depth (the render, in grey, under the lines)
 *  3. material: colour and texture rise through the space
 *  4. detail: the lines and labels lift away, light comes in, camera pushes in
 */
export function BuildTransform({ items, drawing, render, callouts = [], levels = [], title = "Section A–A'", scale = '1:50', meta = '', paper }) {
  const ref = useRef(null);
  const [index, setIndex] = useState(0);

  useStickyProgress(ref, (p) => {
    const next = Math.min(items.length - 1, Math.floor(p * items.length));
    setIndex((cur) => (cur === next ? cur : next));
    const s = ref.current?.style;
    if (!s) return;
    s.setProperty('--ink', span(p, 0, 0.14).toFixed(3)); // lines draw in
    s.setProperty('--mono', (span(p, 0.22, 0.42) * 0.75).toFixed(3)); // grey depth
    s.setProperty('--mat', span(p, 0.46, 0.74).toFixed(3)); // colour rises
    s.setProperty('--anno', (span(p, 0.04, 0.16) * (1 - span(p, 0.62, 0.78))).toFixed(3));
    s.setProperty('--lines', (1 - span(p, 0.7, 0.92)).toFixed(3)); // linework lifts
    s.setProperty('--push', span(p, 0.5, 1).toFixed(3)); // camera
  });

  const item = items[index];
  const X = (x) => x + M.l;
  const Y = (y) => y + M.t;

  return (
    <section ref={ref} className="build-transform" aria-label="From drawing to built">
      <div className="build-transform__stage">
        <figure className="build-transform__sheet" style={{ aspectRatio: `${SHEET.w} / ${SHEET.h}` }}>
          <div
            className="build-transform__frame"
            style={{
              left: `${(M.l / SHEET.w) * 100}%`,
              top: `${(M.t / SHEET.h) * 100}%`,
              width: `${(IMG.w / SHEET.w) * 100}%`,
              height: `${(IMG.h / SHEET.h) * 100}%`,
              ...(paper ? { background: paper } : {}),
            }}
          >
            <div className="build-transform__camera">
              <img className="build-transform__mono" src={render} alt="" />
              <img className="build-transform__colour" src={render} alt="The finished render" />
              <img className="build-transform__drawing" src={drawing} alt="Technical section drawing" />
            </div>
          </div>

          <svg className="build-transform__notes" viewBox={`0 0 ${SHEET.w} ${SHEET.h}`} aria-hidden="true">
            {/* frame + cut line weight */}
            <rect className="bt-draw" pathLength="1" x={X(0)} y={Y(0)} width={IMG.w} height={IMG.h} />

            {/* levels on the left, dashed across */}
            {levels.map((l) => (
              <g key={l.label} className="bt-level">
                <line className="bt-dash" x1={X(-40)} x2={X(IMG.w)} y1={Y(l.y)} y2={Y(l.y)} />
                <path className="bt-mark" d={`M${X(-120)} ${Y(l.y)} h70 M${X(-60)} ${Y(l.y) - 9} l9 9 -9 9 -9 -9 z`} />
                <text x={X(-120)} y={Y(l.y) - 10}>{l.value}</text>
                <text className="bt-small" x={X(-120)} y={Y(l.y) + 22}>{l.label}</text>
              </g>
            ))}

            {/* overall height, right */}
            {levels.length > 1 && (
              <g className="bt-dim">
                <line x1={X(IMG.w + 50)} x2={X(IMG.w + 50)} y1={Y(levels[0].y)} y2={Y(levels[levels.length - 1].y)} />
                {[levels[0].y, levels[levels.length - 1].y].map((y) => (
                  <line key={y} x1={X(IMG.w + 40)} x2={X(IMG.w + 60)} y1={Y(y) + 10} y2={Y(y) - 10} />
                ))}
                <text transform={`translate(${X(IMG.w + 80)} ${Y((levels[0].y + levels[levels.length - 1].y) / 2)}) rotate(-90)`} textAnchor="middle">
                  {levels[0].value.replace('+', '')}
                </text>
              </g>
            )}

            {/* callouts: label outside the drawing, leader to the point */}
            {callouts.map((c) => {
              const top = c.side === 'top';
              const ly = top ? -34 - (c.row ?? 0) * 34 : IMG.h + 46 + (c.row ?? 0) * 34;
              return (
                <g key={c.label} className="bt-callout">
                  <path className="bt-draw" pathLength="1" d={`M${X(c.x)} ${Y(ly + (top ? 10 : -20))} V${Y(c.y)}`} />
                  <circle cx={X(c.x)} cy={Y(c.y)} r="4" />
                  <text x={X(c.x)} y={Y(ly)} textAnchor="middle">{c.label}</text>
                </g>
              );
            })}

            {/* title block */}
            <g className="bt-title">
              <text className="bt-big" x={X(0)} y={Y(IMG.h + 140)}>{title}</text>
              <line x1={X(0)} x2={X(420)} y1={Y(IMG.h + 152)} y2={Y(IMG.h + 152)} />
              <text className="bt-small" x={X(0)} y={Y(IMG.h + 178)}>{[meta, scale && `Scale ${scale}`].filter(Boolean).join(' · ')}</text>
              {scale && (
                <g transform={`translate(${X(IMG.w - 300)} ${Y(IMG.h + 150)})`}>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <rect key={i} x={i * 60} y="0" width="60" height="8" className={i % 2 ? 'bt-fill' : ''} />
                  ))}
                  {['0', '0.5', '1.0', '1.5', '2.0', '2.5m'].map((t, i) => (
                    <text key={t} className="bt-small" x={i * 60} y="32" textAnchor="middle">{t}</text>
                  ))}
                </g>
              )}
            </g>
          </svg>
        </figure>

        <div className="build-transform__copy">
          {items.map((it, i) => (
            <div key={it.title} className={`build-transform__item ${i === index ? 'is-on' : ''}`.trim()} aria-hidden={i !== index}>
              <h2 className="build-transform__title">{it.title}</h2>
              <p className="build-transform__text">{it.text}</p>
            </div>
          ))}
        </div>

        <p className="build-transform__counter" aria-hidden="true">
          <span>{item.step}</span>
          <span>{String(index + 1).padStart(2, '0')}</span>
          <span className="build-transform__total">{String(items.length).padStart(2, '0')}</span>
        </p>
      </div>
    </section>
  );
}
