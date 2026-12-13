"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { track } from "@/lib/track";
import { XRayHUD } from "./XRayHUD";

const Ctx = createContext<{ on: boolean; toggle: () => void }>({ on: false, toggle: () => {} });
export const useXRay = () => useContext(Ctx);

export function XRayProvider({ children }: { children: React.ReactNode }) {
  const [on, setOn] = useState(false);
  const [scan, setScan] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (localStorage.getItem("ne:xray") === "1") setOn(true);
  }, []);

  // Delegación de eventos: cualquier elemento con data-event="nombre" se mide al hacer clic.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-event]");
      if (el?.dataset.event) track(el.dataset.event, { path: location.pathname, ...(el.dataset.eventId ? { id: el.dataset.eventId } : {}) });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.xray = on ? "on" : "off";
  }, [on]);

  const toggle = useCallback(() => {
    setOn((v) => {
      const next = !v;
      localStorage.setItem("ne:xray", next ? "1" : "0");
      if (next) {
        track("marketer_mode_enabled");
        setScan((s) => s + 1);
      }
      return next;
    });
  }, []);

  return (
    <Ctx.Provider value={{ on, toggle }}>
      {children}
      <XRayHUD on={on} />
      <AnimatePresence>
        {scan > 0 && on && !reduce && (
          <motion.div
            key={scan}
            aria-hidden
            className="pointer-events-none fixed inset-x-0 top-0 z-[90] h-[30vh]"
            style={{ background: "linear-gradient(to bottom, transparent, rgba(193,255,56,.14) 85%, #C1FF38 100%)" }}
            initial={{ y: "-30vh" }}
            animate={{ y: "110vh" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
            onAnimationComplete={() => setScan(0)}
          >
            <span className="absolute bottom-1 right-4 font-mono text-[10px] uppercase tracking-[0.2em] text-lime">Escaneando estrategia…</span>
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}
