/**
 * Marketing X-Ray · el brief detrás de cada página.
 * Es el documento que un equipo de marketing escribiría antes de diseñarla.
 * Lo técnico (título, canonical, H1/H2, JSON-LD) NO se escribe aquí:
 * el panel lo lee en vivo del HTML real para que nunca se desactualice.
 */
import { getProject, type Project } from "./projects";
import { getInsight, type Insight } from "./insights";
import { getService, type Service } from "./services";

export type Funnel = "Atracción" | "Consideración" | "Conversión" | "Retención" | "Marca";

export type PageBrief = {
  code: string;
  page: string;
  objective: string;
  audience: string[];
  insight: string;
  message: string;
  searchIntent: string;
  entities: string[];
  /** Esqueleto de la estrategia: cada capa responde a una pregunta del visitante. */
  layers: { layer: string; question: string; answer: string }[];
  cta: string;
  kpi: string;
  funnel: Funnel;
  tools: string[];
  skills: string[];
  status: "Implementado" | "Parcial" | "Planificado";
};

const CORE_TOOLS = ["Next.js · SSG", "React", "Tailwind CSS", "Motion", "JSON-LD", "Vercel"];

const briefs: Record<string, PageBrief> = {
  "/": {
    code: "BRIEF-HOME",
    page: "Inicio",
    objective: "Que un empresario entienda en segundos qué ofrece Nelson, qué problemas resuelve, cómo contratarlo, por qué su ecosistema propio de datos y tecnología es una ventaja, y cómo agendar una reunión.",
    audience: ["Empresarios y dueños de pymes", "Gerentes generales y comerciales", "Equipos de marketing sin dirección", "Reclutadores (secundario)"],
    insight: "Las empresas no siempre necesitan más informes o recomendaciones: necesitan a alguien que también lo haga. Y desconfían de quien promete sin mostrar.",
    message: "Tu empresa tiene desafíos. Yo tengo la estrategia, los datos y la tecnología. No solo te asesoro: también lo hago.",
    searchIntent: "Navegacional (marca personal) y comercial · «consultor de marketing digital Chile», «dirección de marketing externa», «inteligencia comercial B2B», «implementación de IA en empresas»",
    entities: ["Nelson González Rodríguez", "Consultoría de marketing digital", "Fractional CMO", "Inteligencia comercial B2B", "Inteligencia artificial", "BaseDeDatosChile", "Avizora", "Findatos"],
    layers: [
      { layer: "Captar", question: "¿Qué ofrece?", answer: "Hero con titular en A/B (EXP-003), eslogan fijo, retrato real, CTA de reunión y la franja de plataformas propias." },
      { layer: "Identificar", question: "¿Me sirve a mí?", answer: "Seis desafíos en palabras del empresario: enfoque, forma de trabajo, recursos y un proyecto propio como evidencia." },
      { layer: "Contratar", question: "¿Cómo lo contrato?", answer: "Tres modalidades con CTA directo y una salida para quien necesita orientación." },
      { layer: "Diferenciar", question: "¿Por qué él?", answer: "The Growth Engine: el ecosistema propio de datos conectado con IA, marketing y medición, más el simulador por industria." },
      { layer: "Probar", question: "¿Qué ha logrado?", answer: "Métricas con ficha de evidencia y nueve proyectos propios." },
      { layer: "Retener", question: "¿Y si aún no es momento?", answer: "Diagnóstico con IA, auditoría de visibilidad, activos de growth y suscripción con doble opt-in." },
      { layer: "Convertir", question: "¿Y ahora qué?", answer: "«¿Hacemos match?» con los tres pasos de la reunión y un único CTA." },
    ],
    cta: "Agenda una reunión conmigo → /agendar-reunion · secundario: diagnóstico con IA",
    kpi: "Clics en agendar reunión (métrica primaria de EXP-003), desafíos explorados, reuniones reservadas y profundidad de scroll",
    funnel: "Atracción",
    tools: [...CORE_TOOLS, "localStorage (A/B)", "dataLayer", "Cal.com"],
    skills: ["Posicionamiento", "Copywriting", "CRO", "UX/UI", "Dirección creativa", "Experimentación"],
    status: "Parcial",
  },
  "/servicios": {
    code: "BRIEF-SERVICES",
    page: "Servicios",
    objective: "Que una empresa identifique en segundos cuál de las tres formas de trabajo le sirve y pase a agendar con la modalidad ya elegida.",
    audience: ["Empresarios y dueños de pymes", "Gerentes generales y comerciales", "Equipos de marketing sin dirección"],
    insight: "Quien busca ayuda de marketing no siempre sabe qué contratar: necesita ver opciones claras y una salida si no sabe cuál elegir.",
    message: "Tres formas de trabajar juntos: dirigir tu marketing, construir una solución o decidir mejor antes de invertir.",
    searchIntent: "Comercial · «Fractional CMO Chile», «consultor de marketing digital Chile», «dirección de marketing externa»",
    entities: ["Nelson González Rodríguez", "Fractional CMO", "Dirección de marketing externa", "Consultoría de marketing digital", "Inteligencia artificial"],
    layers: [
      { layer: "Elegir", question: "¿Qué me sirve?", answer: "Tres tarjetas con resumen, lo que incluye y CTA con la modalidad preseleccionada." },
      { layer: "Orientar", question: "¿Y si no sé?", answer: "Salida explícita: «Necesito orientación»." },
      { layer: "Probar", question: "¿Por qué él?", answer: "Proyectos propios y cifras con evidencia, sin casos de clientes inventados." },
      { layer: "Resolver dudas", question: "¿Cuánto cuesta? ¿Cómo empezamos?", answer: "Preguntas frecuentes comerciales (FAQPage)." },
    ],
    cta: "Agendar con la modalidad elegida → /agendar-reunion?modalidad=…",
    kpi: "Clics a agendar desde servicios / visitas",
    funnel: "Consideración",
    tools: [...CORE_TOOLS, "schema.org Service + FAQPage"],
    skills: ["Diseño de oferta", "Copywriting", "CRO", "SEO"],
    status: "Implementado",
  },
  "/ecosistema-de-datos": {
    code: "BRIEF-ECOSYSTEM",
    page: "Ecosistema de datos",
    objective: "Que una empresa vea que la estrategia viene con datos, inteligencia comercial y tecnología propios para ejecutarla.",
    audience: ["Gerentes comerciales y de marketing B2B", "Empresarios que venden a otras empresas"],
    insight: "Muchas estrategias se quedan en el papel por falta de datos y herramientas para ejecutarlas.",
    message: "Otros consultores te ayudan a diseñar una estrategia. Yo también tengo la infraestructura para ejecutarla.",
    searchIntent: "Comercial · «inteligencia comercial B2B Chile», «base de datos de empresas Chile», «signal-based marketing»",
    entities: ["Nelson González Rodríguez", "BaseDeDatosChile", "Avizora", "Findatos", "Inteligencia comercial"],
    layers: [
      { layer: "Mostrar", question: "¿Qué tiene?", answer: "Tres plataformas reales con captura y cifras publicadas." },
      { layer: "Aplicar", question: "¿Cómo me sirve?", answer: "Demo de siete pasos por industria (ejemplo ficticio)." },
      { layer: "Tranquilizar", question: "¿Y los datos?", answer: "Uso responsable en cuatro líneas." },
    ],
    cta: "Agendar reunión → /agendar-reunion",
    kpi: "Clics a agendar desde el ecosistema / visitas",
    funnel: "Consideración",
    tools: [...CORE_TOOLS, "Capturas reales"],
    skills: ["Sales Intelligence", "Diseño de oferta", "Copywriting"],
    status: "Implementado",
  },
  "/diagnostico-ia": {
    code: "BRIEF-DIAGNOSIS",
    page: "Diagnóstico con IA",
    objective: "Que una empresa reciba valor concreto sobre su negocio antes de dejar sus datos y pase a agendar.",
    audience: ["Empresarios y dueños de pymes", "Gerentes que aún no saben qué necesitan"],
    insight: "Quien no sabe qué contratar no agenda: primero necesita ver su problema ordenado.",
    message: "Descubre qué podemos hacer por tu empresa.",
    searchIntent: "Comercial · «diagnóstico de marketing digital», «diagnóstico con IA para empresas»",
    entities: ["Nelson González Rodríguez", "Inteligencia artificial", "Diagnóstico de marketing"],
    layers: [
      { layer: "Preguntar", question: "¿Cuánto me va a tomar?", answer: "Preguntas cortas, una por una, sin pedir datos al inicio." },
      { layer: "Diagnosticar", question: "¿Qué gano?", answer: "Desafío, tres oportunidades, acciones y forma de trabajo sugerida." },
      { layer: "Convertir", question: "¿Y ahora?", answer: "CTA de agendar con la modalidad elegida; envío opcional a Nelson." },
    ],
    cta: "Agendar reunión → /agendar-reunion?modalidad=…",
    kpi: "Diagnósticos completados / iniciados · reuniones desde el diagnóstico",
    funnel: "Consideración",
    tools: [...CORE_TOOLS, "Gemini", "Neon Postgres", "Resend"],
    skills: ["IA aplicada", "Lead qualification", "CRO"],
    status: "Implementado",
  },
  "/auditoria-visibilidad-ia": {
    code: "BRIEF-GEO",
    page: "Auditoría de visibilidad en IA",
    objective: "Atraer a gerentes preocupados por la IA con una herramienta gratuita y llevarlos a contratar la implementación.",
    audience: ["Gerentes de marketing y dueños de pymes", "Equipos que ven caer su tráfico orgánico"],
    insight: "Saben que la IA les quita visitas, pero no tienen cómo medirlo.",
    message: "¿Te recomienda la IA cuando tus clientes preguntan?",
    searchIntent: "Informacional y comercial · «cómo aparecer en ChatGPT», «auditoría GEO», «LLMO», «visibilidad en IA»",
    entities: ["Nelson González Rodríguez", "GEO", "LLMO", "ChatGPT", "Gemini", "Perplexity", "SEO"],
    layers: [
      { layer: "Medir", question: "¿Me está viendo la IA?", answer: "Chequeos técnicos reales y preguntas reales a una IA con búsqueda web." },
      { layer: "Resolver", question: "¿Qué hago?", answer: "Solución por chequeo y por plataforma, plan de contenidos y menciones." },
      { layer: "Convertir", question: "¿Quién lo hace?", answer: "CTA para implementarlo con Nelson; envío opcional de la auditoría." },
    ],
    cta: "Agendar reunión → /agendar-reunion?modalidad=proyecto",
    kpi: "Auditorías completadas / iniciadas · reuniones desde la auditoría",
    funnel: "Consideración",
    tools: [...CORE_TOOLS, "ChatGPT con búsqueda web", "Gemini con Google Search", "Neon Postgres", "Resend"],
    skills: ["SEO técnico", "GEO / LLMO", "Arquitectura de contenidos"],
    status: "Implementado",
  },
  "/activos-growth": {
    code: "BRIEF-GROWTH",
    page: "Activos digitales de growth",
    objective: "Demostrar creatividad aplicada a la captación con activos publicados y llevar a diseñar uno a medida.",
    audience: ["Dueños de pymes y startups", "Gerentes de marketing que dependen de la publicidad pagada"],
    insight: "Saben que necesitan algo más que anuncios, pero no imaginan qué herramienta o experiencia podría captar en su rubro.",
    message: "Herramientas, experiencias y datos que atraen clientes.",
    searchIntent: "Informacional y de inspiración · «ejemplos de lead magnets», «herramientas gratuitas para captar clientes», «marketing de experiencias»",
    entities: ["Nelson González Rodríguez", "Growth marketing", "Lead magnet", "SinAdicciones", "Avizora", "BaseDeDatosChile", "Findatos"],
    layers: [
      { layer: "Inspirar", question: "¿Qué se puede hacer?", answer: "Presentación de seis principios con ejemplos reales." },
      { layer: "Demostrar", question: "¿Funciona de verdad?", answer: "19 activos publicados: dolor, mecánica, objetivo y por qué funciona, con captura." },
      { layer: "Convertir", question: "¿Y para mi negocio?", answer: "CTA para diseñar un activo; la auditoría de visibilidad en IA como prueba inmediata." },
    ],
    cta: "Agendar reunión → /agendar-reunion?modalidad=proyecto",
    kpi: "Activos abiertos por sesión · reuniones desde la vitrina",
    funnel: "Consideración",
    tools: [...CORE_TOOLS, "IntersectionObserver"],
    skills: ["Growth marketing", "Lead magnets", "Storytelling"],
    status: "Implementado",
  },
  "/agendar-reunion": {
    code: "BRIEF-MEETING",
    page: "Agendar reunión",
    objective: "Que quien ya está interesado reserve una reunión en menos de un minuto, sin correos de ida y vuelta.",
    audience: ["Empresarios", "Gerentes", "Equipos de marketing"],
    insight: "El interés se enfría rápido: cada paso entre «me interesa» y una fecha en el calendario pierde reuniones.",
    message: "Conversemos sobre tu próximo desafío: 30 minutos, sin presentación de venta genérica.",
    searchIntent: "Transaccional · agendar reunión con Nelson González",
    entities: ["Nelson González Rodríguez", "Cal.com", "Reunión de diagnóstico"],
    layers: [
      { layer: "Reservar", question: "¿Cuándo podemos hablar?", answer: "Calendario de Cal.com embebido, cargado solo al pedirlo." },
      { layer: "Confiar", question: "¿Qué pasa después?", answer: "Cuatro pasos explícitos: horario, contexto, conversación y próximos pasos." },
      { layer: "Alternativas", question: "¿Y si no estoy listo?", answer: "Asistente con IA o correo directo." },
    ],
    cta: "Ver horarios disponibles",
    kpi: "Reuniones reservadas / clics en agendar",
    funnel: "Conversión",
    tools: [...CORE_TOOLS, "Cal.com (embed)"],
    skills: ["CRO", "UX", "Marketing automation"],
    status: "Parcial",
  },
  "/proyectos": {
    code: "BRIEF-PROJECTS",
    page: "Proyectos",
    objective: "Demostrar que Nelson construye negocios digitales completos, no solo campañas.",
    audience: ["Reclutadores", "Gerencias", "Socios potenciales"],
    insight: "La credibilidad de un marketer crece cuando ha tenido que vender su propio producto.",
    message: "Nueve proyectos, un patrón: detectar una necesidad, construir el producto y conseguir la demanda.",
    searchIntent: "Informacional · «proyectos de Nelson González», nombres de cada proyecto",
    entities: ["Avizora", "SinAdicciones", "BaseDeDatosChile", "Analizatext", "Bórrame", "PlanSobrio"],
    layers: [
      { layer: "Ordenar", question: "¿Qué ha construido?", answer: "Índice con insignias primero y estado real de cada proyecto." },
      { layer: "Probar", question: "¿Es real?", answer: "Cada ficha con dominio, estado, rol y capturas reales." },
      { layer: "Profundizar", question: "¿Cómo lo hizo?", answer: "Un caso de estudio indexable por proyecto." },
    ],
    cta: "Abrir un caso de estudio",
    kpi: "Vistas de proyecto por sesión",
    funnel: "Consideración",
    tools: [...CORE_TOOLS, "CollectionPage (schema)"],
    skills: ["Product Development", "Storytelling", "Arquitectura de información", "SEO"],
    status: "Implementado",
  },
  "/trayectoria": {
    code: "BRIEF-TIMELINE",
    page: "Trayectoria",
    objective: "Mostrar una carrera coherente: cada etapa suma una capacidad que hoy se combina.",
    audience: ["Reclutadores", "Headhunters"],
    insight: "Una trayectoria no lineal se lee como dispersión si nadie explica el hilo conductor.",
    message: "Del inbound marketing antes de la IA a productos construidos con IA: la misma obsesión por la demanda.",
    searchIntent: "Informacional · experiencia y carrera de Nelson González",
    entities: ["Nelson González Rodríguez", "INACAP", "Inbound marketing", "TuCumpleañosFeliz"],
    layers: [
      { layer: "Contexto", question: "¿De dónde viene?", answer: "Capítulos cronológicos con un aprendizaje por etapa." },
      { layer: "Hilo", question: "¿Qué conecta todo?", answer: "Cada capítulo enlaza a los proyectos que lo prueban." },
    ],
    cta: "Ver proyectos de cada etapa",
    kpi: "Clics a proyectos desde la línea de tiempo",
    funnel: "Consideración",
    tools: [...CORE_TOOLS],
    skills: ["Storytelling", "Marca personal"],
    status: "Implementado",
  },
  "/sobre-mi": {
    code: "BRIEF-ABOUT",
    page: "Sobre mí",
    objective: "Responder las preguntas que haría un reclutador y que una IA pueda citarlas textualmente.",
    audience: ["Reclutadores", "Buscadores con IA (ChatGPT, Perplexity, Google)"],
    insight: "Las IA responden con frases autocontenidas y verificables; las preguntas frecuentes son su formato natural.",
    message: "Quién es Nelson, qué resultados reporta y qué busca, dicho con precisión y con fuentes.",
    searchIntent: "Informacional · «quién es Nelson González Rodríguez»",
    entities: ["Nelson González Rodríguez", "Marketing digital", "Chile"],
    layers: [
      { layer: "Responder", question: "¿Qué necesito saber?", answer: "Preguntas frecuentes con respuestas citables." },
      { layer: "Probar", question: "¿Con qué evidencia?", answer: "Las métricas con su estado de verificación y las certificaciones." },
      { layer: "Humanizar", question: "¿Quién es la persona?", answer: "Historia personal: reinventarse también es una competencia." },
    ],
    cta: "Conversemos → /contacto",
    kpi: "Aperturas de fichas de evidencia",
    funnel: "Consideración",
    tools: [...CORE_TOOLS, "FAQPage (schema)", "ProfilePage (schema)"],
    skills: ["GEO", "SEO", "Copywriting", "Transparencia de datos"],
    status: "Implementado",
  },
  "/skills": {
    code: "BRIEF-SKILLS",
    page: "Skills",
    objective: "Separar competencias de herramientas y mostrar dónde se aplicó cada una.",
    audience: ["Reclutadores", "Equipos técnicos"],
    insight: "Una lista de logos no dice nada; una habilidad conectada a un proyecto sí.",
    message: "Competencias por área, con herramientas como medio y proyectos como prueba.",
    searchIntent: "Informacional · habilidades de marketing digital, growth, IA",
    entities: ["Growth Marketing", "SEO", "Automatización", "IA aplicada"],
    layers: [
      { layer: "Agrupar", question: "¿En qué es fuerte?", answer: "Áreas de competencia." },
      { layer: "Conectar", question: "¿Dónde lo usó?", answer: "Herramientas filtrables por área y nivel autoevaluado." },
    ],
    cta: "Explorar por área",
    kpi: "Interacciones con el explorador",
    funnel: "Consideración",
    tools: [...CORE_TOOLS, "simple-icons"],
    skills: ["Arquitectura de información", "UX/UI"],
    status: "Implementado",
  },
  "/liderazgo": {
    code: "BRIEF-LEAD",
    page: "Liderazgo",
    objective: "Demostrar capacidad de liderar personas para un rol de jefatura o subgerencia.",
    audience: ["Gerencias", "Recursos humanos"],
    insight: "En un cargo de dirección se contrata criterio y forma de liderar, no solo ejecución.",
    message: "Liderar personas, no solamente proyectos, y un plan concreto para los primeros 90 días.",
    searchIntent: "Informacional · liderazgo en marketing digital",
    entities: ["Liderazgo", "Gestión de equipos", "Plan de 90 días"],
    layers: [
      { layer: "Principios", question: "¿Cómo lidera?", answer: "Pilares de liderazgo y tamaño de los equipos liderados." },
      { layer: "Plan", question: "¿Qué haría en mi empresa?", answer: "Plan de 90 días: entender, potenciar y ejecutar." },
    ],
    cta: "Agendar una conversación",
    kpi: "Clics al CTA tras el plan de 90 días",
    funnel: "Conversión",
    tools: [...CORE_TOOLS],
    skills: ["Liderazgo", "Gestión de equipos", "Planificación estratégica"],
    status: "Implementado",
  },
  "/contacto": {
    code: "BRIEF-CONTACT",
    page: "Contacto",
    objective: "Convertir el interés en una conversación con la menor fricción posible.",
    audience: ["Empresarios", "Gerentes", "Reclutadores (secundario)"],
    insight: "Cada paso extra entre «me interesa» y «hablemos» pierde oportunidades.",
    message: "30 minutos para conocer tu desafío.",
    searchIntent: "Transaccional · contactar a Nelson González",
    entities: ["Nelson González Rodríguez", "LinkedIn"],
    layers: [
      { layer: "Elegir", question: "¿Cómo lo contacto?", answer: "Agendar, escribir o LinkedIn: tres caminos claros." },
      { layer: "Orientar", question: "¿Y si no sé qué necesito?", answer: "El diagnóstico con IA ayuda a ordenar el desafío." },
      { layer: "Secundario", question: "¿Y para una incorporación?", answer: "Oportunidades profesionales, separadas y discretas." },
    ],
    cta: "Agendar reunión / escribir",
    kpi: "Clics de contacto por visita",
    funnel: "Conversión",
    tools: [...CORE_TOOLS, "Agendamiento (Fase 4)"],
    skills: ["CRO", "UX writing"],
    status: "Parcial",
  },
  "/lab": {
    code: "BRIEF-LAB",
    page: "Laboratorio",
    objective: "Dejar que el visitante pruebe cómo piensa Nelson, en vez de leerlo.",
    audience: ["Reclutadores", "Gerencias", "Marketers"],
    insight: "Una demostración interactiva se recuerda más que una lista de logros.",
    message: "El marketing como sistema: cada pieza se puede tocar y medir.",
    searchIntent: "Informacional · laboratorio de marketing, ecosistema de marketing digital",
    entities: ["Growth Marketing", "Funnel", "Automatización", "Lead Scoring", "Avizora"],
    layers: [
      { layer: "Mapear", question: "¿Cómo encaja todo?", answer: "Mapa del ecosistema: adquisición, captación, automatización y conversión." },
      { layer: "Experimentar", question: "¿Puedo probarlo?", answer: "Módulos interactivos con demostraciones etiquetadas." },
      { layer: "Separar", question: "¿Qué es real?", answer: "Cada módulo declara si es demostración, real o planificado." },
    ],
    cta: "Probar «De una señal a una oportunidad»",
    kpi: "Módulos explorados por sesión",
    funnel: "Consideración",
    tools: [...CORE_TOOLS, "SVG animado"],
    skills: ["Growth Marketing", "Pensamiento sistémico", "UX/UI"],
    status: "Parcial",
  },
  "/lab/inteligencia-comercial": {
    code: "BRIEF-LAB-SIGNAL",
    page: "De una señal a una oportunidad",
    objective: "Mostrar la lógica de Avizora: un acontecimiento público convertido en una hipótesis comercial.",
    audience: ["Gerencias comerciales", "Equipos de ventas B2B"],
    insight: "Los equipos de venta no necesitan más datos, necesitan saber por qué llamar hoy.",
    message: "Cada señal es una razón para conversar, si sabes leerla.",
    searchIntent: "Informacional · inteligencia comercial, señales de compra B2B",
    entities: ["Inteligencia comercial", "Señales de compra", "Prospección B2B", "Avizora"],
    layers: [
      { layer: "Elegir", question: "¿Qué vendo?", answer: "El visitante elige una industria." },
      { layer: "Detectar", question: "¿Qué pasó?", answer: "Una señal ficticia, como las que detecta Avizora." },
      { layer: "Interpretar", question: "¿Qué significa para mí?", answer: "Hipótesis comercial, ángulo de contacto y prioridad." },
    ],
    cta: "Ver el caso Avizora",
    kpi: "Señales exploradas por sesión",
    funnel: "Consideración",
    tools: [...CORE_TOOLS],
    skills: ["Sales Intelligence", "Segmentación", "ABM", "Copywriting comercial"],
    status: "Implementado",
  },
  "/lab/automatizacion": {
    code: "BRIEF-LAB-AUTO",
    page: "Automatización de marketing en vivo",
    objective: "Que el visitante experimente una automatización real en vez de leer que Nelson sabe hacerlas.",
    audience: ["Gerencias de marketing", "Equipos de CRM y lifecycle", "Dueños de empresas"],
    insight: "Todos dicen saber de automatización; casi nadie deja que la pruebes.",
    message: "Cada correo explica por qué te llegó: la automatización se demuestra a sí misma.",
    searchIntent: "Informacional · marketing automation, doble opt-in, carrito abandonado",
    entities: ["Marketing automation", "Email marketing", "Doble opt-in", "Carrito abandonado", "Resend"],
    layers: [
      { layer: "Captar", question: "¿Por qué me suscribiría?", answer: "La experiencia es el contenido: tres correos que muestran su propia lógica." },
      { layer: "Personalizar", question: "¿Me hablará a mí?", answer: "Los intereses elegidos deciden el contenido (002) y el caso (004)." },
      { layer: "Recuperar", question: "¿Y si no termino?", answer: "Si contaste tu proyecto y no elegiste horario, con permiso, un único recordatorio de «carrito abandonado» a las 24 h." },
      { layer: "Detener", question: "¿Cuándo para?", answer: "Al convertir, al darse de baja o ante un rebote. Máximo un correo cada 20 h." },
    ],
    cta: "Unirme al experimento",
    kpi: "Tasa de confirmación y reuniones solicitadas",
    funnel: "Conversión",
    tools: [...CORE_TOOLS, "Route Handlers", "Neon Postgres", "Resend", "Vercel Cron"],
    skills: ["Marketing automation", "Email marketing", "Lifecycle marketing", "CRO", "Privacidad por diseño"],
    status: "Parcial",
  },
  "/entrevista": {
    code: "BRIEF-BOOK",
    page: "Solicitar una entrevista",
    objective: "Convertir interés en una conversación con el contexto necesario para prepararla.",
    audience: ["Reclutadores", "Headhunters", "Gerencias"],
    insight: "Un formulario largo asusta; uno en dos pasos compromete primero y pregunta después.",
    message: "30 minutos para conocer tu desafío.",
    searchIntent: "Transaccional · no indexada (noindex, follow)",
    entities: ["Nelson González Rodríguez", "Entrevista"],
    layers: [
      { layer: "Comprometer", question: "¿Quién eres?", answer: "Nombre, correo, empresa y cargo." },
      { layer: "Contexto", question: "¿Qué buscan?", answer: "Disponibilidad y desafío. Completar detiene los correos pendientes." },
      { layer: "Responder", question: "¿Y ahora?", answer: "Confirmación automática al candidato y aviso inmediato a Nelson." },
    ],
    cta: "Enviar solicitud",
    kpi: "Solicitudes completadas / iniciadas",
    funnel: "Conversión",
    tools: [...CORE_TOOLS, "Route Handlers", "Neon Postgres", "Resend"],
    skills: ["CRO", "Marketing automation", "Speed to lead"],
    status: "Parcial",
  },
  "/insights": {
    code: "BRIEF-INSIGHTS",
    page: "Insights",
    objective: "Construir autoridad temática (E-E-A-T) con artículos propios que respondan preguntas reales.",
    audience: ["Gerencias de marketing", "Reclutadores", "Buscadores con IA"],
    insight: "El SEO y el GEO se ganan con profundidad temática y respuestas citables, no con una carta de presentación.",
    message: "Preguntas reales, respuestas directas y la evidencia de proyectos propios.",
    searchIntent: "Informacional · growth, SEO/GEO, IA aplicada y sales intelligence en Chile",
    entities: ["Inbound marketing", "Growth", "GEO", "Sales intelligence", "IA aplicada"],
    layers: [
      { layer: "Atraer", question: "¿Qué pregunta resuelve?", answer: "Título en forma de pregunta y respuesta en el primer párrafo." },
      { layer: "Probar", question: "¿Con qué evidencia?", answer: "Cada artículo cita fichas del sitio o fuentes externas." },
      { layer: "Convertir", question: "¿Y después?", answer: "Casos relacionados y una reunión para conversar el proyecto." },
    ],
    cta: "Leer · Conversemos",
    kpi: "Tráfico orgánico a artículos y citas en IA",
    funnel: "Atracción",
    tools: [...CORE_TOOLS, "Blog + BlogPosting (JSON-LD)", "Markdown para agentes", "Sitemap"],
    skills: ["Content marketing", "SEO", "GEO"],
    status: "Parcial",
  },
  "/lab/resultados": {
    code: "BRIEF-LAB-RESULTS",
    page: "Resultados en vivo",
    objective: "Demostrar criterio analítico publicando datos reales con su incertidumbre.",
    audience: ["Gerencias de marketing", "Equipos de growth y analítica", "Reclutadores"],
    insight: "Cualquiera muestra un porcentaje; pocos muestran cuándo todavía no se puede concluir nada.",
    message: "Resultados sin maquillaje: no hay ganador hasta que la estadística lo permite.",
    searchIntent: "Informacional · resultados A/B testing, significancia estadística",
    entities: ["A/B testing", "Significancia estadística", "Analítica web", "Consentimiento"],
    layers: [
      { layer: "Medir", question: "¿Qué se mide?", answer: "Eventos anónimos, solo con consentimiento." },
      { layer: "Decidir", question: "¿Quién gana?", answer: "Regla fijada antes: muestra mínima por variante y p < 0,05." },
      { layer: "Conectar", question: "¿Y el negocio?", answer: "Funnel de la automatización: suscripción, confirmación, reunión y recuperación." },
    ],
    cta: "Ver el experimento en la portada",
    kpi: "Visitas al panel y tiempo en página",
    funnel: "Consideración",
    tools: [...CORE_TOOLS, "Neon Postgres", "ISR (10 min)", "Prueba z de dos proporciones"],
    skills: ["A/B testing", "Estadística aplicada", "Analítica", "Data storytelling"],
    status: "Implementado",
  },
  "/privacidad": {
    code: "BRIEF-PRIVACY",
    page: "Privacidad",
    objective: "Explicar qué se mide y qué no, sin letra chica.",
    audience: ["Visitantes"],
    insight: "Un sitio de marketing que mide todo tiene que ser el más transparente.",
    message: "Sin tu permiso no se mide nada; con él, solo eventos anónimos. Lo que entregas en un formulario se usa solo para eso.",
    searchIntent: "Informacional · política de privacidad",
    entities: ["Privacidad", "Consentimiento"],
    layers: [{ layer: "Informar", question: "¿Qué saben de mí?", answer: "Lista concreta de lo que se guarda y dónde." }],
    cta: "—",
    kpi: "—",
    funnel: "Retención",
    tools: [...CORE_TOOLS],
    skills: ["Privacidad por diseño"],
    status: "Implementado",
  },
};

const projectBrief = (p: Project): PageBrief => ({
  code: `BRIEF-${p.slug.toUpperCase()}`,
  page: p.name,
  objective: p.tier === "insignia" ? `Usar ${p.name} como prueba central de capacidad: problema, producto y demanda.` : `Mostrar qué aportó ${p.name} a la trayectoria de Nelson.`,
  audience: ["Reclutadores", "Gerencias", "Buscadores con IA"],
  insight: p.problem.startsWith("Pendiente") ? "Pendiente de documentar." : p.problem,
  message: p.headline,
  searchIntent: `Navegacional e informacional · «${p.name}», «${p.domain}»`,
  entities: [p.name, p.domain, "Nelson González Rodríguez", ...p.skills.slice(0, 2)],
  layers: [
    { layer: "Problema", question: "¿Qué resolvía?", answer: p.problem },
    { layer: "Solución", question: "¿Qué se construyó?", answer: p.solution },
    { layer: "Aporte", question: "¿Qué hizo Nelson?", answer: p.contribution.length ? p.contribution.join(" · ") : "Pendiente de documentar." },
    { layer: "Prueba", question: "¿Qué lo respalda?", answer: [p.screenshot && "captura real", p.reels?.length && `${p.reels.length} video(s) propios`, p.videos?.length && "archivo en YouTube", p.socials?.length && "redes oficiales", (p.reportedResults.length || p.publishedFacts.length) && "cifras con fuente"].filter(Boolean).join(" · ") || "Pendiente" },
  ],
  cta: p.status === "activo" ? `Visitar ${p.domain}` : "Ver otros proyectos",
  kpi: "Tiempo en el caso y clics a otros proyectos",
  funnel: "Consideración",
  tools: [...CORE_TOOLS, "WebPage + " + (p.slug === "avizora" || p.slug === "analizatext" || p.slug === "borrame" ? "SoftwareApplication" : "Organization")],
  skills: p.skills,
  status: "Implementado",
});

const insightBrief = (i: Insight): PageBrief => ({
  code: `BRIEF-INSIGHT-${i.slug.toUpperCase().slice(0, 24)}`,
  page: i.question,
  objective: "Responder una pregunta real de negocio y ser la fuente que citan buscadores y asistentes con IA.",
  audience: ["Gerencias de marketing", "Equipos de growth", "Buscadores con IA"],
  insight: "Las IAs citan respuestas directas con fuente, no textos de opinión sin evidencia.",
  message: i.answer || "Respuesta pendiente.",
  searchIntent: `Informacional · «${i.question}»`,
  entities: [i.topic, "Nelson González Rodríguez", ...i.relatedProjects],
  layers: [
    { layer: "Responder", question: i.question, answer: "Respuesta completa en el primer párrafo (30–90 palabras)." },
    { layer: "Profundizar", question: "¿Por qué y cómo?", answer: `${i.sections.length} secciones tituladas como preguntas.` },
    { layer: "Probar", question: "¿Qué lo respalda?", answer: i.evidence.length ? `${i.evidence.length} fuente(s) citadas` : "Pendiente de fuentes" },
  ],
  cta: "Conversemos",
  kpi: "Clics desde búsqueda y citas en IA",
  funnel: "Atracción",
  tools: [...CORE_TOOLS, "BlogPosting (JSON-LD)", "Markdown para agentes"],
  skills: ["SEO", "GEO", "Content marketing"],
  status: i.status === "publicado" ? "Implementado" : "Planificado",
});

export function getBrief(path: string): PageBrief | null {
  const clean = path.replace(/\/$/, "") || "/";
  if (briefs[clean]) return briefs[clean];
  const ins = clean.match(/^\/insights\/([^/]+)$/);
  if (ins) {
    const i = getInsight(ins[1]);
    if (i) return insightBrief(i);
  }
  const sv = clean.match(/^\/servicios\/([^/]+)$/);
  if (sv) {
    const s = getService(sv[1]);
    if (s) return serviceBrief(s);
  }
  const m = clean.match(/^\/proyectos\/([^/]+)$/);
  if (m) {
    const p = getProject(m[1]);
    if (p) return projectBrief(p);
  }
  return null;
}

function serviceBrief(s: Service): PageBrief {
  return {
    code: `BRIEF-SERV-${s.modality.toUpperCase()}`,
    page: `Servicio · ${s.name}`,
    objective: `Que la empresa entienda qué incluye «${s.name}», se reconozca en las señales y agende con la modalidad ya elegida.`,
    audience: s.forWho,
    insight: s.signals[0],
    message: s.headline,
    searchIntent: `Comercial · «${s.alias ?? s.name} Chile»`,
    entities: ["Nelson González Rodríguez", s.name, ...(s.alias ? [s.alias] : [])],
    layers: [
      { layer: "Reconocerse", question: "¿Es para mí?", answer: "Para quién es y señales de que lo necesitas." },
      { layer: "Entender", question: "¿Qué recibo?", answer: "Incluye, entregables, pasos, qué no incluye y una invitación a conversar el presupuesto." },
      { layer: "Probar", question: "¿Lo ha hecho?", answer: "Proyectos propios relacionados y métricas con ficha de evidencia." },
      { layer: "Convertir", question: "¿Cómo sigo?", answer: "CTA al formulario con la modalidad preseleccionada." },
    ],
    cta: `Agenda una reunión → /agendar-reunion?modalidad=${s.modality}`,
    kpi: "Clics a agendar / visitas del servicio",
    funnel: "Consideración",
    tools: [...CORE_TOOLS, "schema.org Service"],
    skills: ["Diseño de oferta", "Copywriting", "CRO", "SEO"],
    status: "Implementado",
  };
}
