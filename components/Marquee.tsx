/** Marquesina CSS pura (sin JS). Se detiene con prefers-reduced-motion. */
export function Marquee({ children, speed = 40, reverse = false, label }: { children: React.ReactNode; speed?: number; reverse?: boolean; label: string }) {
  return (
    <div className="marquee group relative overflow-hidden" role="region" aria-label={label}>
      <div className="marquee-track flex w-max gap-14" style={{ animationDuration: `${speed}s`, animationDirection: reverse ? "reverse" : "normal" }}>
        <div className="flex shrink-0 items-center gap-14">{children}</div>
        <div className="flex shrink-0 items-center gap-14" aria-hidden>{children}</div>
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink to-transparent" />
    </div>
  );
}
