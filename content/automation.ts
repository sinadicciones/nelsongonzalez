/**
 * Fase 4 · Automatización. Intereses, flujos y reglas.
 * Este archivo lo usan tanto el servidor (envíos reales) como el simulador del navegador,
 * para que lo que se simula sea exactamente lo que se envía.
 */

export type InterestId = "growth" | "ia" | "liderazgo" | "seo" | "automatizacion" | "inteligencia" | "producto";

export type Interest = {
  id: InterestId;
  label: string;
  /** Contenido del correo 002 (+2 días). */
  content: { title: string; body: string; href: string; cta: string };
  /** Caso del correo 004 (+5 días). Siempre un proyecto real del sitio. */
  caseSlug: string;
  caseWhy: string;
};

export const interests: Interest[] = [
  {
    id: "growth",
    label: "Growth",
    content: { title: "El marketing como sistema", body: "Adquisición, captación, automatización y conversión no son áreas separadas: son un mismo circuito. En el mapa del ecosistema puedes ver cómo se conectan y dónde apliqué cada pieza.", href: "/lab#ecosistema", cta: "Explorar el ecosistema" },
    caseSlug: "basededatoschile",
    caseWhy: "Es el caso donde el marketing se convierte directamente en ingresos.",
  },
  {
    id: "ia",
    label: "IA aplicada",
    content: { title: "IA aplicada a negocios, no a la demo", body: "La pregunta útil no es «¿qué puede hacer la IA?», sino «¿qué problema concreto resuelve más barato o más rápido?». Así construí productos especializados sobre modelos genéricos.", href: "/proyectos/analizatext", cta: "Ver Analizatext" },
    caseSlug: "analizatext",
    caseWhy: "Muestra cómo una función genérica de IA se vuelve una experiencia especializada.",
  },
  {
    id: "liderazgo",
    label: "Liderazgo",
    content: { title: "Liderar equipos que experimentan", body: "Un equipo de marketing que prueba, mide y aprende necesita permiso para equivocarse y criterio para decidir. Así lo entiendo y lo practico.", href: "/liderazgo", cta: "Leer sobre liderazgo" },
    caseSlug: "sinadicciones",
    caseWhy: "Es el proyecto donde construí comunidad y contenido con propósito.",
  },
  {
    id: "seo",
    label: "SEO y GEO",
    content: { title: "Ser encontrado por Google y citado por la IA", body: "Este mismo sitio es el ejemplo: HTML estático, metadatos por URL, datos estructurados y respuestas citables. Activa el Marketing X-Ray y mira el SEO en vivo de cada página.", href: "/sobre-mi", cta: "Abrir con Marketing X-Ray" },
    caseSlug: "avizora",
    caseWhy: "Avizora depende de páginas que respondan búsquedas comerciales concretas.",
  },
  {
    id: "automatizacion",
    label: "Automatización",
    content: { title: "Automatizar sin perder el trato", body: "Una buena automatización se nota por lo que no hace: no insiste, no repite y se detiene cuando la persona ya avanzó. Este correo es parte de un flujo así.", href: "/lab/automatizacion", cta: "Ver el flujo completo" },
    caseSlug: "tucumpleanosfeliz",
    caseWhy: "Es inbound marketing y automatización antes de que existieran las herramientas de hoy.",
  },
  {
    id: "inteligencia",
    label: "Inteligencia comercial",
    content: { title: "Saber por qué llamar hoy", body: "Los equipos de venta no necesitan más datos, necesitan una razón para conversar. En el laboratorio puedes convertir una señal pública ficticia en una hipótesis comercial.", href: "/lab/inteligencia-comercial", cta: "Probar la demostración" },
    caseSlug: "avizora",
    caseWhy: "Es el producto que fundé para convertir señales públicas en oportunidades.",
  },
  {
    id: "producto",
    label: "Desarrollo de productos",
    content: { title: "De la idea al mercado", body: "He construido productos digitales completos: problema, propuesta, producto, adquisición y operación. Nueve proyectos documentados, con lo que funcionó y lo que no.", href: "/proyectos", cta: "Ver proyectos" },
    caseSlug: "borrame",
    caseWhy: "Nació de escuchar una molestia real y convertirla en producto.",
  },
];

export const interestIds = interests.map((i) => i.id);
export const getInterest = (id: string) => interests.find((i) => i.id === id);

/* ───────── Flujos ───────── */

export type FlowId = "confirmacion" | "bienvenida" | "contenido" | "caso" | "carrito" | "entrevista" | "aviso" | "briefing" | "diagnostico" | "auditoria";

export type FlowDef = {
  id: FlowId;
  code: string;
  name: string;
  kind: "Transaccional" | "Marketing" | "Interno";
  trigger: string;
  condition: string;
  delayLabel: string;
  /** Minutos desde el disparador. */
  delayMin: number;
  stopsWhen: string;
};

export const flows: FlowDef[] = [
  { id: "confirmacion", code: "000", name: "Confirma tu suscripción", kind: "Transaccional", trigger: "Envío del formulario de suscripción", condition: "Correo válido y consentimiento marcado", delayLabel: "Inmediato", delayMin: 0, stopsWhen: "—" },
  { id: "bienvenida", code: "001", name: "Bienvenida al experimento", kind: "Marketing", trigger: "Confirmación (doble opt-in)", condition: "Suscripción confirmada", delayLabel: "Inmediato", delayMin: 0, stopsWhen: "Baja" },
  { id: "contenido", code: "002", name: "Contenido según tu interés", kind: "Marketing", trigger: "Bienvenida enviada", condition: "Sigue suscrito · máx. 1 correo cada 20 h", delayLabel: "+2 días", delayMin: 2 * 24 * 60, stopsWhen: "Baja o reunión solicitada" },
  { id: "caso", code: "004", name: "El caso que más se parece a lo que buscas", kind: "Marketing", trigger: "Bienvenida enviada", condition: "Sigue suscrito · máx. 1 correo cada 20 h", delayLabel: "+5 días", delayMin: 5 * 24 * 60, stopsWhen: "Baja o reunión solicitada" },
  { id: "carrito", code: "003", name: "¿Dejaste tu reunión a medio agendar?", kind: "Marketing", trigger: "Formulario de reunión enviado sin elegir horario", condition: "Autorizó un recordatorio · no agendó", delayLabel: "+24 horas", delayMin: 24 * 60, stopsWhen: "Reunión agendada o baja" },
  { id: "entrevista", code: "005", name: "Recibí tu solicitud de entrevista", kind: "Transaccional", trigger: "Solicitud de entrevista completada", condition: "—", delayLabel: "Inmediato", delayMin: 0, stopsWhen: "—" },
  { id: "aviso", code: "005-B", name: "Aviso interno a Nelson", kind: "Interno", trigger: "Solicitud de entrevista completada", condition: "—", delayLabel: "Inmediato", delayMin: 0, stopsWhen: "—" },
  { id: "briefing", code: "006", name: "Briefing comercial a Nelson", kind: "Interno", trigger: "Formulario previo a la reunión enviado", condition: "Consentimiento de contacto marcado", delayLabel: "Inmediato", delayMin: 0, stopsWhen: "—" },
  { id: "diagnostico", code: "007", name: "Diagnóstico con IA a Nelson", kind: "Interno", trigger: "Visitante envía su diagnóstico", condition: "Autorización marcada", delayLabel: "Inmediato", delayMin: 0, stopsWhen: "—" },
  { id: "auditoria", code: "008", name: "Auditoría de visibilidad en IA a Nelson", kind: "Interno", trigger: "Visitante envía su auditoría", condition: "Autorización marcada", delayLabel: "Inmediato", delayMin: 0, stopsWhen: "—" },
];

export const getFlow = (id: FlowId) => flows.find((f) => f.id === id)!;

/** Reglas que el sistema cumple (y que el visitante puede verificar). */
export const automationRules = [
  { label: "Doble opt-in", text: "Nadie recibe correos de marketing sin confirmar su dirección." },
  { label: "Consentimiento explícito", text: "Se guarda el texto exacto que aceptaste y la fecha." },
  { label: "Frecuencia", text: "Máximo un correo de marketing cada 20 horas. Los transaccionales no cuentan." },
  { label: "Baja en un clic", text: "Cada correo trae enlace de baja y cabecera List-Unsubscribe (RFC 8058)." },
  { label: "La conversión detiene el flujo", text: "Si pides una reunión, se cancelan los correos pendientes; al elegir horario, también el recordatorio." },
  { label: "Rebotes y reclamos", text: "Un rebote o reclamo informado por Resend da de baja la dirección automáticamente." },
] as const;

export const CONSENT_TEXT =
  "Acepto recibir por email hasta 3 correos de The Nelson Experiment según mis intereses. Puedo darme de baja en cualquier momento.";
export const REMINDER_TEXT = "Si no termino la solicitud, recuérdamelo una sola vez por email.";
