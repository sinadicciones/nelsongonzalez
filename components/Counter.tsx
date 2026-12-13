"use client";
import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

const fmt = (n: number, d = 0) => n.toLocaleString("es-CL", { minimumFractionDigits: d, maximumFractionDigits: d });

/** Contador animado. El servidor renderiza el valor final (indexable) y se conserva hasta que el contador entra en vista. */
export function Counter({ value, valueMax, prefix = "", suffix = "", approx }: { value: number; valueMax?: number; prefix?: string; suffix?: string; approx?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const dec = Number.isInteger(value) ? 0 : 2;
  const [v, setV] = useState(value);

  // El valor real se mantiene hasta que el contador entra en vista: solo entonces anima desde 0.
  // Así, quien lee la página sin verlo (lectores, capturas, agentes) nunca encuentra un 0.
  useEffect(() => {
    if (reduce || !inView) return;
    const c = animate(0, value, { duration: 1.8, ease: [0.16, 1, 0.3, 1], onUpdate: (x) => setV(dec ? Math.round(x * 100) / 100 : Math.round(x)) });
    return () => { c.stop(); setV(value); };
  }, [inView, reduce, value, dec]);

  return (
    <span ref={ref} className="tabular-nums">
      {approx ? "≈ " : ""}
      {prefix}
      {fmt(v, dec)}
      {valueMax ? `–${fmt(valueMax)}` : ""}
      {suffix}
    </span>
  );
}
