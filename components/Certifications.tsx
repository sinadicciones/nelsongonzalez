import { certifications } from "@/content/certifications";
import { BrandLogo } from "./BrandLogo";

/** Certificaciones como logos, sin fechas. */
export function Certifications() {
  return (
    <ul className="grid grid-cols-2 border-l border-t hairline sm:grid-cols-3 lg:grid-cols-5">
      {certifications.map((c) => (
        <li key={c.name} className="flex flex-col items-start gap-5 border-b border-r hairline p-6">
          <span className="flex h-8 items-center text-paper/85">
            <BrandLogo icon={c.icon} name={c.issuer} size={28} />
          </span>
          <span>
            <span className="block text-sm leading-snug text-paper">{c.name}</span>
            <span className="mt-1 block font-mono text-[11px] text-mute">{c.issuer}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
