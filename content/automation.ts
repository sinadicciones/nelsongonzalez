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

/* ───────── Contenido educativo de /lab/automatizacion ───────── */

/** El recorrido completo: cuatro etapas, cada una con su correo real en este sitio. */
export const journey = [
  {
    stage: "Permiso",
    code: "000",
    title: "Doble opt-in",
    what: "La persona deja su correo y confirma con un clic que realmente quiere recibir algo.",
    why: "Una lista con permiso confirmado entrega mejor y responde más que una lista grande sin él.",
    here: "Te suscribes, llega «Confirma tu suscripción» y sin ese clic no recibes nada más.",
  },
  {
    stage: "Relación",
    code: "001 · 002 · 004",
    title: "Nurturing segmentado",
    what: "Una secuencia corta que entrega valor según lo que la persona dijo que le interesa.",
    why: "Nadie compra en la primera visita. El contenido correcto mantiene la conversación viva sin presionar.",
    here: "Bienvenida, contenido según tus intereses a los 2 días y el caso más parecido a los 5.",
  },
  {
    stage: "Conversión",
    code: "006",
    title: "La reunión",
    what: "El objetivo del flujo: pasar del correo a una conversación sobre un proyecto concreto.",
    why: "Llegar a la reunión con contexto la vuelve útil desde el primer minuto, para ambas partes.",
    here: "El formulario previo a la reunión me envía tu contexto y detiene el contenido pendiente.",
  },
  {
    stage: "Recuperación",
    code: "003",
    title: "Carrito abandonado",
    what: "Si alguien empezó y no terminó, un recordatorio oportuno le ayuda a retomar donde quedó.",
    why: "Quien ya avanzó mostró la intención más alta. Olvidarlo es perder a la persona más cercana a decidir.",
    here: "Si me contaste tu proyecto y no elegiste horario, y lo autorizaste, un único correo a las 24 horas.",
  },
] as const;

/** Conceptos que sirven para entender cualquier automatización. */
export const automationConcepts = [
  { term: "Disparador", def: "El evento que inicia un flujo: una suscripción, un formulario enviado, una compra, un clic.", here: "Enviar el formulario de reunión dispara el briefing y, si lo autorizas, el recordatorio.", mistake: "Disparar por fecha y no por comportamiento: todos reciben lo mismo, haya hecho lo que haya hecho." },
  { term: "Condición", def: "Lo que debe ser cierto para que el paso se ejecute cuando llega su momento.", here: "El recordatorio solo sale si todavía no elegiste horario y si lo pediste.", mistake: "Revisar las condiciones solo al inicio: a las 24 horas la persona quizás ya convirtió." },
  { term: "Segmentación", def: "Dividir a las personas según lo que se sabe de ellas para hablarle distinto a cada grupo.", here: "Los intereses que marcas deciden el contenido del correo 002 y el caso del 004.", mistake: "Pedir datos para segmentar y después enviarle el mismo correo a todos." },
  { term: "Lead magnet", def: "Lo que se ofrece a cambio del correo: una guía, una herramienta, una clase, una experiencia.", here: "La experiencia misma: cada correo muestra por qué te llegó y qué lo activó.", mistake: "Prometer algo genérico que atrae a personas que nunca van a comprar." },
  { term: "Salida", def: "La regla que saca a la persona del flujo cuando ya logró el objetivo o ya no quiere seguir.", here: "Pedir una reunión cancela el contenido; elegir horario cancela el recordatorio; la baja lo cancela todo.", mistake: "Seguir enviando promociones a alguien que ya compró o ya agendó." },
  { term: "Medición", def: "Saber qué paso funciona: confirmaciones, clics, conversiones y recuperaciones atribuibles a cada correo.", here: "El panel de resultados cuenta recordatorios enviados y conversiones posteriores, con datos agregados.", mistake: "Medir aperturas como si fueran resultados de negocio." },
] as const;

/** La misma lógica aplicada a otros negocios. Ejemplos ilustrativos, no casos ni resultados. */
export const automationApplications = [
  {
    sector: "E-commerce",
    steps: [
      { stage: "Permiso", text: "Suscripción confirmada a cambio de una guía de compra o un beneficio de bienvenida." },
      { stage: "Relación", text: "Productos y contenidos según la categoría que la persona navegó." },
      { stage: "Conversión", text: "La compra. Al comprar, se detienen las promociones pendientes." },
      { stage: "Recuperación", text: "Carrito con productos y sin pago: un recordatorio con lo que quedó adentro." },
    ],
  },
  {
    sector: "Servicios B2B",
    steps: [
      { stage: "Permiso", text: "Descarga de una guía o uso de una herramienta gratuita, con correo confirmado." },
      { stage: "Relación", text: "Un caso del mismo rubro y contenido sobre el problema que la empresa declaró." },
      { stage: "Conversión", text: "Reunión agendada con el contexto ya cargado para el equipo comercial." },
      { stage: "Recuperación", text: "Cotización empezada y no enviada: un recordatorio para retomarla." },
    ],
  },
  {
    sector: "Educación y cursos",
    steps: [
      { stage: "Permiso", text: "Inscripción confirmada a una clase abierta o a un material de muestra." },
      { stage: "Relación", text: "Contenido según el nivel o el objetivo que eligió la persona." },
      { stage: "Conversión", text: "Matrícula. Al matricularse, cambia a un flujo de bienvenida al curso." },
      { stage: "Recuperación", text: "Matrícula iniciada sin pago: un recordatorio antes del cierre de inscripciones." },
    ],
  },
] as const;

export const automationFaq = [
  { q: "¿Qué es la automatización de marketing?", a: "Es definir de antemano qué comunicación recibe una persona según lo que hace: si se suscribe, si muestra interés en un tema, si empieza algo y no lo termina. Un sistema la ejecuta en el momento correcto y la detiene cuando la persona ya avanzó." },
  { q: "¿Sirve el carrito abandonado si no vendo productos?", a: "Sí. Un carrito abandonado es cualquier proceso que alguien empezó y no terminó: una cotización, una reserva, una matrícula o, como en este sitio, una reunión sin horario elegido. La lógica es la misma: un recordatorio oportuno, con permiso y que se cancela si la persona ya terminó." },
  { q: "¿Por qué usar doble opt-in si algunas personas no confirman?", a: "Porque la lista queda con direcciones reales de personas que pidieron estar ahí. Eso protege la entregabilidad y hace que las métricas del flujo reflejen interés real, no correos mal escritos o inscritos por terceros." },
  { q: "¿Cuántos correos debería tener un flujo?", a: "Los necesarios para llevar a la persona al siguiente paso, y no más. Este flujo tiene tres correos de contenido y un recordatorio opcional, con un máximo de un correo de marketing cada 20 horas." },
  { q: "¿Qué herramientas se necesitan?", a: "Depende del negocio y de lo que ya usa. Aquí funciona con Resend, una base de datos Postgres y una tarea programada; en otras empresas puede ser una plataforma de email marketing o un CRM. Lo que más importa es definir bien disparadores, condiciones y salidas." },
] as const;
