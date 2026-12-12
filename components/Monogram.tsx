/** Monograma NG. — tipográfico, geométrico, con el punto como acento. */
export function Monogram({ className = "", title = "NG. — Nelson González" }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 64 32" className={className} role="img" aria-label={title}>
      <title>{title}</title>
      <path d="M2 30V2h3.2L20 23.5V2h3.6v28h-3.2L5.6 8.5V30z" fill="currentColor" />
      <path d="M43.4 30.6c-8 0-13.6-5.9-13.6-14.6S35.5 1.4 43.6 1.4c6.2 0 10.6 3.4 12 8.6l-3.6 1c-1.1-3.7-4.2-6.2-8.4-6.2-6 0-10 4.6-10 11.2s4 11.2 10 11.2c5.2 0 8.7-3.2 9-8.4h-9.3v-3.3h12.9v1.7c0 8.2-5 13.4-12.8 13.4z" fill="currentColor" />
      <rect x="58" y="25" width="5.5" height="5.5" fill="#C1FF38" />
    </svg>
  );
}
