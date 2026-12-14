"use client";
import { motion } from "motion/react";
import { useReducedMotionAfterMount } from "@/lib/reduced-motion";
import { avizoraSources } from "@/content/avizora";

/** Grafo animado: múltiples fuentes conectadas al motor Avizora. */
export function SourceGraph() {
  const reduce = useReducedMotionAfterMount();
  const W = 1000, H = 560, cx = 700, cy = 280;
  const n = avizoraSources.length;
  const nodes = avizoraSources.map((s, i) => ({ ...s, x: 215, y: 30 + (i * (H - 60)) / (n - 1) }));

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-labelledby="sg-title sg-desc">
        <title id="sg-title">Fuentes de datos conectadas al motor de Avizora</title>
        <desc id="sg-desc">{nodes.map((s) => `${s.name} (${s.kind})`).join(", ")} convergen en el motor de señales.</desc>
        <defs>
          <radialGradient id="core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#C1FF38" stopOpacity=".55" />
            <stop offset="100%" stopColor="#C1FF38" stopOpacity="0" />
          </radialGradient>
        </defs>
        {nodes.map((s, i) => {
          const d = `M ${s.x + 10} ${s.y} C ${s.x + 260} ${s.y}, ${cx - 240} ${cy}, ${cx - 70} ${cy}`;
          const dashed = s.status === "confirmar";
          return (
            <g key={s.name}>
              <path d={d} fill="none" stroke="rgba(245,245,245,.12)" strokeWidth="1" strokeDasharray={dashed ? "4 6" : undefined} />
              {!reduce && !dashed && (
                <motion.circle r="2.6" fill="#C1FF38"
                  initial={{ offsetDistance: "0%", opacity: 0 }}
                  animate={{ offsetDistance: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
                  transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.37, ease: "easeInOut" }}
                  style={{ offsetPath: `path("${d}")` }}
                />
              )}
              <circle cx={s.x} cy={s.y} r="4" fill={dashed ? "transparent" : "#F5F5F5"} stroke="#F5F5F5" strokeWidth="1" />
              <text x={s.x - 14} y={s.y + 4} textAnchor="end" fill={dashed ? "#A1A1A1" : "#F5F5F5"} fontSize="14" fontFamily="var(--font-display)">{s.name}</text>
            </g>
          );
        })}
        <circle cx={cx} cy={cy} r="150" fill="url(#core)" />
        {!reduce && [0, 1, 2].map((k) => (
          <motion.circle key={k} cx={cx} cy={cy} r="70" fill="none" stroke="#C1FF38" strokeWidth="1"
            animate={{ r: [70, 150], opacity: [0.5, 0] }} transition={{ duration: 3, repeat: Infinity, delay: k, ease: "easeOut" }} />
        ))}
        <circle cx={cx} cy={cy} r="70" fill="#080808" stroke="#C1FF38" strokeWidth="1.5" />
        <text x={cx} y={cy - 4} textAnchor="middle" fill="#F5F5F5" fontSize="20" fontFamily="var(--font-display)">Motor</text>
        <text x={cx} y={cy + 20} textAnchor="middle" fill="#C1FF38" fontSize="12" fontFamily="var(--font-mono)" letterSpacing="2">AVIZORA</text>
        <path d={`M ${cx + 70} ${cy} L ${W - 40} ${cy}`} stroke="#C1FF38" strokeWidth="1.5" />
        <text x={W - 40} y={cy - 14} textAnchor="end" fill="#A1A1A1" fontSize="12" fontFamily="var(--font-mono)">SEÑALES →</text>
        <text x={W - 40} y={cy + 26} textAnchor="end" fill="#A1A1A1" fontSize="12" fontFamily="var(--font-mono)">ALERTAS · CRM</text>
      </svg>
      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] text-mute">
        <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-paper" /> Publicada en avizora.cl (12-12-2026)</li>
        <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full border border-paper" /> Por confirmar con el backend</li>
      </ul>
    </div>
  );
}
