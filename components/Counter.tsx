"use client";
import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

const fmt = (n: number) => n.toLocaleString("es-CL");

/** Contador animado. El servidor renderiza el valor final (indexable); el cliente anima al entrar en vista. */
export function Counter({ value, valueMax, prefix = "", suffix = "", approx }: { value: number; valueMax?: number; prefix?: string; suffix?: string; approx?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [v, setV] = useState(value);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (reduce) return;
    setArmed(true);
    setV(0);
  }, [reduce]);

  useEffect(() => {
    if (!armed || !inView) return;
    const c = animate(0, value, { duration: 1.8, ease: [0.16, 1, 0.3, 1], onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [armed, inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {approx ? "≈ " : ""}
      {prefix}
      {fmt(v)}
      {valueMax ? `–${fmt(valueMax)}` : ""}
      {suffix}
    </span>
  );
}
