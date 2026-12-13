"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { nav, primaryCta, site } from "@/content/site";
import { Monogram } from "./Monogram";
import { useXRay } from "./XRayProvider";

export function Header() {
  const path = usePathname();
  const { on, toggle } = useXRay();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [deep, setDeep] = useState(false);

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
              const active = path === n.href || path.startsWith(n.href + "/");
              return (
                <li key={n.href} className={"soon" in n && n.soon ? "hidden xl:block" : undefined}>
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
                <li key={n.href} className="border-b hairline">
                  <Link href={n.href} className="flex items-baseline justify-between py-4 font-display text-3xl">
                    {n.label}
                    <span className="font-mono text-xs text-mute">0{i + 1}</span>
                  </Link>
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
    {/* CTA permanente en móvil: aparece tras el hero, sin tapar el menú ni el panel X-Ray. */}
    <AnimatePresence>
      {deep && !open && !on && path !== primaryCta.href && (
        <motion.div
          initial={{ y: "120%" }}
          animate={{ y: 0 }}
          exit={{ y: "120%" }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-3 bottom-3 z-40 sm:hidden"
          style={{ marginBottom: "env(safe-area-inset-bottom)" }}
        >
          <Link href={primaryCta.href} className="flex items-center justify-between bg-lime px-5 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink shadow-2xl" data-event="meeting_started" data-event-id="sticky">
            {primaryCta.long} <span aria-hidden>→</span>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}
