"use client";
/**
 * Capa de eventos. Fase 1: los eventos se encolan en window.dataLayer (listo para GA4/GTM)
 * y nunca incluyen datos personales. El envío real se activa en la Fase 3 con consentimiento.
 */
type Props = Record<string, string | number | boolean | undefined>;
declare global {
  interface Window { dataLayer?: Record<string, unknown>[] }
}
export function track(event: string, props: Props = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...props });
  window.dispatchEvent(new CustomEvent("ne:track", { detail: { event, ...props } }));
}
