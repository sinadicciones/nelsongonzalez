"use client";
import { motion, useReducedMotion } from "motion/react";

/** Tipografía cinética: revela palabra por palabra. El texto completo existe en el DOM desde el servidor. */
export function WordReveal({ text, className = "", delay = 0, stagger = 0.06, as = "span", id }: { text: string; className?: string; delay?: number; stagger?: number; as?: "span" | "h1" | "h2" | "p"; id?: string }) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const Tag = as;
  return (
    <Tag id={id} className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            data-reveal
            className="inline-block"
            initial={{ y: "105%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true }}
            transition={reduce ? { duration: 0 } : { duration: 0.9, delay: delay + i * stagger, ease: [0.16, 1, 0.3, 1] }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
