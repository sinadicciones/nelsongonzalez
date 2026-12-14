"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { nav, primaryCta, site, type NavItem } from "@/content/site";
import { Monogram } from "./Monogram";
import { useXRay } from "./XRayProvider";
import { WaIcon } from "./WhatsAppFloat";

export function Header() {
  const path = usePathname();
  const { on, toggle } = useXRay();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [deep, setDeep] = useState(false);
  // Cuántos botones de «agendar» de la página están a la vista: si hay alguno, la barra fija sobra.
  const [ctaInView, setCtaInView] = useState(0);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const f = () => {
      setScrolled(window.scrollY > 24);
      setDeep(window.scrollY > window.innerHeight * 0.8);
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => {
    setCtaInView(0);
    if (typeof IntersectionObserver === "undefined") return;
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target));
      setCtaInView(seen.size);
    });
    // Espera a que la página pinte sus bloques antes de buscar los botones.
    const t = setTimeout(() => document.querySelectorAll('main [data-event="meeting_started"]').forEach((el) => io.observe(el)), 300);
    return () => { clearTimeout(t); io.disconnect(); };
  }, [path]);
  const sticky = deep && !open && !on && ctaInView === 0 && path !== primaryCta.href && !path?.startsWith("/admin");
  // El botón flotante de WhatsApp se esconde en móvil mientras la barra está a la vista (la barra lo incluye).
  useEffect(() => {
    if (sticky) document.documentElement.dataset.sticky = "on";
    else delete document.documentElement.dataset.sticky;
  }, [sticky]);
  const wa = site.whatsapp;

  return (
    <>
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${scrolled || open ? "bg-ink/85 backdrop-blur-md" : "bg-transparent"}`}>
      {site.availability.open && (
        <div className="border-b hairline">
          <div className="container-x flex h-8 items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
            <span className="flex items-center gap-2">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-75 motion-reduce:hidden" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-lime" />
              </span>
              <span className="hidden sm:inline">{site.availability.label}</span>
              <span className="sm:hidden">{site.availability.short}</span>
            </span>
            <span className="hidden sm:inline">Santiago · Chile</span>
          </div>
        </div>
      )}
      <div className="container-x flex h-16 items-center justify-between gap-6">
        <Link href="/" className="text-paper transition-colors hover:text-lime" aria-label="Inicio — Nelson González Rodríguez">
          <Monogram className="h-6 w-auto" />
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-5 xl:gap-8">
            {nav.map((n) => {
              if (n.items) return <li key={n.label}><ToolsMenu label={n.label} items={n.items} path={path} /></li>;
              const active = path === n.href || path.startsWith(n.href + "/");
              return (
                <li key={n.href}>
                  <Link href={n.href} className={`link-u whitespace-nowrap text-sm transition-colors ${active ? "text-lime" : "text-paper/80 hover:text-paper"}`} aria-current={active ? "page" : undefined}>
                    {n.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          {path !== primaryCta.href && (
            <Link href={primaryCta.href} className="inline-flex items-center gap-2 whitespace-nowrap bg-lime px-3 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-ink transition-opacity hover:opacity-85 sm:px-3.5 sm:py-1.5 sm:tracking-[0.18em]" data-event="meeting_started" data-event-id="nav">
              <span className="sm:hidden">Agendar</span><span className="hidden sm:inline">{primaryCta.label}</span> <span aria-hidden>→</span>
            </Link>
          )}
          <button
            type="button"
            role="switch"
            data-xray-switch
            aria-checked={on}
            aria-label="Marketing X-Ray"
            onClick={toggle}
            className={`group flex items-center gap-2.5 border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${on ? "border-lime text-lime" : "hairline text-paper/80 hover:border-paper/40"}`}
          >
            <span className={`relative h-3.5 w-6 rounded-full transition-colors ${on ? "bg-lime" : "bg-paper/20"}`}>
              <span className={`absolute top-0.5 h-2.5 w-2.5 rounded-full bg-ink transition-transform ${on ? "translate-x-3" : "translate-x-0.5"}`} />
            </span>
            <span className="hidden xl:inline">Marketing X-Ray</span>
            <span className="hidden whitespace-nowrap sm:inline xl:hidden">X-Ray</span>
          </button>
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center border hairline lg:hidden"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 h-px w-4 bg-paper transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-1.5 h-px w-4 bg-paper transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-px w-4 bg-paper transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Móvil"
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            className="overflow-hidden border-t hairline lg:hidden"
          >
            <ul className="container-x py-6">
              {nav.map((n, i) => (
                <li key={n.label} className="border-b hairline">
                  {n.items ? (
                    <div className="py-4">
                      <p className="flex items-baseline justify-between font-display text-3xl">{n.label}<span className="font-mono text-xs text-mute">0{i + 1}</span></p>
                      <ul className="mt-3 space-y-1">
                        {n.items.map((t) => <li key={t.href}><Link href={t.href} className="flex items-center gap-2 py-2 text-lg text-paper/85 hover:text-lime"><span className="text-lime" aria-hidden>→</span>{t.label}</Link></li>)}
                      </ul>
                    </div>
                  ) : (
                    <Link href={n.href} className="flex items-baseline justify-between py-4 font-display text-3xl">
                      {n.label}
                      <span className="font-mono text-xs text-mute">0{i + 1}</span>
                    </Link>
                  )}
                </li>
              ))}
              <li className="pt-6">
                <Link href={primaryCta.href} className="btn-primary w-full justify-center" data-event="meeting_started" data-event-id="menu">{primaryCta.long} →</Link>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>

    </header>
    {/* CTA permanente en móvil: aparece tras el hero y solo cuando no hay otro botón de agendar a la vista. */}
    <AnimatePresence>
      {sticky && (
        <motion.div
          initial={{ y: "120%" }}
          animate={{ y: 0 }}
          exit={{ y: "120%" }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-3 bottom-3 z-40 flex gap-2 sm:hidden"
          style={{ marginBottom: "env(safe-area-inset-bottom)" }}
        >
          <Link href={primaryCta.href} className="flex flex-1 items-center justify-between bg-lime px-5 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink shadow-2xl" data-event="meeting_started" data-event-id="sticky">
            {primaryCta.long} <span aria-hidden>→</span>
          </Link>
          {wa && (
            <a
              href={`https://wa.me/${wa.number}?text=${encodeURIComponent(wa.message)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Escribir a Nelson por WhatsApp (${wa.display})`}
              data-event="whatsapp_click"
              data-event-id="sticky"
              className="flex w-12 shrink-0 items-center justify-center bg-[#25D366] text-white shadow-2xl"
            >
              <WaIcon className="h-5 w-5" />
            </a>
          )}
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}

/** Desplegable «Herramientas»: abre con clic, teclado o al pasar el cursor; cierra con Escape, al salir o al navegar. */
function ToolsMenu({ label, items, path }: { label: string; items: NonNullable<NavItem["items"]>; path: string }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const hoveredAt = useRef(0);
  const active = items.some((t) => path === t.href);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", esc); };
  }, [open]);
  return (
    <div ref={box} className="relative" onMouseEnter={() => { hoveredAt.current = Date.now(); setOpen(true); }} onMouseLeave={() => setOpen(false)} onBlur={(e) => { if (!box.current?.contains(e.relatedTarget as Node)) setOpen(false); }}>
      <button ref={btn} type="button" aria-expanded={open} aria-controls="menu-herramientas" onClick={() => { if (Date.now() - hoveredAt.current > 500) setOpen((v) => !v); }}
        className={`link-u flex items-center gap-1.5 whitespace-nowrap text-sm transition-colors ${active || open ? "text-lime" : "text-paper/80 hover:text-paper"}`}>
        {label}<span aria-hidden className={`text-[10px] transition-transform ${open ? "rotate-180" : ""}`}>▾</span>
      </button>
      {open && (
        <div id="menu-herramientas" className="absolute left-1/2 top-full w-[22rem] -translate-x-1/2 pt-4">
          <ul className="border hairline bg-ink/95 p-2 shadow-2xl backdrop-blur-md">
            {items.map((t) => (
              <li key={t.href}>
                <Link href={t.href} aria-current={path === t.href ? "page" : undefined} className="block p-4 transition-colors hover:bg-coal focus-visible:bg-coal">
                  <span className={`block font-display text-base ${path === t.href ? "text-lime" : "text-paper"}`}>{t.label} <span className="text-lime" aria-hidden>→</span></span>
                  <span className="mt-1 block text-xs leading-relaxed text-mute">{t.hint}</span>
                </Link>
              </li>
            ))}
            <li className="border-t hairline px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-mute">Gratis · sin registro</li>
          </ul>
        </div>
      )}
    </div>
  );
}
