"use client";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { useXRay } from "@/components/XRayProvider";

const KEY = "ne:wsp-intro";

/** Logo oficial de WhatsApp (glifo), en blanco sobre el verde de la marca. */
export function WaIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.79-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.4 9.4 0 0 1-1.44-5.01c0-5.2 4.24-9.43 9.45-9.43a9.4 9.4 0 0 1 9.43 9.44c0 5.2-4.24 9.43-9.44 9.43m8.03-17.47A11.3 11.3 0 0 0 12.05.7C5.79.7.7 5.8.7 12.04c0 2 .52 3.95 1.52 5.66L.6 23.3l5.73-1.5a11.3 11.3 0 0 0 5.42 1.38h.01c6.25 0 11.34-5.09 11.35-11.34a11.3 11.3 0 0 0-3.03-7.81" />
    </svg>
  );
}

/**
 * Botón flotante de WhatsApp con la foto de Nelson.
 * Una sola vez por visita (la primera página que se abra) cae desde arriba rebotando hasta su lugar y luego muestra un globo de mensaje.
 * Sin animación si la persona prefiere movimiento reducido. Funciona sin JavaScript (es un enlace).
 */
export function WhatsAppFloat() {
  const path = usePathname();
  const { on: xray } = useXRay();
  const [bubble, setBubble] = useState(false);

  // El script de abajo marca <html data-wsp="drop"> antes de pintar (sin parpadeo). Aquí solo se
  // muestra el globo cuando el botón ya aterrizó y se limpia la marca al terminar.
  useEffect(() => {
    if (document.documentElement.dataset.wsp !== "drop") return;
    const show = setTimeout(() => setBubble(true), 2400);
    const hide = setTimeout(() => setBubble(false), 9000);
    const done = setTimeout(() => delete document.documentElement.dataset.wsp, 5600);
    return () => { clearTimeout(show); clearTimeout(hide); clearTimeout(done); };
  }, []);

  const w = site.whatsapp;
  // Fuera del panel privado y oculto mientras el panel X-Ray ocupa ese rincón.
  if (!w || xray || path?.startsWith("/admin")) return null;
  const href = `https://wa.me/${w.number}?text=${encodeURIComponent(w.message)}`;

  return (
    <>
    {/* Una sola vez por visita: la primera página que se abre. Corre antes de pintar el botón. */}
    <script dangerouslySetInnerHTML={{ __html: `try{if(!sessionStorage.getItem("${KEY}")){sessionStorage.setItem("${KEY}","1");if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.wsp="drop"}}catch(e){}` }} />
    <div className="wsp-float pointer-events-none fixed bottom-4 right-3 z-[90] sm:bottom-5 sm:right-5 flex items-end gap-3" style={{ marginBottom: "env(safe-area-inset-bottom)" }}>
      <div
        aria-hidden
        className={`wsp-bubble mb-3 hidden max-w-[220px] origin-bottom-right border border-paper/15 bg-coal/95 px-4 py-3 text-sm leading-snug text-paper shadow-2xl backdrop-blur sm:block ${bubble ? "wsp-bubble-on" : ""}`}
      >
        <span className="block text-xs text-lime">Nelson González</span>
        ¿Tienes un proyecto en mente? Escríbeme por WhatsApp.
      </div>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Escribir a Nelson por WhatsApp (${w.display})`}
        title={`WhatsApp ${w.display}`}
        data-event="whatsapp_click"
        data-event-id="flotante"
        onMouseEnter={() => setBubble(true)}
        onMouseLeave={() => setBubble(false)}
        onFocus={() => setBubble(true)}
        onBlur={() => setBubble(false)}
        className="wsp-btn pointer-events-auto relative block h-14 w-14 rounded-full sm:h-16 sm:w-16 shadow-[0_10px_30px_rgba(0,0,0,.55)] md:h-[72px] md:w-[72px]"
      >
        <span aria-hidden className="wsp-ring absolute inset-0 rounded-full" />
        <span className="absolute inset-0 overflow-hidden rounded-full border-2 border-[#25D366] bg-coal">
          <Image src="/nelson/avatar-wsp.webp" alt="" width={72} height={72} className="h-full w-full object-cover" />
        </span>
        <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366] text-white ring-2 ring-ink">
          <WaIcon className="h-4 w-4" />
        </span>
        <span className="absolute right-0 top-0 h-3.5 w-3.5 rounded-full bg-lime ring-2 ring-ink" aria-hidden />
      </a>
    </div>
    </>
  );
}
