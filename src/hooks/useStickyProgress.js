import { useEffect, useRef } from 'react';

/**
 * For a tall section with a sticky stage: writes --p (0 → 1) on the element
 * while it scrolls past (0 when its top hits the top of the screen, 1 when its
 * bottom reaches the bottom) and calls onProgress(p). One measure per frame;
 * nothing re-renders unless the callback sets state.
 */
export function useStickyProgress(ref, onProgress) {
  const callback = useRef(onProgress);
  callback.current = onProgress;

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    let frame = 0;
    const measure = () => {
      frame = 0;
      const box = element.getBoundingClientRect();
      const run = box.height - window.innerHeight;
      const raw = run > 0 ? -box.top / run : box.top < 0 ? 1 : 0;
      const p = Math.min(1, Math.max(0, raw));
      element.style.setProperty('--p', p.toFixed(4));
      callback.current?.(p);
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
  }, [ref]);
}
