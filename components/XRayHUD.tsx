"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { getBrief } from "@/content/briefs";
import { track } from "@/lib/track";
import { XRAY_HUD_EVENT } from "./XRayTour";

type Tab = "brief" | "esqueleto" | "seo" | "ia";
type Node = { id: string; name: string; status: string };
type Heading = { level: number; text: string; el: HTMLElement };
type Seo = {
  title: string;
  description: string;
  canonical: string;
  robots: string;
  h1: number;
  h2: number;
  words: number;
  images: number;
  imagesAlt: number;
  internal: number;
  external: number;
  schema: string[];
  og: boolean;
};

const TABS: { id: Tab; label: string }[] = [
  { id: "brief", label: "Estrategia" },
  { id: "esqueleto", label: "Esqueleto" },
  { id: "seo", label: "SEO" },
  { id: "ia", label: "IA · GEO" },
];

type Agent = {
  md: { ok: boolean; status: number; type: string; vary: boolean; words: number; title: string };
  llms: { ok: boolean; whenToUse: boolean };
  full: boolean;
  bots: { search: string[]; training: string[] };
  lang: string;
  canonicalHost: boolean;
  entity: { person: boolean; knowsAbout: number; sameAs: number; contact: boolean; faq: boolean; profile: boolean };
};

const SEARCH_BOTS = ["OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Claude-SearchBot", "Claude-User", "Googlebot", "Bingbot"];
const TRAINING_BOTS = ["GPTBot", "ClaudeBot", "Google-Extended", "CCBot"];

/** Lo que ve un agente de IA en esta URL: se consulta en vivo, igual que lo haría el agente. */
async function readAgent(path: string): Promise<Agent> {
  const get = (u: string, accept?: string) => fetch(u, { headers: accept ? { Accept: accept } : {}, cache: "no-store" }).catch(() => null);
  const [md, llms, full, robots] = await Promise.all([get(path, "text/markdown"), get("/llms.txt"), get("/llms-full.txt"), get("/robots.txt")]);
  const mdText = md ? await md.text() : "";
  const llmsText = llms?.ok ? await llms.text() : "";
  const robotsText = robots?.ok ? await robots.text() : "";
  // Agrupa robots.txt por bloques de user-agent y mira si el bloque permite "/".
  const allowed = (bot: string) => {
    const blocks = robotsText.split(/\n\s*\n/);
    const b = blocks.find((x) => new RegExp(`^user-agent:\\s*${bot}\\s*$`, "im").test(x)) ?? blocks.find((x) => /^user-agent:\s*\*\s*$/im.test(x)) ?? "";
    return !/^disallow:\s*\/\s*$/im.test(b);
  };
  const nodes: Record<string, unknown>[] = [];
  document.querySelectorAll('script[type="application/ld+json"]').forEach((s) => {
    const walk = (n: unknown): void => {
      if (Array.isArray(n)) return n.forEach(walk);
      if (n && typeof n === "object") { nodes.push(n as Record<string, unknown>); Object.values(n).forEach(walk); }
    };
    try { walk(JSON.parse(s.textContent || "{}")); } catch {}
  });
  const person = nodes.find((n) => n["@type"] === "Person" && n.knowsAbout);
  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href;
  return {
    md: {
      ok: !!md?.ok && (md.headers.get("content-type") ?? "").includes("text/markdown"),
      status: md?.status ?? 0,
      type: (md?.headers.get("content-type") ?? "—").split(";")[0],
      vary: /accept/i.test(md?.headers.get("vary") ?? ""),
      words: mdText.split(/\s+/).filter(Boolean).length,
      title: mdText.match(/^#\s+(.+)$/m)?.[1] ?? "—",
    },
    llms: { ok: !!llms?.ok, whenToUse: /when to use/i.test(llmsText) },
    full: !!full?.ok,
    bots: { search: SEARCH_BOTS.filter(allowed), training: TRAINING_BOTS.filter((b) => !allowed(b)) },
    lang: document.documentElement.lang || "—",
    canonicalHost: !!canonical && new URL(canonical).host === location.host,
    entity: {
      person: !!person,
      knowsAbout: Array.isArray(person?.knowsAbout) ? (person!.knowsAbout as unknown[]).length : 0,
      sameAs: Array.isArray(person?.sameAs) ? (person!.sameAs as unknown[]).length : 0,
      contact: !!person?.contactPoint,
      faq: nodes.some((n) => n["@type"] === "FAQPage"),
      profile: nodes.some((n) => n["@type"] === "ProfilePage"),
    },
  };
}

/** Lee la página real: nada de lo técnico está escrito a mano. */
function readSeo(): Seo {
  const main = document.querySelector("main");
  const q = <T extends Element>(s: string) => document.querySelector<T>(s);
  const schema = new Set<string>();
  document.querySelectorAll('script[type="application/ld+json"]').forEach((s) => {
    try {
      const walk = (n: unknown): void => {
        if (Array.isArray(n)) return n.forEach(walk);
        if (n && typeof n === "object") {
          const o = n as Record<string, unknown>;
          if (typeof o["@type"] === "string") schema.add(o["@type"]);
          Object.values(o).forEach(walk);
        }
      };
      walk(JSON.parse(s.textContent || "{}"));
    } catch {}
  });
  const links = Array.from(main?.querySelectorAll<HTMLAnchorElement>("a[href]") ?? []);
  const imgs = Array.from(main?.querySelectorAll("img") ?? []);
  return {
    title: document.title,
    description: q<HTMLMetaElement>('meta[name="description"]')?.content ?? "",
    canonical: q<HTMLLinkElement>('link[rel="canonical"]')?.href ?? "—",
    robots: q<HTMLMetaElement>('meta[name="robots"]')?.content ?? "index, follow",
    h1: main?.querySelectorAll("h1").length ?? 0,
    h2: main?.querySelectorAll("h2").length ?? 0,
    words: (main?.innerText ?? "").split(/\s+/).filter(Boolean).length,
    images: imgs.length,
    imagesAlt: imgs.filter((i) => i.hasAttribute("alt")).length,
    internal: links.filter((a) => a.host === location.host).length,
    external: links.filter((a) => a.host !== location.host).length,
    schema: Array.from(schema),
    og: !!q('meta[property="og:image"]'),
  };
}

export function XRayHUD({ on }: { on: boolean }) {
  const path = usePathname();
  const brief = useMemo(() => getBrief(path), [path]);
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(true);
  const [tab, setTab] = useState<Tab>("brief");
  const [nodes, setNodes] = useState<Node[]>([]);
  const [heads, setHeads] = useState<Heading[]>([]);
  const [active, setActive] = useState<string | null>(null);
  const [seo, setSeo] = useState<Seo | null>(null);
  const [agent, setAgent] = useState<Agent | null>(null);
  const [depth, setDepth] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(max-width: 767px)").matches) setOpen(false);
  }, []);

  // El recorrido guiado abre el panel en la pestaña que explica.
  useEffect(() => {
    const f = (ev: Event) => {
      const d = (ev as CustomEvent<{ tab: Tab; open: boolean }>).detail;
      if (!d?.tab) return;
      setTab(d.tab);
      setOpen(d.open);
    };
    addEventListener(XRAY_HUD_EVENT, f);
    return () => removeEventListener(XRAY_HUD_EVENT, f);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.hud = on && open && brief ? "open" : "closed";
  }, [on, open, brief]);

  // Escanea la página cada vez que cambia la ruta o se activa el modo.
  useEffect(() => {
    if (!on) return;
    const t = setTimeout(() => {
      const els = Array.from(document.querySelectorAll<HTMLElement>("main [data-xray-id]"));
      setNodes(els.map((el) => ({ id: el.dataset.xrayId!, name: el.dataset.xrayName ?? "", status: el.dataset.xrayStatus ?? "" })));
      setHeads(
        Array.from(document.querySelectorAll<HTMLElement>("main h1, main h2, main h3"))
          .filter((h) => h.innerText.trim())
          .map((h) => ({ level: Number(h.tagName[1]), text: h.innerText.trim().replace(/\s+/g, " "), el: h })),
      );
      setSeo(readSeo());
      setAgent(null);
      readAgent(path).then(setAgent).catch(() => {});
      const io = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.isIntersecting && setActive((e.target as HTMLElement).dataset.xrayId ?? null)),
        { rootMargin: "-45% 0px -45% 0px" },
      );
      els.forEach((el) => io.observe(el));
      cleanup = () => io.disconnect();
    }, 400);
    let cleanup = () => {};
    return () => {
      clearTimeout(t);
      cleanup();
    };
  }, [on, path]);

  useEffect(() => {
    if (!on) return;
    const f = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      setDepth(h > 0 ? Math.round((scrollY / h) * 100) : 100);
    };
    f();
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, [on, path]);

  const go = useCallback((id: string) => {
    document.querySelector(`[data-xray-id="${id}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    track("xray_skeleton_jump", { component: id });
  }, []);

  if (!brief) return null;

  const stagger = (i: number) => (reduce ? {} : { initial: { opacity: 0, x: 12 }, animate: { opacity: 1, x: 0 }, transition: { delay: 0.05 * i, duration: 0.35 } });

  return (
    <AnimatePresence>
      {on && (
        <motion.aside
          key="hud"
          aria-label={`Marketing X-Ray · brief de la página ${brief.page}`}
          initial={reduce ? false : { x: 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={reduce ? undefined : { x: 40, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="xray-hud fixed inset-x-3 bottom-3 z-[60] font-mono text-[11px] text-paper md:inset-x-auto md:bottom-4 md:right-4 md:top-[116px] md:w-[380px]"
        >
          <div className={`flex flex-col overflow-hidden border border-lime/50 bg-ink/92 shadow-[0_0_60px_-20px_rgba(193,255,56,.45)] backdrop-blur-md ${open ? "max-h-[70vh] md:h-full md:max-h-none" : ""}`}>
            {/* Cabecera */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              className="relative flex items-center justify-between gap-3 overflow-hidden border-b border-lime/30 bg-lime/10 px-3 py-2.5 text-left"
            >
              <span className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-70 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
                </span>
                <span className="font-semibold uppercase tracking-[0.16em] text-lime">{brief.code}</span>
                <span className="text-paper/50">·</span>
                <span className="text-paper/80">{brief.page}</span>
              </span>
              <span className="text-lime" aria-hidden>{open ? "▾" : "▴"}</span>
              {!reduce && <span className="xray-sweep pointer-events-none absolute inset-y-0 w-16" aria-hidden />}
            </button>

            {open && (
              <>
                <div role="tablist" aria-label="Capas del X-Ray" className="grid grid-cols-4 border-b border-lime/20">
                  {TABS.map((t) => (
                    <button
                      key={t.id}
                      role="tab"
                      aria-selected={tab === t.id}
                      onClick={() => {
                        setTab(t.id);
                        track("xray_tab", { tab: t.id });
                      }}
                      className={`relative py-2 uppercase tracking-[0.14em] transition-colors ${tab === t.id ? "text-lime" : "text-mute hover:text-paper"}`}
                    >
                      {t.label}
                      {tab === t.id && <motion.span layoutId="hud-tab" className="absolute inset-x-2 -bottom-px h-px bg-lime" />}
                    </button>
                  ))}
                </div>

                <div className="xray-scroll min-h-0 flex-1 overflow-y-auto p-4">
                  <AnimatePresence mode="wait">
                    <motion.div key={tab + path} initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                      {tab === "brief" && (
                        <div className="space-y-5">
                          <Block i={0} k="Objetivo" s={stagger}><p className="font-sans text-[13px] leading-snug text-paper">{brief.objective}</p></Block>
                          <Block i={1} k="Audiencia" s={stagger}><Chips items={brief.audience} /></Block>
                          <Block i={2} k="Insight" s={stagger}><p className="leading-relaxed text-paper/80">{brief.insight}</p></Block>
                          <Block i={3} k="Mensaje" s={stagger}><p className="border-l-2 border-lime pl-3 font-sans text-[13px] italic leading-snug text-paper">«{brief.message}»</p></Block>

                          <Block i={4} k="Esqueleto de la estrategia" s={stagger}>
                            <ol className="relative mt-1 space-y-3 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-lime/30">
                              {brief.layers.map((l, n) => (
                                <motion.li key={l.layer} {...stagger(5 + n)} className="relative grid grid-cols-[16px_1fr] gap-3">
                                  <span className="relative z-10 mt-0.5 grid h-[15px] w-[15px] place-items-center border border-lime bg-ink text-[8px] text-lime">{n + 1}</span>
                                  <span>
                                    <span className="uppercase tracking-[0.12em] text-lime">{l.layer}</span>
                                    <span className="text-mute"> · {l.question}</span>
                                    <span className="mt-0.5 block leading-relaxed text-paper/80">{l.answer}</span>
                                  </span>
                                </motion.li>
                              ))}
                            </ol>
                          </Block>

                          <div className="grid grid-cols-2 gap-px bg-lime/15">
                            {[
                              ["CTA", brief.cta],
                              ["KPI", brief.kpi],
                              ["Funnel", brief.funnel],
                              ["Estado", brief.status],
                            ].map(([k, v]) => (
                              <div key={k} className="bg-ink p-2.5">
                                <p className="uppercase tracking-[0.12em] text-lime/70">{k}</p>
                                <p className="mt-1 leading-snug text-paper/90">{v}</p>
                              </div>
                            ))}
                          </div>

                          <Block i={10} k="Búsqueda que responde" s={stagger}>
                            <p className="leading-relaxed text-paper/80">{brief.searchIntent}</p>
                            <div className="mt-2"><Chips items={brief.entities} dim /></div>
                          </Block>
                          <Block i={11} k="Herramientas y tecnología" s={stagger}><Chips items={brief.tools} dim /></Block>
                          <Block i={12} k="Skills" s={stagger}><Chips items={brief.skills} /></Block>
                        </div>
                      )}

                      {tab === "esqueleto" && (
                        <div className="space-y-6">
                          <div>
                            <p className="mb-2 flex justify-between uppercase tracking-[0.14em] text-lime/70">
                              <span>Componentes · {nodes.length}</span>
                              <span>scroll {depth}%</span>
                            </p>
                            <div className="mb-3 h-px bg-paper/10"><div className="h-px bg-lime transition-[width] duration-200" style={{ width: `${depth}%` }} /></div>
                            {nodes.length === 0 && <p className="text-mute">Esta página no tiene componentes instrumentados.</p>}
                            <ol className="space-y-1">
                              {nodes.map((n, i) => (
                                <motion.li key={n.id + i} {...stagger(i)}>
                                  <button
                                    type="button"
                                    onClick={() => go(n.id)}
                                    className={`grid w-full grid-cols-[18px_1fr_auto] items-center gap-2 border px-2 py-1.5 text-left transition-colors ${active === n.id ? "border-lime bg-lime/10 text-lime" : "border-transparent text-paper/80 hover:border-lime/30"}`}
                                  >
                                    <span className="text-mute">{String(i + 1).padStart(2, "0")}</span>
                                    <span className="truncate">
                                      <span className="font-semibold">{n.id}</span>
                                      <span className="text-mute"> {n.name}</span>
                                    </span>
                                    <StatusDot s={n.status} />
                                  </button>
                                </motion.li>
                              ))}
                            </ol>
                          </div>
                          <div>
                            <p className="mb-2 uppercase tracking-[0.14em] text-lime/70">Estructura de encabezados</p>
                            <ol className="space-y-1">
                              {heads.slice(0, 30).map((h, i) => (
                                <li key={i} style={{ paddingLeft: (h.level - 1) * 14 }}>
                                  <button type="button" onClick={() => h.el.scrollIntoView({ behavior: "smooth", block: "center" })} className="flex w-full gap-2 text-left text-paper/75 hover:text-lime">
                                    <span className="shrink-0 text-lime">H{h.level}</span>
                                    <span className="truncate">{h.text}</span>
                                  </button>
                                </li>
                              ))}
                            </ol>
                          </div>
                        </div>
                      )}

                      {tab === "seo" && seo && (
                        <div className="space-y-4">
                          <p className="leading-relaxed text-mute">Leído en este momento desde el HTML que reciben Google y los buscadores con IA.</p>
                          <Check ok={seo.title.length > 0 && seo.title.length <= 65} k="Title" v={`${seo.title} (${seo.title.length})`} />
                          <Check ok={seo.description.length >= 70 && seo.description.length <= 165} k="Meta description" v={`${seo.description.length} caracteres`} />
                          <Check ok={seo.canonical !== "—"} k="Canonical" v={seo.canonical.replace(/^https?:\/\//, "")} />
                          <Check ok k="Robots" v={seo.robots} />
                          <Check ok={seo.h1 === 1} k="H1" v={`${seo.h1} · H2: ${seo.h2}`} />
                          <Check ok={seo.words >= 300} k="Texto indexable" v={`${seo.words.toLocaleString("es-CL")} palabras`} />
                          <Check ok={seo.imagesAlt === seo.images} k="Imágenes con alt" v={`${seo.imagesAlt}/${seo.images}`} />
                          <Check ok={seo.internal > 0} k="Enlaces" v={`${seo.internal} internos · ${seo.external} externos`} />
                          <Check ok={seo.og} k="Open Graph" v={seo.og ? "imagen definida" : "sin imagen"} />
                          <div>
                            <p className="mb-2 uppercase tracking-[0.14em] text-lime/70">Datos estructurados (JSON-LD)</p>
                            <Chips items={seo.schema} />
                          </div>
                        </div>
                      )}
                      {tab === "ia" && (
                        <div className="space-y-4">
                          <p className="leading-relaxed text-mute">GEO y preparación para agentes: lo que reciben ChatGPT, Claude o Perplexity cuando leen esta URL. Consultado en vivo.</p>
                          {!agent ? (
                            <p className="text-mute">Consultando como agente…</p>
                          ) : (
                            <>
                              <Check ok={agent.md.ok && agent.md.vary} k="Markdown" v={agent.md.ok ? `${agent.md.type} · ${agent.md.words.toLocaleString("es-CL")} palabras${agent.md.vary ? " · Vary: Accept" : " · falta Vary"}` : `no disponible (${agent.md.status})`} />
                              <Check ok={agent.llms.ok && agent.llms.whenToUse} k="llms.txt" v={agent.llms.ok ? (agent.llms.whenToUse ? "con guía «cuándo usar»" : "sin guía «cuándo usar»") : "no encontrado"} />
                              <Check ok={agent.full} k="llms-full.txt" v={agent.full ? "todos los hechos en un archivo" : "no encontrado"} />
                              <Check ok={agent.bots.search.length > 0} k="Bots de búsqueda IA" v={`permitidos: ${agent.bots.search.join(", ") || "ninguno"}`} />
                              <Check ok k="Entrenamiento" v={agent.bots.training.length ? `bloqueado: ${agent.bots.training.join(", ")}` : "permitido"} />
                              <Check ok={agent.entity.person} k="Entidad" v={agent.entity.person ? `Person · ${agent.entity.knowsAbout} temas · ${agent.entity.sameAs} perfiles` : "sin Person en JSON-LD"} />
                              <Check ok={agent.entity.contact} k="Contacto" v={agent.entity.contact ? "contactPoint + dirección (ciudad)" : "sin contactPoint"} />
                              <Check ok={agent.lang !== "—"} k="Idioma" v={agent.lang} />
                              <Check ok={agent.canonicalHost} k="Canonical" v={agent.canonicalHost ? "coincide con el dominio servido" : "apunta a otro host (revisar dominio principal)"} />
                              <Check ok k="Respuestas citables" v={[agent.entity.faq && "FAQPage", agent.entity.profile && "ProfilePage"].filter(Boolean).join(" · ") || "en esta página no"} />
                              <div>
                                <p className="mb-2 uppercase tracking-[0.14em] text-lime/70">Lo que lee el agente</p>
                                <p className="text-paper/85">«{agent.md.title}»</p>
                                <a className="mt-2 inline-block text-lime underline underline-offset-4" href={`${path === "/" ? "/index" : path}.md`} target="_blank" rel="noopener">Abrir versión Markdown ↗</a>
                              </div>
                            </>
                          )}
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
                <p className="border-t border-lime/20 px-3 py-2 text-[10px] uppercase tracking-[0.16em] text-mute">Esqueleto real · brief editorial · sin datos de visitantes</p>
              </>
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

function Block({ k, children, i, s }: { k: string; children: React.ReactNode; i: number; s: (i: number) => object }) {
  return (
    <motion.div {...s(i)}>
      <p className="mb-1.5 uppercase tracking-[0.14em] text-lime/70">{k}</p>
      {children}
    </motion.div>
  );
}

function Chips({ items, dim }: { items: string[]; dim?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-1">
      {items.map((t) => (
        <li key={t} className={`border px-1.5 py-0.5 ${dim ? "border-paper/15 text-paper/70" : "border-lime/40 text-lime"}`}>{t}</li>
      ))}
    </ul>
  );
}

function Check({ ok, k, v }: { ok: boolean; k: string; v: string }) {
  return (
    <div className="grid grid-cols-[14px_110px_1fr] gap-2">
      <span className={ok ? "text-lime" : "text-amber-300"} aria-label={ok ? "correcto" : "revisar"}>{ok ? "✓" : "!"}</span>
      <span className="uppercase tracking-[0.1em] text-mute">{k}</span>
      <span className="break-words text-paper/85">{v}</span>
    </div>
  );
}

function StatusDot({ s }: { s: string }) {
  const c = s === "Implementado" ? "bg-lime" : s === "Parcial" ? "bg-amber-300" : "bg-paper/30";
  return <span className={`h-1.5 w-1.5 rounded-full ${c}`} title={s} aria-label={s} />;
}
