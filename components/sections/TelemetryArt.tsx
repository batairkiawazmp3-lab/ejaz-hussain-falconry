import type { Locale } from "@/config/site";
import { Photo } from "@/components/ui/Photo";

/**
 * Hero visual: Ejaz Hussain's portrait centred inside
 * GPS / radio-telemetry range rings with bearing ticks.
 */
export function TelemetryArt({ locale }: { locale: Locale }) {
  const ticks = Array.from({ length: 72 }, (_, i) => i * 5);
  return (
    <div className="relative mx-auto aspect-square w-full">
      <svg viewBox="0 0 520 520" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="ta-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#c6a46a" stopOpacity="0.16" />
            <stop offset="70%" stopColor="#25332c" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#101310" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ta-sweep" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#c6a46a" stopOpacity="0" />
            <stop offset="100%" stopColor="#c6a46a" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <circle cx="260" cy="260" r="250" fill="url(#ta-glow)" />
        <g fill="none" stroke="#d5bf97">
          <circle cx="260" cy="260" r="236" strokeOpacity="0.28" />
          <circle cx="260" cy="260" r="200" strokeOpacity="0.16" strokeDasharray="2 6" />
          <line x1="260" y1="24" x2="260" y2="496" strokeOpacity="0.07" />
          <line x1="24" y1="260" x2="496" y2="260" strokeOpacity="0.07" />
        </g>
        <g stroke="#c6a46a">
          {ticks.map((deg) => {
            const long = deg % 30 === 0;
            const a = ((deg - 90) * Math.PI) / 180;
            const r1 = 236;
            const r2 = long ? 222 : 230;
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
        <text x="260" y="16" textAnchor="middle" fill="#c6a46a" fontSize="12" fontWeight="600">
          N
        </text>
        {/* The page's single ambient motion; disabled for reduced motion and in print */}
        <g className="origin-center animate-sweep motion-reduce:animate-none" style={{ transformBox: "view-box" }} data-print-hide>
          <path d="M260 260 L496 260 A236 236 0 0 0 464.4 142 Z" fill="url(#ta-sweep)" />
        </g>
        {/* Position fixes on the outer track */}
        <g fill="#c6a46a">
          <circle cx="440" cy="118" r="3.5" />
          <circle cx="440" cy="118" r="12" fill="none" stroke="#c6a46a" strokeOpacity="0.5" />
          <circle cx="470" cy="210" r="2.5" opacity="0.6" />
          <circle cx="62" cy="378" r="2.5" opacity="0.5" />
        </g>
      </svg>
      {/* Portrait, centred on the rings, with viewfinder corner brackets */}
      <div className="absolute left-1/2 top-1/2 aspect-[4/5] w-[56%] -translate-x-1/2 -translate-y-1/2">
        <div className="absolute inset-0 overflow-hidden rounded-[3px] bg-olive-deep shadow-[0_30px_60px_-20px_rgba(0,0,0,0.75)] ring-1 ring-gold/40">
          <Photo k="ejazWhiteFalcon" locale={locale} priority sizes="(min-width: 1024px) 280px, 55vw" position="50% 0%" />
        </div>
        <span aria-hidden="true" className="absolute -left-3 -top-3 size-5 border-l-2 border-t-2 border-gold" />
        <span aria-hidden="true" className="absolute -right-3 -top-3 size-5 border-r-2 border-t-2 border-gold" />
        <span aria-hidden="true" className="absolute -bottom-3 -left-3 size-5 border-b-2 border-l-2 border-gold" />
        <span aria-hidden="true" className="absolute -bottom-3 -right-3 size-5 border-b-2 border-r-2 border-gold" />
      </div>
    </div>
  );
}
