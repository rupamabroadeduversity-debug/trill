"use client";

import { useEffect, useRef, useState } from "react";

export default function StatCounter({ value, suffix = "" }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        const duration = 1200;
        const start = performance.now();
        const isDecimal = !Number.isInteger(value);

        const tick = (time) => {
          const progress = Math.min((time - start) / duration, 1);
          const nextValue = value * progress;
          setDisplay(isDecimal ? Number(nextValue.toFixed(1)) : Math.round(nextValue));

          if (progress < 1) requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.4 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}
