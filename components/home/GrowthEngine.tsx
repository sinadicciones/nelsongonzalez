import Link from "next/link";
import { engineNodes, type EngineNode } from "@/content/home";

/**
 * The Growth Engine: el ecosistema como un sistema conectado.
 * Componente de servidor: SVG con SMIL (sin JavaScript), flujos ocultos con
 * prefers-reduced-motion y todo el texto en el HTML para buscadores y agentes.
 */

type Box = { id: string; x: number; y: number; w: number; h: number };
const node = (id: string) => engineNodes.find((n) => n.id === id) as EngineNode;

/* ── Escritorio (horizontal) ── */
const D: Box[] = [
  { id: "estrategia", x: 20, y: 188, w: 170, h: 64 },
  { id: "basededatoschile", x: 320, y: 58, w: 200, h: 64 },
  { id: "avizora", x: 320, y: 188, w: 200, h: 64 },
  { id: "findatos", x: 320, y: 318, w: 200, h: 64 },
  { id: "ia", x: 615, y: 108, w: 220, h: 64 },
  { id: "automatizacion", x: 615, y: 268, w: 220, h: 64 },
  { id: "resultados", x: 905, y: 188, w: 180, h: 64 },
];
const DE = [
  "M190 220 C 255 220, 255 90, 320 90",
  "M190 220 L 320 220",
  "M190 220 C 255 220, 255 350, 320 350",
  "M520 90 C 568 90, 568 140, 615 140",
  "M520 220 C 568 220, 568 140, 615 140",
  "M520 220 C 568 220, 568 300, 615 300",
  "M520 350 C 568 350, 568 300, 615 300",
  "M420 318 L 420 252",
  "M725 172 L 725 268",
  "M835 140 C 870 140, 870 220, 905 220",
  "M835 300 C 870 300, 870 220, 905 220",
];
const DLOOP = "M995 252 C 995 438, 105 438, 105 252";

/* ── Móvil (vertical) ── */
const M: Box[] = [
  { id: "estrategia", x: 100, y: 10, w: 160, h: 52 },
  { id: "basededatoschile", x: 6, y: 120, w: 112, h: 52 },
  { id: "avizora", x: 124, y: 120, w: 112, h: 52 },
  { id: "findatos", x: 242, y: 120, w: 112, h: 52 },
  { id: "ia", x: 90, y: 230, w: 180, h: 52 },
  { id: "automatizacion", x: 90, y: 330, w: 180, h: 52 },
  { id: "resultados", x: 90, y: 430, w: 180, h: 52 },
];
const ME = [
  "M180 62 C 180 92, 62 92, 62 120",
  "M180 62 L 180 120",
  "M180 62 C 180 92, 298 92, 298 120",
  "M62 172 C 62 202, 180 202, 180 230",
  "M180 172 L 180 230",
  "M298 172 C 298 202, 180 202, 180 230",
  "M180 282 L 180 330",
  "M180 382 L 180 430",
];
const MLOOP = "M270 456 C 352 456, 352 36, 260 36";

const SHORT: Record<string, string> = {
  basededatoschile: "BaseDeDatosChile",
  ia: "Inteligencia artificial",
  automatizacion: "Marketing y automatización",
  resultados: "Resultados",
};

function Nodes({ boxes, compact }: { boxes: Box[]; compact?: boolean }) {
  return (
    <>
      {boxes.map((b) => {
        const n = node(b.id);
        const cx = b.x + b.w / 2;
        return (
          <g key={b.id}>
            <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="2" fill="#0d0d0d" stroke={n.own ? "#C1FF38" : "rgba(245,245,245,.22)"} strokeOpacity={n.own ? 0.75 : 1} />
            {n.own && <rect x={b.x} y={b.y} width={b.w} height="2" fill="#C1FF38" />}
            <text x={cx} y={b.y + (compact ? 22 : 27)} textAnchor="middle" className="font-mono" fontSize={compact ? 7.5 : 9.5} letterSpacing="1.4" fill={n.own ? "#C1FF38" : "#a1a1a1"}>
              {(n.own ? `${n.role} · propia` : n.role).toUpperCase()}
            </text>
            <text x={cx} y={b.y + (compact ? 40 : 48)} textAnchor="middle" className="font-display" fontSize={compact ? 11 : 15.5} fill="#f5f5f5">
              {SHORT[b.id] ?? n.name}
            </text>
          </g>
        );
      })}
    </>
  );
}

function Flows({ edges, loop, slow = 1 }: { edges: string[]; loop: string; slow?: number }) {
  return (
    <>
      {edges.map((d, i) => <path key={d} d={d} fill="none" stroke="rgba(245,245,245,.16)" strokeWidth="1" data-i={i} />)}
      <path d={loop} fill="none" stroke="#C1FF38" strokeOpacity=".35" strokeDasharray="3 7" />
      {/* Pulsos de datos: decorativos, se ocultan con movimiento reducido. */}
      <g className="motion-reduce:hidden">
        {edges.map((d, i) => (
          <circle key={d} r="2.6" fill="#C1FF38">
            <animateMotion dur={`${(2.2 + (i % 3) * 0.5) * slow}s`} begin={`${(i * 0.37).toFixed(2)}s`} repeatCount="indefinite" path={d} />
          </circle>
        ))}
        <circle r="2.2" fill="#C1FF38" opacity=".8">
          <animateMotion dur={`${5.5 * slow}s`} repeatCount="indefinite" path={loop} />
        </circle>
      </g>
    </>
  );
}

export function GrowthEngine() {
  const platforms = engineNodes.filter((n) => n.own);
  const capabilities = engineNodes.filter((n) => n.id === "ia" || n.id === "automatizacion");
  return (
    <div>
      <figure className="border hairline bg-[radial-gradient(ellipse_at_50%_40%,rgba(193,255,56,.06),transparent_70%)] p-4 md:p-8">
        <svg viewBox="0 0 1100 450" className="hidden h-auto w-full md:block" role="img" aria-labelledby="ge-title ge-desc">
          <title id="ge-title">The Growth Engine</title>
          <desc id="ge-desc">La estrategia alimenta tres plataformas propias (BaseDeDatosChile, Avizora y Findatos), que pasan por inteligencia artificial y marketing digital hasta los resultados comerciales; la medición vuelve a la estrategia.</desc>
          <Flows edges={DE} loop={DLOOP} />
          <Nodes boxes={D} />
          <text x="550" y="432" textAnchor="middle" className="font-mono" fontSize="9.5" letterSpacing="1.4" fill="#C1FF38" fillOpacity=".7">MEDICIÓN Y OPTIMIZACIÓN · VUELVE A LA ESTRATEGIA</text>
          <text x="430" y="290" className="font-mono" fontSize="8.5" letterSpacing="1" fill="#a1a1a1">ENRIQUECE</text>
        </svg>
        <svg viewBox="0 0 360 500" className="mx-auto block h-auto w-full max-w-sm md:hidden" role="img" aria-label="The Growth Engine: de la estrategia a los resultados comerciales, pasando por BaseDeDatosChile, Avizora, Findatos, inteligencia artificial y marketing digital.">
          <Flows edges={ME} loop={MLOOP} slow={0.8} />
          <Nodes boxes={M} compact />
        </svg>
        <figcaption className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-mute">The Growth Engine · cómo se conectan las piezas en un proyecto</figcaption>
      </figure>

      <ul className="mt-px grid gap-px bg-paper/10 sm:grid-cols-2 lg:grid-cols-5">
        {[...platforms, ...capabilities].map((n) => (
          <li key={n.id} className="flex flex-col bg-ink p-6">
            <p className={`font-mono text-[10px] uppercase tracking-[0.16em] ${n.own ? "text-lime" : "text-mute"}`}>{n.own ? `Plataforma propia · ${n.role}` : n.role}</p>
            <h3 className="mt-3 font-display text-xl leading-tight">{n.name}</h3>
            <p className="mt-3 text-sm leading-relaxed text-paper/70">{n.text}</p>
            {n.href && <Link href={n.href} className="mt-auto pt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-mute hover:text-lime">Ver la plataforma →</Link>}
          </li>
        ))}
      </ul>
    </div>
  );
}
