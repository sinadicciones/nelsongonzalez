"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { track } from "@/lib/track";

/**
 * «Entra a la cabeza de Nelson»: invitación discreta (una vez) y recorrido guiado
 * de cuatro pasos la primera vez que se activa el Marketing X-Ray.
 * Se comunica con las fichas (XRay.tsx) y el panel (XRayHUD.tsx) con eventos del navegador.
 */
export const XRAY_CARD_EVENT = "ne:xray-card";
export const XRAY_HUD_EVENT = "ne:xray-hud";
const INVITE_KEY = "ne:xray-invite";
export const TOUR_KEY = "ne:xray-tour";

const hidden = (p: string | null) => !p || p.startsWith("/admin") || p.startsWith("/baja") || p.startsWith("/confirmar");
const firstNode = () => document.querySelector<HTMLElement>("main [data-xray-id]");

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
          initial={reduce ? false : { opacity: 0, y: -12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-3 top-[112px] z-[95] sm:inset-x-auto sm:right-5 sm:w-[340px]"
        >
          <span aria-hidden className="absolute -top-1.5 right-16 hidden size-3 rotate-45 bg-lime sm:block" />
          <div className="relative overflow-hidden bg-lime p-5 text-ink shadow-[0_20px_60px_-10px_rgba(0,0,0,.8),0_0_0_1px_rgba(0,0,0,.4)]">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/70">Marketing X-Ray</p>
            <p className="mt-3 font-display text-2xl leading-tight">¿Quieres entrar a mi cabeza?</p>
            <p className="mt-2 text-sm leading-relaxed text-ink/80">Activa el X-Ray y mira lo que pensé al diseñar esta página: el objetivo de cada bloque, la hipótesis y lo que se mide.</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => close(true)} className="inline-flex items-center gap-2 bg-ink px-4 py-2.5 text-sm font-medium text-lime transition-colors hover:bg-ink/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">Hacer el recorrido · 30 s</button>
              <button type="button" onClick={() => close(false)} className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/65 hover:text-ink">Ahora no</button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

/* ───────── Recorrido ───────── */

type Step = { kicker: string; title: string; body: (name: string) => string; run?: (el: HTMLElement | null) => void };

const focus = (el: HTMLElement | null, reduce: boolean) => {
  document.querySelectorAll(".xray-tour-focus").forEach((x) => x.classList.remove("xray-tour-focus"));
  if (!el) return;
  el.classList.add("xray-tour-focus");
  // Deja visible el borde superior del bloque, donde se abre su ficha (bajo el menú fijo).
  const y = el.getBoundingClientRect().top + scrollY - 150;
  scrollTo({ top: Math.max(0, y), behavior: reduce ? "auto" : "smooth" });
};
const card = (id: string | undefined, open: boolean) => id && dispatchEvent(new CustomEvent(XRAY_CARD_EVENT, { detail: { id, open } }));
// En móvil el panel es una hoja inferior que taparía la ficha: solo se abre en el paso que lo explica.
const hud = (tab: string, show = matchMedia("(min-width: 768px)").matches) => dispatchEvent(new CustomEvent(XRAY_HUD_EVENT, { detail: { tab, open: show } }));

const STEPS: Step[] = [
  {
    kicker: "01 · Esto ve un visitante",
    title: "Cada marco verde es una decisión.",
    body: (n) => `Nada en esta página está por casualidad. Este bloque es «${n}»: tiene un objetivo, una hipótesis y una forma de medirse.`,
  },
  {
    kicker: "02 · Esto pensé yo",
    title: "La ficha de cada pieza.",
    body: () => "Al abrirla ves el objetivo, la estrategia, el KPI y los eventos que se miden. En el panel está la estrategia de toda la página: audiencia, mensaje y funnel.",
  },
  {
    kicker: "03 · Esto leen Google y la IA",
    title: "La misma página, vista por una máquina.",
    body: () => "Encabezados, datos estructurados, la versión en Markdown para agentes y si los rastreadores de IA pueden leerla. Lo que hace que te encuentren y te citen.",
  },
  {
    kicker: "04 · Ahora, tu sitio",
    title: "Esto mismo puedo hacerlo con tu empresa.",
    body: () => "Estrategia, medición y visibilidad pensadas pieza por pieza. Conversemos 30 minutos sobre lo que necesitas.",
  },
];

export function XRayTour({ active, onClose }: { active: boolean; onClose: () => void }) {
  const reduce = useReducedMotion() ?? false;
  const [i, setI] = useState(0);
  const [name, setName] = useState("");
  const node = useRef<HTMLElement | null>(null);
  const box = useRef<HTMLDivElement>(null);

  // Al empezar: localiza la primera pieza de la página.
  useEffect(() => {
    if (!active) return;
    setI(0);
    node.current = firstNode();
    setName(node.current?.dataset.xrayName ?? "");
    track("xray_tour_step", { step: 1 });
  }, [active]);

  // Cada paso mueve la página, la ficha y el panel.
  useEffect(() => {
    if (!active) return;
    const el = node.current;
    const id = el?.dataset.xrayId;
    if (i === 0) { focus(el, reduce); card(id, false); hud("brief"); }
    if (i === 1) { focus(el, reduce); card(id, true); hud("brief"); }
    if (i === 2) { card(id, false); focus(null, reduce); hud("ia", true); }
    if (i === 3) { focus(null, reduce); hud("brief"); }
    box.current?.focus({ preventScroll: true });
  }, [i, active, reduce]);

  const end = useCallback((how: "done" | "skip") => {
    localStorage.setItem(TOUR_KEY, how);
    card(node.current?.dataset.xrayId, false);
    focus(null, reduce);
    track(how === "done" ? "xray_tour_done" : "xray_tour_skip", { step: i + 1 });
    onClose();
  }, [i, onClose, reduce]);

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

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          ref={box}
          tabIndex={-1}
          role="dialog"
          aria-modal="false"
          aria-labelledby="xray-tour-title"
          aria-describedby="xray-tour-body"
          initial={reduce ? false : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className={`fixed inset-x-3 z-[96] outline-none md:inset-x-auto md:bottom-6 md:left-[max(24px,calc(50vw-420px))] md:top-auto md:w-[400px] ${i === 2 ? "top-[112px]" : "bottom-3"}`}
        >
          <div className="bg-lime p-5 text-ink shadow-[0_24px_70px_-10px_rgba(0,0,0,.85),0_0_0_1px_rgba(0,0,0,.4)]">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/70">En la cabeza de Nelson</p>
              <button type="button" onClick={() => end("skip")} className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/65 hover:text-ink" aria-label="Saltar el recorrido">Saltar ✕</button>
            </div>
            <div className="mt-3 flex gap-1" aria-hidden>
              {STEPS.map((_, n) => <span key={n} className={`h-0.5 flex-1 transition-colors duration-500 ${n <= i ? "bg-ink" : "bg-ink/20"}`} />)}
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={i} initial={reduce ? false : { opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={reduce ? undefined : { opacity: 0, x: -10 }} transition={{ duration: 0.25 }} aria-live="polite">
                <p className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/60">{s.kicker}</p>
                <p id="xray-tour-title" className="mt-2 font-display text-2xl leading-tight">{s.title}</p>
                <p id="xray-tour-body" className="mt-2 text-sm leading-relaxed text-ink/80">{s.body(name || "esta sección")}</p>
              </motion.div>
            </AnimatePresence>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {i === STEPS.length - 1 ? (
                <>
                  <Link href="/agendar-reunion" onClick={() => end("done")} className="inline-flex items-center gap-2 bg-ink px-4 py-2.5 text-sm font-medium text-lime transition-colors hover:bg-ink/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink" data-event="meeting_started" data-event-id="xray-tour">Agendar una reunión →</Link>
                  <button type="button" onClick={() => end("done")} className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/65 hover:text-ink">Seguir explorando</button>
                </>
              ) : (
                <>
                  <button type="button" onClick={next} className="inline-flex items-center gap-2 bg-ink px-4 py-2.5 text-sm font-medium text-lime transition-colors hover:bg-ink/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">Siguiente →</button>
                  {i > 0 && <button type="button" onClick={() => setI(i - 1)} className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/65 hover:text-ink">← Atrás</button>}
                  <span className="ml-auto font-mono text-[10px] text-ink/60">{i + 1} / {STEPS.length}</span>
                </>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
