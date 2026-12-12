import { icons } from "@/lib/icons";

/** Logo oficial si existe en simple-icons; si no, wordmark tipográfico (nunca un logo inventado). */
export function BrandLogo({ icon, name, size = 20, className = "" }: { icon?: string; name: string; size?: number; className?: string }) {
  const si = icon ? icons[icon] : undefined;
  if (!si) {
    return (
      <span className={`font-mono text-[11px] uppercase tracking-wider ${className}`} aria-label={name}>
        {name}
      </span>
    );
  }
  return (
    <svg role="img" aria-label={name} viewBox="0 0 24 24" width={size} height={size} className={className} fill="currentColor">
      <title>{name}</title>
      <path d={si.path} />
    </svg>
  );
}
