import { useRef } from 'react';
import { useStickyProgress } from '@/hooks/useStickyProgress';
import './ArchTunnel.css';

const FRAMES = 12;
const GAP = 260;

/** A dark corridor of frames rushing past, ending in a lit doorway that opens onto the next (light) section. */
export function ArchTunnel() {
  const ref = useRef(null);
  const frames = useRef([]);
  const door = useRef(null);

  useStickyProgress(ref, (p) => {
    const travel = Math.min(1, p / 0.8) * FRAMES * GAP;
    frames.current.forEach((el, i) => {
      if (!el) return;
      const z = travel - i * GAP;
      const opacity = z > 250 ? Math.max(0, 1 - (z - 250) / 200) : Math.max(0, 1 + z / (GAP * 6));
      el.style.transform = `translate(-50%, -50%) translateZ(${z.toFixed(1)}px)`;
      el.style.opacity = opacity.toFixed(3);
    });
    if (door.current) {
      const k = Math.max(0, (p - 0.55) / 0.45);
      door.current.style.transform = `translate(-50%, -50%) scale(${(0.06 + k * k * 1.2).toFixed(4)})`;
      door.current.style.opacity = Math.min(1, p * 4).toFixed(3);
    }
  });

  return (
    <section ref={ref} className="arch-tunnel" aria-hidden="true">
      <div className="arch-tunnel__stage">
        <div ref={door} className="arch-tunnel__door" />
        {Array.from({ length: FRAMES }, (_, i) => (
          <span key={i} ref={(el) => (frames.current[i] = el)} className="arch-tunnel__frame" />
        ))}
      </div>
    </section>
  );
}
