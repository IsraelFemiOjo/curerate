'use client';

// A grid of dots where some are filled in. Used to show numbers at a human
// scale: one dot = one person. The filled dots appear one by one the first
// time the grid scrolls into view.
import { useEffect, useRef, useState } from 'react';

// Spreads the filled dots across the grid instead of bunching them at the top.
// The same order every time, so the picture never changes between visits.
function spreadOrder(total) {
  const order = Array.from({ length: total }, (_, i) => i);
  let seed = 7;
  for (let i = total - 1; i > 0; i--) {
    seed = (seed * 16807) % 2147483647;
    const j = seed % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

export default function DotField({ total, filled, label, duration = 2400 }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(0); // how many filled dots are visible now
  const [order] = useState(() => spreadOrder(total));
  const target = useRef(filled);
  const current = useRef(0); // the latest count, readable inside the animation

  // Start (or restart) counting toward `filled` whenever it changes or the grid comes into view.
  useEffect(() => {
    target.current = filled;
    const el = ref.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      current.current = filled;
      setShown(filled);
      return;
    }
    let frame;
    let started = false;
    const run = () => {
      started = true;
      const from = current.current;
      const start = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3); // fast at first, settles at the end
        current.current = Math.round(from + (target.current - from) * eased);
        setShown(current.current);
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) run();
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [filled, duration]);

  const on = new Set(order.slice(0, shown));
  return (
    <figure className="dotfield" ref={ref}>
      <div className="dots" role="img" aria-label={label}>
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={on.has(i) ? 'dot on' : 'dot'} />
        ))}
      </div>
    </figure>
  );
}
