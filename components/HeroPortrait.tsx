"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { site } from "@/content/site";

const RING = "THE NELSON EXPERIMENT · ESTRATEGIA · CREATIVIDAD · DATOS · TECNOLOGÍA · ";

/** Retrato real en B/N con anillo tipográfico giratorio, mira HUD y parallax al puntero. */
export function HeroPortrait() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 16 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 120, damping: 16 });
  const px = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 16 });
  const py = useSpring(useTransform(my, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 16 });

  return (
    <div
      ref={ref}
      className="relative mx-auto aspect-square w-full max-w-[520px] [perspective:1000px]"
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => { mx.set(0); my.set(0); }}
    >
      {/* Anillo de texto */}
      <motion.svg
        viewBox="0 0 200 200"
        className="absolute inset-0 h-full w-full text-paper/60"
        aria-hidden
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <path id="ring" d="M100,100 m-94,0 a94,94 0 1,1 188,0 a94,94 0 1,1 -188,0" />
        </defs>
        <text fontSize="6.2" letterSpacing="2.4" fill="currentColor" fontFamily="var(--font-mono)">
          <textPath href="#ring">{RING + RING}</textPath>
        </text>
      </motion.svg>

      {/* Marcas HUD */}
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden>
        <circle cx="100" cy="100" r="86" fill="none" stroke="rgba(245,245,245,.14)" strokeWidth=".4" />
        {Array.from({ length: 60 }).map((_, i) => {
          const a = (i / 60) * Math.PI * 2;
          const long = i % 5 === 0;
          const r1 = 86, r2 = long ? 82 : 84;
          // Redondeo: el servidor y el navegador imprimen distinto los decimales largos (error de hidratación).
          const p = (n: number) => Math.round(n * 1000) / 1000;
          return <line key={i} x1={p(100 + Math.cos(a) * r1)} y1={p(100 + Math.sin(a) * r1)} x2={p(100 + Math.cos(a) * r2)} y2={p(100 + Math.sin(a) * r2)} stroke={i === 45 ? "#C1FF38" : "rgba(245,245,245,.35)"} strokeWidth={long ? ".6" : ".3"} />;
        })}
        <line x1="100" y1="2" x2="100" y2="10" stroke="#C1FF38" strokeWidth=".6" />
        <line x1="100" y1="190" x2="100" y2="198" stroke="#C1FF38" strokeWidth=".6" />
        <line x1="2" y1="100" x2="10" y2="100" stroke="#C1FF38" strokeWidth=".6" />
        <line x1="190" y1="100" x2="198" y2="100" stroke="#C1FF38" strokeWidth=".6" />
      </svg>

      {/* Retrato */}
      <motion.div style={{ rotateX: rx, rotateY: ry }} className="absolute inset-[14%]">
        <motion.div style={{ x: px, y: py }} className="relative h-full w-full overflow-hidden rounded-full">
          {site.portrait.src && (
            <Image src={site.portrait.src} alt={site.portrait.alt} fill priority sizes="(min-width: 1024px) 30vw, 80vw" className="scale-[1.06] object-cover contrast-[1.05]" />
          )}
          {/* Siempre en el HTML (misma estructura en servidor y cliente); con movimiento reducido se oculta. */}
          <motion.div
            aria-hidden
            className="absolute inset-x-0 h-1/3 bg-gradient-to-b from-transparent via-lime/20 to-transparent mix-blend-screen motion-reduce:hidden"
            animate={reduce ? undefined : { top: ["-35%", "105%"] }}
            transition={{ duration: 3.6, repeat: Infinity, repeatDelay: 2.4, ease: [0.65, 0, 0.35, 1] }}
          />
          <div aria-hidden className="absolute inset-0 rounded-full shadow-[inset_0_0_80px_30px_rgba(8,8,8,.55)]" />
        </motion.div>
      </motion.div>

      {/* Etiquetas */}
      <div className="absolute -left-2 top-[18%] hidden border border-paper/15 bg-ink/80 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-mute backdrop-blur sm:block">
        Sujeto · N. González R.
      </div>
      <div className="absolute -right-2 bottom-[20%] hidden border border-lime/40 bg-ink/80 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-lime backdrop-blur sm:block">
        ● Creatividad: 100%
      </div>
    </div>
  );
}
