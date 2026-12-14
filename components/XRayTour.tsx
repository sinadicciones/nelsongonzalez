"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { track } from "@/lib/track";

/**
 * «Entra a la cabeza de Nelson»: invitación discreta (una vez) y recorrido guiado
 * de cuatro pasos la primera vez que se activa el Marketing X-Ray.
 *
 * Patrón de spotlight: se oscurece la página y queda iluminado solo lo que se explica;
 * la tarjeta se ancla junto a ese elemento (en móvil, abajo). Se comunica con las
 * fichas (XRay.tsx) y el panel (XRayHUD.tsx) con eventos del navegador.
 */
export const XRAY_CARD_EVENT = "ne:xray-card";
export const XRAY_HUD_EVENT = "ne:xray-hud";
const INVITE_KEY = "ne:xray-invite";
export const TOUR_KEY = "ne:xray-tour";

const hidden = (p: string | null) => !p || p.startsWith("/admin") || p.startsWith("/baja") || p.startsWith("/confirmar");
const firstNode = () => document.querySelector<HTMLElement>("main [data-xray-id]");
const desktop = () => matchMedia("(min-width: 768px)").matches;

/* ───────── Invitación ───────── */

export function XRayInvite({ on, onAccept }: { on: boolean; onAccept: () => void }) {
  const path = usePathname();
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (on || hidden(path)) return setShow(false);
    if (localStorage.getItem(INVITE_KEY) || localStorage.getItem("ne:xray") !== null) return;
    let done = false;
    const open = () => {
      if (done || !firstNode()) return;
      done = true;
      setShow(true);
      track("xray_invite_shown", { path: location.pathname });
    };
    const onScroll = () => { if (scrollY > 700) open(); };
    const t = setTimeout(open, 15000);
    addEventListener("scroll", onScroll, { passive: true });
    return () => { clearTimeout(t); removeEventListener("scroll", onScroll); };
  }, [on, path]);

  // Un pulso suave en el interruptor muestra de dónde sale la invitación.
  useEffect(() => {
    document.documentElement.dataset.xrayInvite = show ? "on" : "off";
  }, [show]);

  const close = (accepted: boolean) => {
    localStorage.setItem(INVITE_KEY, accepted ? "accepted" : "dismissed");
    setShow(false);
    track(accepted ? "xray_invite_accept" : "xray_invite_dismiss");
    if (accepted) onAccept();
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.aside
          aria-label="Invitación al Marketing X-Ray"
          initial={reduce ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-3 top-[112px] z-[95] sm:inset-x-auto sm:right-5 sm:w-[320px]"
        >
          <span aria-hidden className="absolute -top-[7px] right-16 hidden size-3 rotate-45 border-l border-t border-paper/15 bg-coal sm:block" />
          <div className="relative border border-paper/15 bg-coal p-5 shadow-[0_24px_60px_-12px_rgba(0,0,0,.9)]">
            <button type="button" onClick={() => close(false)} aria-label="Cerrar invitación" className="absolute right-3 top-3 grid size-7 place-items-center text-mute hover:text-paper">✕</button>
            <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-mute"><span className="size-1.5 rounded-full bg-lime" aria-hidden />Marketing X-Ray</p>
            <p className="mt-3 pr-6 font-display text-xl leading-snug">¿Quieres entrar a mi cabeza?</p>
            <p className="mt-2 text-sm leading-relaxed text-paper/70">Mira lo que pensé al diseñar esta página: el objetivo de cada bloque y cómo se mide.</p>
            <div className="mt-5 flex items-center gap-4">
              <button type="button" onClick={() => close(true)} className="btn-primary !px-4 !py-2.5 text-sm">Ver recorrido · 30 s</button>
              <button type="button" onClick={() => close(false)} className="text-sm text-mute hover:text-paper">Ahora no</button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

/* ───────── Recorrido ───────── */

type Step = { kicker: string; title: string; body: (name: string) => string };

const STEPS: Step[] = [
  {
    kicker: "Esto ve un visitante",
    title: "Cada marco es una decisión.",
    body: (n) => `Nada en esta página está por casualidad. Este bloque es «${n}»: tiene un objetivo, una hipótesis y una forma de medirse.`,
  },
  {
    kicker: "Esto pensé yo",
    title: "La ficha de cada bloque.",
    body: () => "Objetivo, estrategia, hipótesis, KPI y los eventos que se miden. Cada bloque marcado tiene la suya.",
  },
  {
    kicker: "Esto leen Google y la IA",
    title: "La estrategia de toda la página.",
    body: () => "En este panel está la audiencia, el mensaje y el funnel. En «IA · GEO», lo que leen buscadores y asistentes: datos estructurados y la versión para agentes.",
  },
  {
    kicker: "Ahora, tu sitio",
    title: "Esto mismo puedo hacerlo con tu empresa.",
    body: () => "Estrategia, medición y visibilidad pensadas pieza por pieza. Conversemos 30 minutos sobre lo que necesitas.",
  },
];

const scrollToEl = (el: HTMLElement | null, reduce: boolean) => {
  if (!el) return;
  // Deja visible el borde superior del bloque, donde se abre su ficha (bajo el menú fijo).
  const y = el.getBoundingClientRect().top + scrollY - 150;
  scrollTo({ top: Math.max(0, y), behavior: reduce ? "auto" : "smooth" });
};
const card = (id: string | undefined, open: boolean) => id && dispatchEvent(new CustomEvent(XRAY_CARD_EVENT, { detail: { id, open } }));
const hud = (tab: string, open: boolean) => dispatchEvent(new CustomEvent(XRAY_HUD_EVENT, { detail: { tab, open } }));

type Box = { top: number; left: number; width: number; height: number };
const PAD = 8;
const CARD_W = 360;

/** Qué se ilumina en cada paso. */
function target(i: number, node: HTMLElement | null): HTMLElement | null {
  if (i === 0) return node;
  if (i === 1) return node?.querySelector<HTMLElement>("[data-xray-card]") ?? node;
  if (i === 2) return document.querySelector<HTMLElement>(".xray-hud");
  return null;
}

/** Posición de la tarjeta junto al elemento iluminado (escritorio). */
function place(b: Box | null, h: number): { top: number; left: number } {
  const vw = innerWidth, vh = innerHeight, g = 20, m = 16;
  const clampTop = (t: number) => Math.min(Math.max(t, 112), vh - h - m);
  if (!b) return { top: (vh - h) / 2, left: (vw - CARD_W) / 2 };
  if (b.left + b.width + g + CARD_W <= vw - m) return { top: clampTop(b.top), left: b.left + b.width + g };
  if (b.left - g - CARD_W >= m) return { top: clampTop(b.top), left: b.left - g - CARD_W };
  if (b.top + b.height + g + h <= vh - m) return { top: b.top + b.height + g, left: Math.min(Math.max(b.left, m), vw - CARD_W - m) };
  return { top: vh - h - 24, left: Math.min(Math.max(b.left, m), vw - CARD_W - m) };
}

const same = (a: Box | null, b: Box | null) =>
  !!a && !!b && Math.abs(a.top - b.top) < 0.5 && Math.abs(a.left - b.left) < 0.5 && Math.abs(a.width - b.width) < 0.5 && Math.abs(a.height - b.height) < 0.5;

export function XRayTour({ active, onClose }: { active: boolean; onClose: () => void }) {
  const reduce = useReducedMotion() ?? false;
  const [i, setI] = useState(0);
  const [name, setName] = useState("");
  const [rect, setRect] = useState<Box | null>(null);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const [wide, setWide] = useState(true);
  const node = useRef<HTMLElement | null>(null);
  const box = useRef<HTMLDivElement>(null);

  // Al empezar: localiza la primera pieza de la página.
  useEffect(() => {
    if (!active) return;
    setI(0);
    setWide(desktop());
    node.current = firstNode();
    setName(node.current?.dataset.xrayName ?? "");
    track("xray_tour_step", { step: 1 });
  }, [active]);

  // Cada paso mueve la página, la ficha y el panel.
  useEffect(() => {
    if (!active) return;
    const el = node.current;
    const id = el?.dataset.xrayId;
    if (i === 0) { scrollToEl(el, reduce); card(id, false); hud("brief", false); }
    if (i === 1) { scrollToEl(el, reduce); card(id, true); hud("brief", false); }
    if (i === 2) { card(id, false); hud("ia", true); }
    if (i === 3) { hud("brief", false); }
    box.current?.focus({ preventScroll: true });
  }, [i, active, reduce]);

  // Sigue al elemento iluminado mientras se desplaza la página o se anima la ficha.
  useLayoutEffect(() => {
    if (!active) return;
    let raf = 0;
    const tick = () => {
      const r = target(i, node.current)?.getBoundingClientRect();
      let b: Box | null = null;
      if (r) {
        const top = Math.max(r.top - PAD, 4);
        const bottom = Math.min(r.bottom + PAD, innerHeight - 4);
        b = { top, left: r.left - PAD, width: r.width + PAD * 2, height: Math.max(bottom - top, 0) };
      }
      setRect((p) => (same(p, b) ? p : b));
      if (desktop()) {
        const next = place(b, box.current?.offsetHeight ?? 240);
        setPos((p) => (p && Math.abs(p.top - next.top) < 0.5 && Math.abs(p.left - next.left) < 0.5 ? p : next));
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, [active, i]);

  const end = useCallback((how: "done" | "skip") => {
    localStorage.setItem(TOUR_KEY, how);
    card(node.current?.dataset.xrayId, false);
    hud("brief", desktop());
    track(how === "done" ? "xray_tour_done" : "xray_tour_skip", { step: i + 1 });
    onClose();
  }, [i, onClose]);

  useEffect(() => {
    if (!active) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") end("skip"); };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [active, end]);

  const next = () => {
    if (i === STEPS.length - 1) return end("done");
    setI(i + 1);
    track("xray_tour_step", { step: i + 2 });
  };
  const s = STEPS[i];
  const ease = "cubic-bezier(.16,1,.3,1)";
  const move = reduce ? "none" : `top .45s ${ease}, left .45s ${ease}, width .45s ${ease}, height .45s ${ease}`;

  return (
    <AnimatePresence>
      {active && (
        <motion.div key="tour" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.35 }}>
          {/* Spotlight: todo oscuro salvo lo que se explica. No bloquea el scroll ni los clics. */}
          <div aria-hidden className="pointer-events-none fixed inset-0 z-[94]">
            {rect ? (
              <div
                className="absolute rounded-[3px] ring-1 ring-lime/70"
                style={{ top: rect.top, left: rect.left, width: rect.width, height: rect.height, boxShadow: "0 0 0 200vmax rgba(5,5,5,.74)", transition: move }}
              />
            ) : (
              <div className="absolute inset-0 bg-[rgba(5,5,5,.74)]" />
            )}
          </div>

          <div
            ref={box}
            tabIndex={-1}
            role="dialog"
            aria-modal="false"
            aria-labelledby="xray-tour-title"
            aria-describedby="xray-tour-body"
            style={wide && pos ? { top: pos.top, left: pos.left, width: CARD_W, transition: move } : undefined}
            className={`fixed z-[96] outline-none ${wide ? "" : "inset-x-3 bottom-3"}`}
          >
            <div className="relative border border-paper/15 bg-coal p-5 shadow-[0_24px_70px_-12px_rgba(0,0,0,.95)]">
              <button type="button" onClick={() => end("skip")} aria-label="Cerrar el recorrido" className="absolute right-3 top-3 grid size-7 place-items-center text-mute hover:text-paper">✕</button>
              <div className="flex items-center gap-3 pr-8">
                <div className="flex gap-1" aria-hidden>
                  {STEPS.map((_, n) => <span key={n} className={`h-1 rounded-full transition-all duration-500 ${n === i ? "w-5 bg-lime" : n < i ? "w-1.5 bg-lime/60" : "w-1.5 bg-paper/20"}`} />)}
                </div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute">Paso {i + 1} de {STEPS.length} · {s.kicker}</p>
              </div>
              <AnimatePresence mode="wait">
                <motion.div key={i} initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reduce ? undefined : { opacity: 0 }} transition={{ duration: 0.2 }} aria-live="polite">
                  <p id="xray-tour-title" className="mt-4 font-display text-xl leading-snug">{s.title}</p>
                  <p id="xray-tour-body" className="mt-2 text-sm leading-relaxed text-paper/70">{s.body(name || "esta sección")}</p>
                </motion.div>
              </AnimatePresence>
              <div className="mt-5 flex items-center gap-4">
                {i === STEPS.length - 1 ? (
                  <>
                    <Link href="/agendar-reunion" onClick={() => end("done")} className="btn-primary !px-4 !py-2.5 text-sm" data-event="meeting_started" data-event-id="xray-tour">Agendar una reunión →</Link>
                    <button type="button" onClick={() => end("done")} className="text-sm text-mute hover:text-paper">Seguir explorando</button>
                  </>
                ) : (
                  <>
                    <button type="button" onClick={next} className="btn-primary !px-4 !py-2.5 text-sm">Siguiente</button>
                    {i > 0 && <button type="button" onClick={() => setI(i - 1)} className="text-sm text-mute hover:text-paper">Atrás</button>}
                  </>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
