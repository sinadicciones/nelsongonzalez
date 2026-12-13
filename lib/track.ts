"use client";
/**
 * Capa de eventos.
 * - Siempre: se encola en window.dataLayer (sin datos personales).
 * - Con consentimiento: se envía a la medición propia (/api/events) y, si está configurado, a GA4.
 */
import { analyticsAllowed } from "./consent";
import { site } from "@/content/site";
import { ACTIVE_EXPERIMENT, EXPERIMENTS } from "@/content/measurement";

const ACTIVE_KEY = EXPERIMENTS.find((e) => e.id === ACTIVE_EXPERIMENT)!.storageKey;

const GTM = !!site.gtmId;

type Props = Record<string, string | number | boolean | undefined>;
declare global {
  interface Window { dataLayer?: Record<string, unknown>[]; gtag?: (...args: unknown[]) => void }
}

type Queued = { name: string; path: string; variant: string | null; props: Props; ts: number };
let queue: Queued[] = [];
let timer: ReturnType<typeof setTimeout> | null = null;

/** Identificador de sesión aleatorio (dura lo que la pestaña). No identifica a la persona. */
function sid() {
  let s = sessionStorage.getItem("ne:sid");
  if (!s) {
    s = crypto.randomUUID();
    sessionStorage.setItem("ne:sid", s);
  }
  return s;
}

/** Variante del experimento activo, salvo en vistas forzadas (?variante=), que no se miden. */
function variant() {
  if (sessionStorage.getItem("ne:exp-preview") === "1") return null;
  const v = localStorage.getItem(ACTIVE_KEY);
  return v === "A" || v === "B" ? v : null;
}

export function flush() {
  if (!queue.length) return;
  const body = JSON.stringify({ sid: sid(), events: queue.splice(0, 30) });
  const blob = new Blob([body], { type: "application/json" });
  if (!navigator.sendBeacon?.("/api/events", blob)) {
    fetch("/api/events", { method: "POST", body, headers: { "Content-Type": "application/json" }, keepalive: true }).catch(() => {});
  }
  if (queue.length) flush();
}

export function track(event: string, props: Props = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...props });
  window.dispatchEvent(new CustomEvent("ne:track", { detail: { event, ...props } }));
  if (!analyticsAllowed() || location.pathname.startsWith("/admin")) return;
  // Con GTM, el contenedor lee el push al dataLayer de arriba; gtag directo solo sin GTM (evita duplicados).
  if (!GTM) window.gtag?.("event", event, props);
  queue.push({ name: event, path: location.pathname, variant: variant(), props, ts: Date.now() });
  if (timer) clearTimeout(timer);
  timer = setTimeout(flush, 1500);
}

if (typeof window !== "undefined") {
  addEventListener("visibilitychange", () => document.visibilityState === "hidden" && flush());
  addEventListener("pagehide", flush);
}
