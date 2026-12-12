"use client";
import { motion, useReducedMotion } from "motion/react";

/** Revelación al hacer scroll. El contenido siempre está en el HTML (SEO); sin JS se muestra vía <noscript>. */
export function Reveal({ children, delay = 0, y = 28, className = "", as = "div" }: { children: React.ReactNode; delay?: number; y?: number; className?: string; as?: "div" | "section" | "li" | "article" }) {
  const reduce = useReducedMotion();
  const M = motion[as];
  return (
    <M
      data-reveal
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </M>
  );
}
