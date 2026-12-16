import { useRef, useState, type KeyboardEvent, type TouchEvent } from 'react';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';

export function useCarousel(count: number) {
  const [index, select] = useState(0);
  const start = useRef<{ clientX: number; clientY: number } | null>(null);
  const step = (n: number) => select((i) => (i + n + count) % count);
  const gestures = {
    onKeyDown(event: KeyboardEvent) {
      if (event.target instanceof HTMLSelectElement) return;
      if (event.key === 'ArrowLeft') step(-1);
      if (event.key === 'ArrowRight') step(1);
    },
    onTouchStart(event: TouchEvent) {
      start.current = event.touches.length === 1 ? event.touches[0] : null;
    },
    onTouchEnd(event: TouchEvent) {
      if (!start.current) return;
      const dx = event.changedTouches[0].clientX - start.current.clientX;
      const dy = event.changedTouches[0].clientY - start.current.clientY;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) step(dx > 0 ? -1 : 1);
      start.current = null;
    },
  };
  return { index, select, step, gestures };
}

export function Arrows({
  step,
  previous,
  next,
}: {
  step: (delta: number) => void;
  previous: string;
  next: string;
}) {
  return (
    <div className="arrows">
      <button className="icon" aria-label={previous} onClick={() => step(-1)}>
        <FiArrowLeft />
      </button>
      <button className="icon" aria-label={next} onClick={() => step(1)}>
        <FiArrowRight />
      </button>
    </div>
  );
}
