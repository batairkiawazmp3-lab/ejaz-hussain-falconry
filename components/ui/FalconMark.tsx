/** Original falcon-in-flight silhouette (stooping, wings swept). Decorative. */
export const FALCON_PATH =
  "M100 16C103.6 16 105.6 19 105.6 22.8L106.6 30.2C116.5 28 128.5 26.6 140.5 28C159 30.4 180 40 198 56C183 52.6 169 50.2 157 49.2C146 48.4 136.5 48.6 128.4 49.6C120.4 50.6 114.2 52.4 110.2 54.6L108.6 64.5L112.4 92C105.4 94.6 94.6 94.6 87.6 92L91.4 64.5L89.8 54.6C85.8 52.4 79.6 50.6 71.6 49.6C63.5 48.6 54 48.4 43 49.2C31 50.2 17 52.6 2 56C20 40 41 30.4 59.5 28C71.5 26.6 83.5 28 93.4 30.2L94.4 22.8C94.4 19 96.4 16 100 16Z";

export function FalconMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 200 100" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <path d={FALCON_PATH} fill="currentColor" />
    </svg>
  );
}
