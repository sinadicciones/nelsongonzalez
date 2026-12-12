"use client";
import { useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";

// La transición solo ocurre en navegaciones internas, nunca en la primera carga
// (no afecta LCP ni oculta contenido si JavaScript falla).
let firstLoad = true;

/** Transición editorial entre páginas. */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const animateWipe = !firstLoad && !reduce;
  useEffect(() => {
    firstLoad = false;
  }, []);
  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[95] origin-top bg-lime"
        initial={animateWipe ? { scaleY: 1 } : false}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
      />
      {children}
    </>
  );
}
