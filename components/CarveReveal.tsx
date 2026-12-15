"use client";

import { useEffect, useId, useRef, useState } from "react";

/**
 * Covers its children with an ink block and, when scrolled into view,
 * carves the block away in zig-zag gouge strokes.
 */
export function CarveReveal({
  children,
  className = "",
  ink = "#141414",
  delay = 0,
  passes = 7,
}: {
  children: React.ReactNode;
  className?: string;
  ink?: string;
  delay?: number;
  passes?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const raw = useId();
  const id = `m${raw.replace(/[^a-zA-Z0-9]/g, "")}`;
  const [phase, setPhase] = useState<"waiting" | "carving" | "done">("waiting");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          window.setTimeout(() => setPhase("carving"), delay);
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);

  useEffect(() => {
    if (phase !== "carving") return;
    const t = window.setTimeout(() => setPhase("done"), 1500 + passes * 40);
    return () => window.clearTimeout(t);
  }, [phase, passes]);

  // A zig-zag that sweeps the whole box, row by row.
  const step = 100 / passes;
  let d = `M -10 ${step / 2}`;
  for (let i = 0; i < passes; i++) {
    const y = step * i + step / 2;
    const ny = y + step;
    d += i % 2 === 0 ? ` L 110 ${y + step * 0.2} L 110 ${ny}` : ` L -10 ${y + step * 0.2} L -10 ${ny}`;
  }

  return (
    <div ref={ref} className={`reveal ${className}`} data-phase={phase}>
      {children}
      {phase !== "done" && (
        <svg className="reveal__block" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
              <rect width="100" height="100" fill="white" />
              <path
                className="reveal__cut"
                d={d}
                pathLength={1}
                fill="none"
                stroke="black"
                strokeWidth={step * 1.25}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </mask>
          </defs>
          <rect width="100" height="100" fill={ink} mask={`url(#${id})`} />
        </svg>
      )}
    </div>
  );
}
