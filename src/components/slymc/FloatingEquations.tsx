"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

const equations = [
  { text: "\u03C6 = (1+\u221A5)/2", x: "8%", y: "15%", delay: 0, duration: 12 },
  { text: "e^{i\u03C0} + 1 = 0", x: "85%", y: "12%", delay: 2, duration: 15 },
  { text: "\u222B f(x)dx", x: "75%", y: "70%", delay: 1, duration: 13 },
  { text: "\u03A3 n!", x: "12%", y: "75%", delay: 3, duration: 14 },
  { text: "\u0394x \u2192 0", x: "90%", y: "40%", delay: 4, duration: 11 },
  { text: "P(A|B) = P(A\u2229B)/P(B)", x: "5%", y: "45%", delay: 2.5, duration: 16 },
  { text: "a^2 + b^2 = c^2", x: "45%", y: "8%", delay: 1.5, duration: 12 },
  { text: "\u2207 \u00D7 F", x: "60%", y: "85%", delay: 3.5, duration: 14 },
  { text: "lim(n\u2192\u221E)", x: "20%", y: "90%", delay: 0.5, duration: 11 },
  { text: "det(A-\u03BBI)=0", x: "70%", y: "25%", delay: 4.5, duration: 15 },
  { text: "C(n,k)", x: "35%", y: "60%", delay: 2, duration: 13 },
  { text: "\u03C9 = d\u03B8/dt", x: "55%", y: "50%", delay: 1, duration: 12 },
];

export function FloatingEquations({ dense = false }: { dense?: boolean }) {
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  if (!mounted) return null;

  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
  const count = isMobile ? 4 : dense ? 12 : 8;
  const items = equations.slice(0, count);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {items.map((eq, i) => (
        <span
          key={i}
          className="absolute font-equation text-gold/15 select-none whitespace-nowrap"
          style={{
            left: eq.x,
            top: eq.y,
            fontSize: dense ? "0.7rem" : "0.85rem",
            animation: `float-equation ${eq.duration}s ease-in-out ${eq.delay}s infinite`,
            willChange: "transform, opacity",
          }}
        >
          {eq.text}
        </span>
      ))}
    </div>
  );
}
