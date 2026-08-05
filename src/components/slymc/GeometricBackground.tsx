"use client";

export function GeometricBackground({ className = "" }: { className?: string }) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <svg
        className="absolute inset-0 w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Golden ratio grid lines */}
        {Array.from({ length: 12 }).map((_, i) => (
          <line
            key={`h-${i}`}
            x1="0"
            y1={`${(i + 1) * 8.33}%`}
            x2="100%"
            y2={`${(i + 1) * 8.33}%`}
            stroke="rgba(212,168,67,0.03)"
            strokeWidth="0.5"
          />
        ))}
        {Array.from({ length: 16 }).map((_, i) => (
          <line
            key={`v-${i}`}
            x1={`${(i + 1) * 6.25}%`}
            y1="0"
            x2={`${(i + 1) * 6.25}%`}
            y2="100%"
            stroke="rgba(212,168,67,0.03)"
            strokeWidth="0.5"
          />
        ))}
        {/* Golden ratio diagonals */}
        <line x1="0" y1="0" x2="100%" y2="100%" stroke="rgba(212,168,67,0.04)" strokeWidth="0.5" />
        <line x1="100%" y1="0" x2="0" y2="100%" stroke="rgba(212,168,67,0.04)" strokeWidth="0.5" />
        <line x1="61.8%" y1="0" x2="61.8%" y2="100%" stroke="rgba(212,168,67,0.06)" strokeWidth="1" />
        <line x1="0" y1="61.8%" x2="100%" y2="61.8%" stroke="rgba(212,168,67,0.06)" strokeWidth="1" />
        {/* Golden spiral approximation using arcs */}
        <g className="golden-spiral" style={{ transformOrigin: "50% 50%" }}>
          <circle cx="50%" cy="50%" r="38.2%" fill="none" stroke="rgba(212,168,67,0.04)" strokeWidth="0.5" strokeDasharray="4 8" />
          <circle cx="50%" cy="50%" r="23.6%" fill="none" stroke="rgba(212,168,67,0.05)" strokeWidth="0.5" strokeDasharray="4 8" />
          <circle cx="50%" cy="50%" r="14.6%" fill="none" stroke="rgba(212,168,67,0.06)" strokeWidth="0.5" strokeDasharray="4 8" />
        </g>
      </svg>
    </div>
  );
}
