/** Layered dune horizon used at the foot of page heroes. Decorative. */
export function HorizonLines({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path d="M0 120 C 240 70 420 92 640 104 S 1080 64 1440 96 V160 H0Z" fill="currentColor" opacity="0.35" />
      <path d="M0 140 C 300 104 560 126 820 132 S 1220 108 1440 124 V160 H0Z" fill="currentColor" opacity="0.6" />
    </svg>
  );
}
