import { FALCON_PATH } from "@/components/ui/FalconMark";

/**
 * Original hero illustration: a falcon tracked inside GPS / radio-telemetry
 * rings. Pure SVG — no photographs, no external assets.
 */
export function TelemetryArt({ label }: { label: string }) {
  const ticks = Array.from({ length: 72 }, (_, i) => i * 5);
  return (
    <svg viewBox="0 0 520 520" className="h-auto w-full" role="img" aria-label={label}>
      <defs>
        <radialGradient id="ta-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#c6a46a" stopOpacity="0.18" />
          <stop offset="70%" stopColor="#25332c" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#101310" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ta-sweep" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#c6a46a" stopOpacity="0" />
          <stop offset="100%" stopColor="#c6a46a" stopOpacity="0.32" />
        </linearGradient>
      </defs>

      <circle cx="260" cy="260" r="250" fill="url(#ta-glow)" />

      {/* Range rings */}
      <g fill="none" stroke="#d5bf97">
        <circle cx="260" cy="260" r="236" strokeOpacity="0.28" />
        <circle cx="260" cy="260" r="180" strokeOpacity="0.2" />
        <circle cx="260" cy="260" r="124" strokeOpacity="0.16" strokeDasharray="2 6" />
        <circle cx="260" cy="260" r="68" strokeOpacity="0.14" />
        <line x1="260" y1="24" x2="260" y2="496" strokeOpacity="0.08" />
        <line x1="24" y1="260" x2="496" y2="260" strokeOpacity="0.08" />
      </g>

      {/* Bearing ticks */}
      <g stroke="#c6a46a">
        {ticks.map((deg) => {
          const long = deg % 30 === 0;
          const r1 = 236;
          const r2 = long ? 222 : 230;
          const a = ((deg - 90) * Math.PI) / 180;
          return (
            <line
              key={deg}
              x1={260 + r1 * Math.cos(a)}
              y1={260 + r1 * Math.sin(a)}
              x2={260 + r2 * Math.cos(a)}
              y2={260 + r2 * Math.sin(a)}
              strokeOpacity={long ? 0.7 : 0.3}
              strokeWidth={long ? 1.5 : 1}
            />
          );
        })}
      </g>
      <text x="260" y="16" textAnchor="middle" fill="#c6a46a" fontSize="12" fontFamily="var(--font-manrope), sans-serif" fontWeight="600">
        N
      </text>

      {/* Slow sweep — the page's single ambient motion (disabled for reduced motion) */}
      <g className="origin-center animate-sweep motion-reduce:animate-none" style={{ transformBox: "view-box" }} data-print-hide>
        <path d="M260 260 L496 260 A236 236 0 0 0 464.4 142 Z" fill="url(#ta-sweep)" />
      </g>

      {/* Flight track */}
      <path
        d="M70 380 C 140 300 190 330 240 270 S 340 170 420 150"
        fill="none"
        stroke="#d5bf97"
        strokeOpacity="0.45"
        strokeWidth="1.4"
        strokeDasharray="1 7"
        strokeLinecap="round"
      />
      <g fill="#c6a46a">
        <circle cx="70" cy="380" r="3" opacity="0.5" />
        <circle cx="152" cy="318" r="3" opacity="0.6" />
        <circle cx="240" cy="270" r="3" opacity="0.75" />
        <circle cx="330" cy="190" r="3" opacity="0.9" />
      </g>

      {/* Falcon at the latest fix */}
      <g transform="translate(318 108) rotate(-16) scale(0.7)">
        <path d={FALCON_PATH} fill="#e6d8bd" />
      </g>
      <circle cx="412" cy="150" r="22" fill="none" stroke="#c6a46a" strokeOpacity="0.55" />
      <circle cx="412" cy="150" r="34" fill="none" stroke="#c6a46a" strokeOpacity="0.25" />
    </svg>
  );
}
