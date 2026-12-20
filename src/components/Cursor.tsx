import { useEffect, useRef } from 'react';

// Elements the ring grows over, and the ones that lean toward the pointer.
const INTERACTIVE = 'a, button, [data-cursor="hover"]';
const MAGNETIC = '.btn, .status, .store';
// How far a magnetic element moves, as a share of the pointer's offset from its center.
const PULL_X = 0.2;
const PULL_Y = 0.3;
// How quickly the ring catches up with the pointer each frame (0 to 1).
const FOLLOW = 0.18;

// A dot that tracks the mouse and a lavender ring that trails it. Only on devices with a
// precise pointer, and never when the visitor asks for reduced motion: there the normal
// system cursor is left alone.
export default function Cursor() {
  const dotRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    const root = document.documentElement;
    root.classList.add('has-cursor');

    let x = -100;
    let y = -100;
    let ringX = x;
    let ringY = y;
    let frame = 0;
    let magnet: HTMLElement | null = null;

    const releaseMagnet = () => {
      if (magnet) magnet.style.translate = '';
      magnet = null;
    };

    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      root.classList.add('cursor-visible');

      const target = event.target instanceof Element ? event.target : null;
      ring.classList.toggle('is-hover', Boolean(target?.closest(INTERACTIVE)));
      ring.classList.toggle('is-gold', Boolean(target?.closest('[data-cursor="gold"]')));

      const next = target?.closest<HTMLElement>(MAGNETIC) ?? null;
      if (next !== magnet) releaseMagnet();
      if (next) {
        magnet = next;
        const rect = next.getBoundingClientRect();
        const dx = x - (rect.left + rect.width / 2);
        const dy = y - (rect.top + rect.height / 2);
        next.style.translate = `${dx * PULL_X}px ${dy * PULL_Y}px`;
      }
    };

    const onDown = () => ring.classList.add('is-down');
    const onUp = () => ring.classList.remove('is-down');
    const onLeave = () => {
      root.classList.remove('cursor-visible');
      releaseMagnet();
    };

    const loop = () => {
      ringX += (x - ringX) * FOLLOW;
      ringY += (y - ringY) * FOLLOW;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      frame = requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    document.addEventListener('pointerleave', onLeave);
    frame = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(frame);
      releaseMagnet();
      root.classList.remove('has-cursor', 'cursor-visible');
    };
  }, []);

  return (
    <div className="cursor" aria-hidden="true">
      <span ref={ringRef} className="cursor-ring" />
      <span ref={dotRef} className="cursor-dot" />
    </div>
  );
}
