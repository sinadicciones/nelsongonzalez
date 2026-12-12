"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { nav, site } from "@/content/site";
import { Monogram } from "./Monogram";
import { useXRay } from "./XRayProvider";

export function Header() {
  const path = usePathname();
  const { on, toggle } = useXRay();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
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
              <span className="sm:hidden">Disponible · nuevos desafíos</span>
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
          <ul className="flex items-center gap-8">
            {nav.map((n) => {
              const active = path === n.href || path.startsWith(n.href + "/");
              return (
                <li key={n.href}>
                  <Link href={n.href} className={`link-u text-sm transition-colors ${active ? "text-lime" : "text-paper/80 hover:text-paper"}`} aria-current={active ? "page" : undefined}>
                    {n.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            role="switch"
            aria-checked={on}
            onClick={toggle}
            className={`group flex items-center gap-2.5 border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${on ? "border-lime text-lime" : "hairline text-paper/80 hover:border-paper/40"}`}
          >
            <span className={`relative h-3.5 w-6 rounded-full transition-colors ${on ? "bg-lime" : "bg-paper/20"}`}>
              <span className={`absolute top-0.5 h-2.5 w-2.5 rounded-full bg-ink transition-transform ${on ? "translate-x-3" : "translate-x-0.5"}`} />
            </span>
            <span className="hidden sm:inline">Marketing X-Ray</span>
            <span className="sm:hidden">X-Ray</span>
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
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
