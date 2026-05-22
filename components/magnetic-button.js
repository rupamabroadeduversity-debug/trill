"use client";

import { useMemo, useState } from "react";
import clsx from "clsx";

export default function MagneticButton({
  children,
  className,
  href,
  onClick,
  type = "button",
  target,
  rel,
}) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const Comp = useMemo(() => (href ? "a" : "button"), [href]);

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 16;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 16;
    setOffset({ x, y });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  return (
    <Comp
      href={href}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      target={target}
      rel={rel}
      type={href ? undefined : type}
      className={clsx(
        "group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:border-white/25",
        className,
      )}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      }}
    >
      <span className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.16),transparent_55%)] opacity-0 transition duration-300 group-hover:opacity-100" />
      <span className="relative z-10">{children}</span>
    </Comp>
  );
}
