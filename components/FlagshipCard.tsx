"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotionAfterMount } from "@/lib/reduced-motion";
import type { Project } from "@/content/projects";

export function FlagshipCard({ p, index, label }: { p: Project; index: number; label: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotionAfterMount();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-6%", "6%"]);
  const flip = index % 2 === 1;

  return (
    <article ref={ref} className="grid items-center gap-10 border-t hairline py-16 md:grid-cols-12 md:gap-14 md:py-24">
      <div className={`md:col-span-5 ${flip ? "md:order-2" : ""}`}>
        <p className="eyebrow flex items-center gap-3"><span className="text-lime">0{index + 1}</span> {label}</p>
        <h3 className="mt-6 break-words font-display text-[clamp(2.2rem,4vw,4.2rem)] font-medium leading-[0.95]">{p.name}</h3>
        <p className="mt-2 font-mono text-xs text-mute">{p.domain} · {p.category}</p>
        <p className="mt-8 text-xl leading-snug text-paper/90">{p.headline}</p>
        <p className="mt-4 leading-relaxed text-mute">{p.summary}</p>
        {p.reportedResults.length > 0 && (
          <ul className="mt-8 grid grid-cols-2 gap-px bg-paper/10">
            {p.reportedResults.slice(0, 4).map((r) => (
              <li key={r.label} className="bg-ink p-4">
                <p className="font-display text-2xl text-lime">{r.value}</p>
                <p className="mt-1 text-xs leading-snug text-mute">{r.label}</p>
              </li>
            ))}
          </ul>
        )}
        {p.reportedResults.length === 0 && p.publishedFacts.length > 0 && (
          <ul className="mt-8 grid grid-cols-2 gap-px bg-paper/10">
            {p.publishedFacts.slice(0, 4).map((r) => (
              <li key={r.label} className="bg-ink p-4">
                <p className="font-display text-2xl text-lime">{r.value}</p>
                <p className="mt-1 text-xs leading-snug text-mute">{r.label}</p>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
          {p.reportedResults.length > 0 ? "Cada cifra tiene su ficha de evidencia" : "Cifras publicadas por la plataforma · 12-12-2026"}
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href={`/proyectos/${p.slug}`} className="btn-primary">Ver caso de estudio <span aria-hidden>→</span></Link>
          <a href={p.url} target="_blank" rel="noopener" className="btn-ghost">{p.domain} <span aria-hidden>↗</span></a>
        </div>
      </div>
      <Link href={`/proyectos/${p.slug}`} className={`group relative block md:col-span-7 ${flip ? "md:order-1" : ""}`} aria-label={`Caso de estudio ${p.name}`}>
        <div className="relative aspect-[16/10] overflow-hidden border hairline bg-coal">
          {p.screenshot && (
            <motion.div style={{ y }} className="absolute -inset-y-[8%] inset-x-0">
              <Image src={p.screenshot} alt={`Captura real de ${p.domain}`} fill sizes="(min-width: 768px) 58vw, 100vw" className="object-cover object-top grayscale transition duration-700 group-hover:scale-[1.03] group-hover:grayscale-0" />
            </motion.div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/80">Captura real · {p.domain}</div>
        </div>
      </Link>
    </article>
  );
}
