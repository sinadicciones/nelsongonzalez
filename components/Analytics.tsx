"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CONSENT_EVENT, OPEN_PREFS_EVENT, getConsent, gpc, setConsent } from "@/lib/consent";
import { flush, track } from "@/lib/track";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

/** Carga GA4 solo después del consentimiento (Consent Mode v2: publicidad siempre denegada). */
function loadGA() {
  if (!GA_ID || window.gtag) return;
  window.dataLayer = window.dataLayer ?? [];
  // gtag necesita recibir el objeto «arguments», no un array.
  // eslint-disable-next-line prefer-rest-params
  window.gtag = function () { window.dataLayer!.push(arguments as unknown as Record<string, unknown>); };
  window.gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  window.gtag("js", new Date());
  window.gtag("config", GA_ID, { anonymize_ip: true, send_page_view: false });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
}

/** Banner de consentimiento + page_view por ruta. */
export function Analytics() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [granted, setGranted] = useState(false);

  useEffect(() => {
    // ?interno=1 excluye tus propias visitas de la medición (se recuerda en este navegador).
    const u = new URL(location.href);
    if (u.searchParams.get("interno") === "1") localStorage.setItem("ne:internal", "1");
    if (u.searchParams.get("interno") === "0") localStorage.removeItem("ne:internal");
    const c = getConsent();
    if (gpc()) return;
    if (!c) setOpen(true);
    else if (c.analytics) { setGranted(true); loadGA(); }
    const onPrefs = () => setOpen(true);
    const onConsent = (e: Event) => {
      const ok = (e as CustomEvent).detail?.analytics === true;
      setGranted(ok);
      if (ok) loadGA();
    };
    addEventListener(OPEN_PREFS_EVENT, onPrefs);
    addEventListener(CONSENT_EVENT, onConsent);
    return () => { removeEventListener(OPEN_PREFS_EVENT, onPrefs); removeEventListener(CONSENT_EVENT, onConsent); };
  }, []);

  useEffect(() => {
    if (granted) track("page_view", { title: document.title.slice(0, 80) });
  }, [path, granted]);

  if (!open) return null;
  const choose = (ok: boolean) => {
    setConsent(ok);
    setOpen(false);
    if (ok) setTimeout(flush, 50);
  };
  return (
    <div role="dialog" aria-labelledby="consent-t" aria-describedby="consent-d" className="fixed inset-x-3 bottom-3 z-[120] border border-paper/15 bg-coal/95 p-5 shadow-2xl backdrop-blur md:inset-x-auto md:left-6 md:bottom-6 md:max-w-md">
      <p id="consent-t" className="eyebrow text-lime">Este sitio es un experimento</p>
      <p id="consent-d" className="mt-3 text-sm leading-relaxed text-paper/80">
        ¿Me dejas medir tu visita? Uso eventos anónimos (páginas, clics y la variante del A/B) para publicar resultados agregados. Sin publicidad, sin vender datos y sin guardar tu IP. <Link href="/privacidad" className="underline underline-offset-4">Detalles</Link>.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={() => choose(true)} className="btn-primary !px-4 !py-2.5 text-sm">Sí, medir</button>
        <button type="button" onClick={() => choose(false)} className="btn-ghost !px-4 !py-2.5 text-sm">No, gracias</button>
      </div>
    </div>
  );
}

/** Enlace para reabrir las preferencias (pie de página y privacidad). */
export function ConsentLink({ className = "" }: { className?: string }) {
  return <button type="button" className={className} onClick={() => dispatchEvent(new CustomEvent(OPEN_PREFS_EVENT))}>Preferencias de medición</button>;
}
