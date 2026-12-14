"use client";
import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

/**
 * prefers-reduced-motion sin error de hidratación: el primer render es igual al HTML
 * del servidor (con animación) y la preferencia del usuario se aplica al montar.
 * Úsalo cuando la preferencia cambia la estructura o las clases del HTML.
 */
export function useReducedMotionAfterMount(): boolean {
  const prefers = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && !!prefers;
}
