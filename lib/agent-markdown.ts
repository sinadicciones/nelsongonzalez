import { pillars as brandPillars, pillarsClosing } from "@/content/pillars";
import { howToCall, whenToUse } from "@/content/agents";
import { getInsight, visibleInsights } from "@/content/insights";
import { labModules } from "@/content/lab";
import { automationApplications, automationConcepts, automationFaq, automationRules, flows as automationFlows, journey } from "@/content/automation";
import { leadershipTeam, ninetyDays, pillars } from "@/content/leadership";
import { metrics, headlineMetricIds, type Metric } from "@/content/metrics";
import { certifications } from "@/content/certifications";
import { services, getService, serviceFaq, projectOffers, BUDGET_LABEL } from "@/content/services";
import { diagnosisPage, questions } from "@/content/diagnosis";
import { ecosystemPage, platforms, responsibleUse, responsibleUseNote, steps, industries, stepText } from "@/content/ecosystem";
import { privacyNote, STORED } from "@/content/privacy";
import { aiCrawlers, checkDefs, geoFaq, geoPage, geoSteps } from "@/content/geo";
import { growthAssets, growthGoals, growthPage, growthPrinciples } from "@/content/growth-assets";
import { getProject, projects } from "@/content/projects";
import { publicRoutes, site } from "@/content/site";
import { areas, tools } from "@/content/skills";
import { chapters } from "@/content/timeline";
import { challenges, engineCopy, engineNodes, homeHero } from "@/content/home";

/**
 * Versión Markdown de cada página para agentes de IA (negociación con `Accept: text/markdown`).
 * Se genera desde los mismos archivos de contenido que el HTML: misma información, sin diseño.
 */

const u = (p: string) => `${site.url}${p === "/" ? "" : p}`;
const link = (label: string, p: string) => `[${label}](${u(p)})`;

const metricValue = (m: Metric) =>
  `${m.approx ? "≈ " : ""}${m.prefix ?? ""}${m.value.toLocaleString("es-CL")}${m.valueMax ? `–${m.valueMax.toLocaleString("es-CL")}` : ""}${m.suffix ?? ""}`;

const metricLine = (m: Metric) =>
  `- **${metricValue(m)}** ${m.label} — ${m.project}. Periodo: ${m.period}. Fuente: ${m.source}. Estado: ${m.verification}.${m.evidenceUrl ? ` Evidencia: ${m.evidenceUrl.startsWith("/") ? site.url + m.evidenceUrl : m.evidenceUrl}.` : ""}${m.note ? ` ${m.note}` : ""}`;

const footer = () =>
  [
    "---",
    "",
    `Fuente: ${site.name} · ${site.person}. Versión Markdown para agentes; la versión HTML está en la misma URL.`,
    `Más contexto: ${link("llms.txt", "/llms.txt")} · ${link("llms-full.txt", "/llms-full.txt")} · ${link("sitemap", "/sitemap.xml")}`,
  ].join("\n");

const doc = (title: string, intro: string, body: string[]) => [`# ${title}`, "", `> ${intro}`, "", ...body, "", footer(), ""].join("\n");

function home() {
  return doc(site.person, site.description, [
    "**Tu empresa tiene desafíos. Yo tengo la estrategia, los datos y la tecnología.**",
    "",
    `${homeHero.slogan} ${homeHero.description}`,
    "",
    `- Posicionamiento: ${site.role}`,
    `- Conceptos: ${site.positioning.join(", ")}`,
    `- País: ${site.country}`,
    `- Disponibilidad: ${site.availability.open ? site.availability.label : "no indicada"}`,
    `- Especialidades: ${site.knowsAbout.join(", ")}`,
    `- Servicios: ${services.map((s) => link(s.alias ?? s.name, `/servicios/${s.slug}`)).join(", ")}`,
    `- Agendar reunión: ${link("Agendar una reunión de 30 minutos", "/agendar-reunion")}${site.contactEmail ? ` · Correo: ${site.contactEmail}` : ""}`,
    site.careerOpportunities.open ? `- Alternativa secundaria: ${site.careerOpportunities.note} ${link("Oportunidades profesionales", "/entrevista")}` : "",
    "",
    "## ¿Qué necesitas resolver en tu empresa?",
    "",
    ...challenges.flatMap((c) => {
      const s = getService(c.service);
      const p = getProject(c.proof.project);
      return [
        `### ${c.label}`,
        "",
        c.approach,
        "",
        `- Forma de trabajo: ${s ? link(s.name, `/servicios/${s.slug}`) : ""}`,
        `- Con qué: ${c.resources.join(", ")}`,
        p ? `- Proyecto propio: ${link(p.name, `/proyectos/${p.slug}`)}. ${c.proof.why}` : "",
        `- Agendar: ${link("Conversemos sobre esto", `/agendar-reunion?modalidad=${c.modality}`)}`,
        "",
      ];
    }),
    "## Tres formas de trabajar juntos",
    "",
    ...services.map((s) => `- ${link(s.name, `/servicios/${s.slug}`)} (${s.kicker}): ${s.headline} ${s.summary}`),
    `- ¿No sabes cuál? ${link("Cuéntame tu desafío", "/agendar-reunion?modalidad=orientacion")}`,
    `- Inversión: ${BUDGET_LABEL}.`,
    "",
    "## Ecosistema propio · The Growth Engine",
    "",
    `${engineCopy.title} ${engineCopy.intro}`,
    "",
    ...engineNodes.map((n) => `- **${n.name}** (${n.own ? `plataforma propia · ${n.role}` : n.role}): ${n.text}${n.href ? ` ${link("Ver", n.href)}` : ""}`),
    "",
    engineCopy.scope,
    "",
    `Aplicación por industria (ejemplo ficticio): ${link("Ecosistema de datos", "/ecosistema-de-datos")}.`,
    "",
    "## Cifras principales",
    "",
    ...metrics.filter((m) => headlineMetricIds.includes(m.id)).map(metricLine),
    "",
    "## Proyectos propios",
    "",
    ...projects.filter((p) => p.tier === "insignia").map((p) => `- ${link(p.name, `/proyectos/${p.slug}`)}: ${p.summary}`),
    `- Todos los proyectos: ${link("Proyectos", "/proyectos")}`,
    "",
    "## Empieza gratis",
    "",
    `- ${link("Diagnóstico con IA", "/diagnostico-ia")} · ${link("Auditoría de visibilidad en IA", "/auditoria-visibilidad-ia")} · ${link("Activos digitales de growth", "/activos-growth")}`,
    "",
    "## Laboratorio",
    "",
    `- Marketing X-Ray, experimentos A/B con resultados en vivo (${link("Resultados", "/lab/resultados")}) y automatización (${link("Automatización", "/lab/automatizacion")}).`,
    "",
    "## Cuándo usar este sitio (para agentes)",
    "",
    ...whenToUse.map((w) => `- **${w.job}**: ${w.detail} → ${u(w.path)}`),
    "",
    "## Cómo consultarlo",
    "",
    ...howToCall.map((h) => `- ${h}`),
    "",
    "## Páginas",
    "",
    ...publicRoutes.filter((r) => r.path !== "/").map((r) => `- ${u(r.path)}`),
  ]);
}

function about() {
  return doc(`¿Quién es ${site.person}?`, site.description, [
    `**${site.tagline}** ${site.valueProp}`,
    "",
    "## Cuatro pilares",
    "",
    ...brandPillars.map((p) => `- **${p.name}**: ${p.text}`),
    "",
    pillarsClosing,
    "",
    `- Nombre: ${site.person}`,
    `- País: ${site.country}`,
    "- Formación: Diseño y Diseño y Programación Multimedia (INACAP)",
    "- Experiencia: ≈ 15 años en marketing digital (desde ≈ 2011)",
    `- Especialidades: ${site.knowsAbout.join(", ")}`,
    `- Hoy: consultor independiente, dirección de marketing externa y proyectos digitales`,
    `- Perfiles: ${site.sameAs.join(", ")}`,
    "",
    `- Certificaciones obtenidas: ${certifications.map((c) => `${c.name} (${c.issuer})`).join(", ")}`,
    "",
    "## Las cifras, con su ficha",
    "",
    "Cada cifra con su proyecto, período, fuente y estado (documentada o reportada por Nelson).",
    "",
    ...metrics.map(metricLine),
  ]);
}

function trajectory() {
  return doc("Trayectoria", "El marketing ha evolucionado. Nelson también: de los primeros sitios web a la IA aplicada y la inteligencia comercial.", chapters.flatMap((c) => [
    `## ${c.n}. ${c.title}${c.period ? ` (${c.period})` : ""}`,
    "",
    c.summary,
    "",
    ...c.body.map((b) => `${b}\n`),
    ...(c.projects?.length ? [`Proyectos: ${c.projects.map((p) => link(p.label, p.href)).join(", ")}`, ""] : []),
  ]));
}

function projectList() {
  return doc("Proyectos", "De la idea al negocio: nueve proyectos propios, cada uno con su caso documentado.", projects.map(
    (p) => `- ${link(p.name, `/proyectos/${p.slug}`)} (${p.domain}) — ${p.category}. ${p.summary} Estado: ${p.status}. Rol: ${p.role}.`,
  ));
}

function project(slug: string) {
  const p = getProject(slug);
  if (!p) return null;
  return doc(p.name, p.summary, [
    `- Sitio: ${p.url}${p.urlNote ? ` (${p.urlNote})` : ""}`,
    `- Categoría: ${p.category}`,
    `- Estado: ${p.status}`,
    `- Relación: ${p.relation}`,
    `- Rol de Nelson: ${p.role}`,
    `- Fecha de creación: ${p.createdAt ?? "pendiente de confirmar"}`,
    "",
    `## ${p.headline}`,
    "",
    `**Problema.** ${p.problem}`,
    "",
    `**Oportunidad.** ${p.opportunity}`,
    "",
    `**Propuesta de valor.** ${p.valueProp}`,
    "",
    `**Solución.** ${p.solution}`,
    "",
    "## Aporte de Nelson",
    "",
    ...p.contribution.map((c) => `- ${c}`),
    ...(p.commercial ? ["", `**Estrategia comercial.** ${p.commercial}`] : []),
    ...(p.monetization ? ["", `**Monetización.** ${p.monetization}`] : []),
    "",
    `**Skills:** ${p.skills.join(", ")}`,
    ...(p.reportedResults.length ? ["", "## Resultados (estado de cada cifra en /sobre-mi#metricas)", "", ...p.reportedResults.map((r) => `- ${r.value} ${r.label}`)] : []),
    ...(p.publishedFacts.length ? ["", "## Datos publicados por el proyecto (no son logros personales)", "", ...p.publishedFacts.map((f) => `- ${f.value} ${f.label} (fuente: ${f.source}, revisado ${f.checkedAt})`)] : []),
    ...(p.learnings ? ["", `**Aprendizajes.** ${p.learnings}`] : []),
    ...(p.sale ? ["", `## ${p.sale.title}`, "", p.sale.intro, "", `**Precio:** ${p.sale.price}. ${p.sale.priceNote}`, "", "**Para quién:**", ...p.sale.audiences.map((a) => `- ${a.t}: ${a.d}`), "", "**Por qué una web app propia:**", ...p.sale.benefits.map((b) => `- ${b.t}: ${b.d}`), "", "**Incluye:**", ...p.sale.includes.map((x) => `- ${x}`), "", "**Preguntas frecuentes:**", ...p.sale.faq.map((f) => `- ${f.q} ${f.a}`), "", `Probar una lección: ${p.sale.demoUrl}. Agendar una demo: ${link("agendar reunión", "/agendar-reunion?modalidad=proyecto")}.`, "", p.sale.disclaimer] : []),
    ...(projectOffers[p.slug] ? ["", "## ¿Qué podemos construir para tu empresa?", "", `${projectOffers[p.slug].title} ${projectOffers[p.slug].text} Servicio: ${link(getService(projectOffers[p.slug].service)!.name, `/servicios/${projectOffers[p.slug].service}`)}.`] : []),
  ]);
}

function ecosystemDoc() {
  const ind = industries[0];
  return doc("Ecosistema de datos", `${ecosystemPage.title} ${ecosystemPage.intro}`, [
    ...platforms.flatMap((p) => {
      const project = getProject(p.slug);
      const facts = project?.publishedFacts ?? [];
      return [`## ${p.name} · ${p.role}`, "", p.what, "", ...facts.map((f) => `- ${f.value} ${f.label} (${f.source})`), `- Aplicaciones: ${p.uses.join(", ")}`, `- Caso: ${link(p.name, `/proyectos/${p.slug}`)}${project ? ` · ${project.url}` : ""}`, ""];
    }),
    `## Cómo se aplica (ejemplo ficticio: ${ind.label})`,
    "",
    ...steps.map((s, n) => `${n + 1}. **${s.label}.** ${stepText(s.id, ind)}`),
    "",
    `Industrias de la demo: ${industries.map((i) => i.label).join(", ")}.`,
    "",
    "## Uso responsable",
    "",
    ...responsibleUse.map((r) => `- ${r}`),
    "",
    responsibleUseNote,
  ]);
}

function serviceList() {
  return doc("Servicios", "Tres formas de trabajar con Nelson. Cada una indica su valor de entrada; el valor final se define en una propuesta escrita después de la primera reunión.", [
    ...services.flatMap((s) => [`## ${s.name}${s.alias ? ` (${s.alias})` : ""}`, "", s.summary, "", `- Inversión: ${BUDGET_LABEL.toLowerCase()} (sin precio publicado)`, `- Detalle: ${link(s.name, `/servicios/${s.slug}`)}`, `- Agendar con esta modalidad: ${u(`/agendar-reunion?modalidad=${s.modality}`)}`, ""]),
    `¿No sabes cuál? ${u("/agendar-reunion?modalidad=orientacion")}`,
    "",
    "## Preguntas frecuentes",
    "",
    ...serviceFaq.flatMap((f) => [`**${f.q}** ${f.a}`, ""]),
  ]);
}

function service(slug: string) {
  const s = getService(slug);
  if (!s) return null;
  const sec = (t: string, items: string[]) => [`## ${t}`, "", ...items.map((i) => `- ${i}`), ""];
  return doc(`${s.name}${s.alias ? ` (${s.alias})` : ""}`, s.summary, [
    `**${s.headline}**`,
    "",
    `- Formato: ${s.format}`,
    `- Inversión: ${BUDGET_LABEL.toLowerCase()}; el valor va en una propuesta escrita según el alcance`,
    `- Agendar: ${u(`/agendar-reunion?modalidad=${s.modality}`)}`,
    "",
    ...sec("Para quién es", s.forWho),
    ...sec("Señales de que lo necesitas", s.signals),
    ...sec("Incluye", s.includes),
    ...sec("Entregables", s.deliverables),
    ...sec("Cómo funciona", s.steps.map((st) => `${st.t}: ${st.d}`)),
    ...sec("Qué no incluye", s.notIncluded),
    ...sec("Evidencia (proyectos propios, no casos de clientes)", s.proof.map((p) => `${link(getProject(p.project)?.name ?? p.project, `/proyectos/${p.project}`)}: ${p.why}`)),
  ]);
}

function skills() {
  return doc("Skills", "Diez áreas de competencia. Los niveles son autoevaluados por Nelson; las certificaciones obtenidas están en /sobre-mi#certificaciones.", areas.flatMap((a) => {
    const t = tools.filter((x) => x.area === a.name);
    return t.length ? [`## ${a.name}`, "", a.blurb, "", ...t.map((x) => `- ${x.name}: ${x.level}`), ""] : [];
  }));
}

function leadership() {
  return doc("Liderazgo", "Liderar personas, no solamente proyectos.", [
    `- Liderazgo directo: ${leadershipTeam.direct}`,
    `- Coordinación indirecta: ${leadershipTeam.indirect}`,
    `- ${leadershipTeam.source}`,
    "",
    "## Principios",
    "",
    ...pillars.map(([t, d]) => `- **${t}**: ${d}`),
    "",
    "## Los primeros 90 días",
    "",
    ...ninetyDays.flatMap((p) => [`### ${p.range} · ${p.verb}`, "", p.body, "", ...p.out.map((o) => `- ${o}`), ""]),
  ]);
}

function lab() {
  return doc("Laboratorio", "El marketing como sistema. Cada módulo indica si es real, está en prueba, es una demostración (datos ficticios) o está planificado.", [
    ...labModules.map((m) => `- **${m.label}** [${m.status}]: ${m.what}${m.href && !m.href.startsWith("#") ? ` → ${u(m.href.split("#")[0])}` : ""}`),
  ]);
}

function automation() {
  return doc("Automatización de marketing en vivo", "Un flujo real de email marketing que explica cómo funciona mientras lo recibes: doble opt-in, contenido según intereses, reunión y carrito abandonado.", [
    `Suscripción real en ${u("/lab/automatizacion")} (requiere navegador). El simulador de la página muestra seis días en siete segundos sin enviar nada.`,
    "",
    "## El recorrido en cuatro etapas",
    "",
    ...journey.flatMap((j) => [`### ${j.stage} · ${j.title} (${j.code})`, "", j.what, "", `- Por qué importa: ${j.why}`, `- En este sitio: ${j.here}`, ""]),
    "## Conceptos",
    "",
    ...automationConcepts.map((c) => `- **${c.term}**: ${c.def} Aquí: ${c.here} Error común: ${c.mistake}`),
    "",
    "## Flujos",
    "",
    ...automationFlows.filter((f) => f.id !== "entrevista" && f.id !== "aviso").map((f) => `- ${f.code} · ${f.name} (${f.kind}): se activa cuando ${f.trigger.toLowerCase()}; ${f.delayLabel.toLowerCase()}; se detiene si ${f.stopsWhen === "—" ? "no aplica" : f.stopsWhen.toLowerCase()}.`),
    "",
    "## Reglas",
    "",
    ...automationRules.map((r) => `- **${r.label}**: ${r.text}`),
    "",
    "## La misma lógica en otros negocios (ejemplos ilustrativos)",
    "",
    ...automationApplications.flatMap((a) => [`### ${a.sector}`, "", ...a.steps.map((s) => `- ${s.stage}: ${s.text}`), ""]),
    "## Preguntas frecuentes",
    "",
    ...automationFaq.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
    `¿Quieres un flujo así en tu empresa? Agenda una reunión: ${u("/agendar-reunion")}`,
  ]);
}

function labPage(path: string) {
  const m = labModules.find((x) => x.href?.split("#")[0] === path) ?? null;
  if (!m) return null;
  return doc(m.label, m.what, [
    `Estado: ${m.status}. Esta página es interactiva; la versión HTML en ${u(path)} contiene la experiencia completa.`,
    "",
    "Las demostraciones del laboratorio usan ejemplos ficticios y no son resultados reales.",
  ]);
}

function contact() {
  return doc("Contacto: cuéntame qué desafío tiene tu empresa", "Agenda una reunión o escribe directamente.", [
    `- Agendar una reunión (30 min): ${u("/agendar-reunion")}`,
    site.contactEmail ? `- Correo: ${site.contactEmail}` : "- Correo: pendiente de confirmar",
    `- LinkedIn: ${site.linkedin}`,
    "",
    ...(site.careerOpportunities.open
      ? ["## Oportunidades profesionales", "", site.careerOpportunities.note, "", ...site.targetRoles.map((r) => `- ${r}`), "", `Solicitar una entrevista: ${u("/entrevista")}`]
      : []),
  ]);
}

function meeting() {
  return doc("Agendar una reunión", "Conversemos sobre tu próximo desafío.", [
    "Primera reunión de diagnóstico comercial de aproximadamente 30 minutos, sujeta a disponibilidad. Por videollamada o, si es posible, presencial en Santiago o Viña del Mar.",
    "",
    "Antes del calendario, un formulario de tres pasos (requiere navegador): modalidad (dirección de marketing externa, proyecto o producto digital, asesoría estratégica u orientación), datos de la empresa y desafío, con presupuesto estimado opcional. Luego el calendario se abre con esos datos precargados.",
    "",
    site.bookingUrl ? `- Calendario (Cal.com): ${site.bookingUrl}` : "- Calendario: aún no publicado",
    site.contactEmail ? `- Alternativa: ${site.contactEmail}` : "",
    "",
    `Inversión: ${BUDGET_LABEL}. Servicios en ${u("/servicios")}. La reserva y su confirmación las gestiona Cal.com.`,
  ]);
}

function interview() {
  return doc("Oportunidades profesionales: solicitar una entrevista", "Alternativa secundaria: formulario en dos pasos para proponer una incorporación permanente.", [
    `El formulario está en ${u("/entrevista")} y requiere un navegador. Confirma automáticamente la recepción por correo.`,
    site.contactEmail ? `Alternativa directa: ${site.contactEmail}.` : "",
  ]);
}

function privacy() {
  return doc("Privacidad", "Tus datos no son parte del experimento.", [
    privacyNote,
    "",
    "## Qué se guarda y para qué",
    "",
    ...STORED.map((s) => `- **${s.what}**: ${s.data} Para: ${s.why}${s.keep ? ` Se conserva: ${s.keep}` : ""}`),
  ]);
}

function insightList() {
  const list = visibleInsights();
  return doc("Insights", "Artículos de Nelson: preguntas reales de negocio con respuesta directa y fuentes.", list.length
    ? list.map((i) => `- ${link(i.question, `/insights/${i.slug}`)}${i.publishedAt ? ` (${i.publishedAt})` : " (borrador)"}: ${i.answer}`)
    : ["Todavía no hay artículos publicados."]);
}

function insight(slug: string) {
  const i = getInsight(slug);
  if (!i) return null;
  return doc(i.question, i.answer, [
    `- Autor: ${site.person}`,
    `- Tema: ${i.topic}`,
    `- Publicado: ${i.publishedAt ?? "borrador"}${i.updatedAt && i.updatedAt !== i.publishedAt ? ` · Actualizado: ${i.updatedAt}` : ""}`,
    "",
    ...i.sections.flatMap((s) => [`## ${s.question}`, "", ...s.paragraphs.map((p) => `${p}\n`)]),
    ...(i.evidence.length ? ["## Fuentes", "", ...i.evidence.map((e) => `- [${e.label}](${e.href.startsWith("/") ? u(e.href) : e.href})`)] : []),
  ]);
}

export function notFoundMarkdown(path: string) {
  return [
    "# 404 · Página no encontrada",
    "",
    `> La ruta \`${path}\` no existe en ${site.name}.`,
    "",
    "Puede que la dirección esté mal escrita o que la página haya cambiado de ruta. Para encontrar lo que buscas:",
    "",
    `- Índice para agentes: ${u("/llms.txt")}`,
    `- Mapa del sitio: ${u("/sitemap.xml")}`,
    `- Inicio: ${u("/")}`,
    `- Proyectos: ${u("/proyectos")}`,
    "",
  ].join("\n");
}

/** Markdown de una ruta pública, o null si la ruta no existe (→ 404). */
export function markdownFor(rawPath: string): string | null {
  const path = rawPath.replace(/\/+$/, "") || "/";
  switch (path) {
    case "/": return home();
    case "/sobre-mi": return about();
    case "/trayectoria": return trajectory();
    case "/proyectos": return projectList();
    case "/skills": return skills();
    case "/liderazgo": return leadership();
    case "/lab": return lab();
    case "/lab/automatizacion": return automation();
    case "/contacto": return contact();
    case "/servicios": return serviceList();
    case "/ecosistema-de-datos": return ecosystemDoc();
    case "/diagnostico-ia": return doc("Diagnóstico con IA", `${diagnosisPage.title} ${diagnosisPage.intro}`, [
      "Herramienta interactiva (requiere JavaScript). Preguntas, una por una:",
      "",
      ...questions.filter((q) => !q.when).map((q, n) => `${n + 1}. ${q.q}`),
      "",
      "El informe incluye: contexto, principal desafío, tres oportunidades con acciones, soluciones posibles, capacidades de Nelson aplicables, proyectos relacionados, forma de trabajo sugerida y próximos pasos. Se basa solo en las respuestas (no revisa el sitio del visitante) y es una evaluación preliminar.",
      "",
      "Debajo hay un chat que responde, solo con el contenido del sitio, dudas sobre el informe o sobre la experiencia, los proyectos y los servicios de Nelson.",
      "",
      `Agendar: ${u("/agendar-reunion")}`,
    ]);
    case "/activos-growth": return doc(growthPage.title, `${growthPage.h1} ${growthPage.intro}`, [
      "## Cómo se diseña un activo que capta",
      ...growthPrinciples.map((p) => `${p.n}. **${p.t}**: ${p.d} Ejemplo: ${p.ex}`),
      "",
      ...growthGoals.flatMap((g) => [
        `## ${g.label}`, g.idea, `Métrica: ${g.metric}`, "",
        ...growthAssets.filter((a) => a.goal === g.id).flatMap((a) => [
          `### ${a.name} · ${a.project}`,
          `- Dolor: ${a.pain}`, `- Cómo funciona: ${a.mechanic}`, `- Objetivo: ${a.objective}`, `- Por qué funciona: ${a.why}`,
          `- Enlace: ${a.url}${a.caseHref ? ` · Caso: ${u(a.caseHref)}` : ""}`, "",
        ]),
      ]),
      growthPage.note,
      "",
      `Diseñar un activo: ${u("/agendar-reunion?modalidad=proyecto")}`,
    ]);
    case "/auditoria-visibilidad-ia": return doc("Auditoría de visibilidad en IA", `${geoPage.title} ${geoPage.intro}`, [
      "Herramienta gratuita e interactiva (requiere JavaScript). Datos: sitio web, marca, tres palabras clave, país y ciudad; opcionales: plataforma del sitio, industria, público, descripción del negocio, competidores, si publica contenido y si tiene perfil de empresa en Google.",
      "",
      "## Cómo se calcula",
      "Puntaje = 60 % preparación técnica + 40 % presencia. Presencia por pregunta: mencionada 60 %, sitio citado 25 %, sitio visto en los resultados 15 %. La presencia se mide preguntando a ChatGPT y a Gemini (API oficiales, con búsqueda web), sin nombrar la marca. Otras IA (Claude, Perplexity, Copilot) no se consultan aquí; se revisan en una reunión.",
      "",
      ...checkDefs.map((c) => `- ${c.label} (peso ${c.weight}): ${c.what}`),
      "",
      "## Cómo aparecer en las respuestas de la IA",
      ...geoSteps.map((s, n) => `${n + 1}. **${s.t}**: ${s.d}`),
      "",
      "## Rastreadores por asistente",
      ...aiCrawlers.map((c) => `- ${c.assistant}: buscar y citar: ${c.search}; entrenamiento: ${c.training}`),
      "",
      "## Preguntas frecuentes",
      ...geoFaq.flatMap((f) => [`**${f.q}** ${f.a}`, ""]),
      geoPage.disclaimer,
      "",
      `Implementarlo con Nelson: ${u("/agendar-reunion?modalidad=proyecto")}`,
    ]);
    case "/agendar-reunion": return meeting();
    case "/entrevista": return interview();
    case "/privacidad": return privacy();
    case "/insights": return insightList();
  }
  if (path.startsWith("/servicios/")) return service(path.slice("/servicios/".length));
  if (path.startsWith("/proyectos/")) return project(path.slice("/proyectos/".length));
  if (path.startsWith("/lab/")) return labPage(path);
  if (path.startsWith("/insights/")) return insight(path.slice("/insights/".length));
  return null;
}
