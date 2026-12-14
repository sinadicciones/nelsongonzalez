/**
 * Laboratorio de marketing. Cada pieza declara si es real, demostración o planificada:
 * el laboratorio separa siempre las demostraciones de los resultados reales.
 */

/** «En prueba»: construido e integrado, pendiente de validarse con envíos reales en producción. */
export type LabStatus = "Real" | "En prueba" | "Demo" | "Planificado";

/* ───────── Mapa del ecosistema ───────── */

export type Stage = "adquisicion" | "captacion" | "automatizacion" | "conversion";

export const stages: { id: Stage; label: string; question: string }[] = [
  { id: "adquisicion", label: "Adquisición", question: "¿Cómo me encuentran?" },
  { id: "captacion", label: "Captación", question: "¿Cómo se quedan?" },
  { id: "automatizacion", label: "Automatización", question: "¿Cómo escala sin perder el trato?" },
  { id: "conversion", label: "Conversión", question: "¿Cómo se vuelve ingreso?" },
];

export type EcoNode = {
  id: string;
  stage: Stage;
  label: string;
  what: string;
  /** Dónde lo aplicó Nelson (enlaces a proyectos). */
  applied: { label: string; href: string }[];
  /** Estado en este sitio. */
  here: { status: LabStatus; note: string };
  links: string[];
};

export const ecosystem: EcoNode[] = [
  // Adquisición
  { id: "seo", stage: "adquisicion", label: "SEO", what: "Tráfico orgánico desde Google con páginas que responden búsquedas concretas.", applied: [{ label: "Avizora", href: "/proyectos/avizora" }, { label: "Findatos", href: "/proyectos/findatos" }, { label: "SinAdicciones", href: "/proyectos/sinadicciones" }], here: { status: "Real", note: "HTML estático, metadatos por URL, sitemap y datos estructurados. Míralo en el X-Ray › SEO en vivo." }, links: ["landing", "registro"] },
  { id: "geo", stage: "adquisicion", label: "GEO", what: "Ser citado por buscadores con IA: entidades claras, respuestas autocontenidas y fuentes.", applied: [{ label: "Este sitio", href: "/sobre-mi" }], here: { status: "Real", note: "Person, ProfilePage, FAQPage y sameAs; acceso permitido a buscadores con IA." }, links: ["landing"] },
  { id: "contenido", stage: "adquisicion", label: "Contenido y redes", what: "Comunidad orgánica con formatos nativos de cada red.", applied: [{ label: "SinAdicciones", href: "/proyectos/sinadicciones" }, { label: "Analizatext", href: "/proyectos/analizatext" }, { label: "Bórrame", href: "/proyectos/borrame" }], here: { status: "Real", note: "Videos propios en cada caso de estudio." }, links: ["registro", "landing"] },
  { id: "paid", stage: "adquisicion", label: "Paid media", what: "Inversión publicitaria con segmentación y optimización por conversión.", applied: [{ label: "Presupuestos gestionados", href: "/sobre-mi#metricas" }], here: { status: "Planificado", note: "Este sitio no invierte en publicidad." }, links: ["landing"] },
  { id: "senales", stage: "adquisicion", label: "Señales B2B", what: "Detectar acontecimientos públicos que abren una conversación comercial.", applied: [{ label: "Avizora", href: "/proyectos/avizora" }], here: { status: "Demo", note: "Pruébalo en «De una señal a una oportunidad»." }, links: ["scoring", "segmentacion"] },
  { id: "estudios", stage: "adquisicion", label: "Estudios propios", what: "Datos que nadie más tiene: atraen enlaces, prensa y citas de los buscadores con IA.", applied: [{ label: "SinAdicciones · estudio en vivo", href: "/activos-growth#activo-estudio-reto" }, { label: "Findatos · estudio de mercado", href: "/activos-growth#activo-estudio-mercado" }], here: { status: "Planificado", note: "Este sitio aún no publica un estudio propio. Ejemplos en la vitrina de activos de growth." }, links: ["geo", "herramientas"] },
  // Captación
  { id: "herramientas", stage: "captacion", label: "Herramientas gratis", what: "Lead magnets útiles: herramientas, scans y experiencias que resuelven algo en segundos y abren la relación.", applied: [{ label: "Vitrina de 19 activos", href: "/activos-growth" }, { label: "Avizora", href: "/proyectos/avizora" }, { label: "Bórrame", href: "/proyectos/borrame" }, { label: "SinAdicciones", href: "/proyectos/sinadicciones" }], here: { status: "En prueba", note: "Auditoría de visibilidad en IA y diagnóstico con IA, con eventos medidos de punta a punta." }, links: ["registro", "email", "agenda"] },
  { id: "landing", stage: "captacion", label: "Landing y CRO", what: "Páginas con un objetivo, una propuesta y un CTA, mejoradas con experimentos.", applied: [{ label: "PlanSobrio", href: "/proyectos/plansobrio" }, { label: "Este sitio · EXP-003", href: "/#exp-003" }], here: { status: "Real", note: "EXP-003 asigna variantes del titular del home y publica sus resultados en vivo en /lab/resultados (EXP-002 y EXP-001 quedaron archivados)." }, links: ["registro", "formularios"] },
  { id: "registro", stage: "captacion", label: "Registro y suscripción", what: "Convertir visitas anónimas en una relación: cuenta gratis, newsletter o reto.", applied: [{ label: "SinAdicciones", href: "/proyectos/sinadicciones" }, { label: "TuCumpleañosFeliz", href: "/proyectos/tucumpleanosfeliz" }, { label: "PlanSobrio", href: "/proyectos/plansobrio" }], here: { status: "Real", note: "Suscripción con doble opt-in, verificada en producción. En la portada y en /lab/automatizacion." }, links: ["email", "segmentacion"] },
  { id: "formularios", stage: "captacion", label: "Formularios", what: "Capturar el contexto mínimo para responder bien, sin fricción.", applied: [], here: { status: "En prueba", note: "Formulario previo a la reunión en tres pasos, con un recordatorio opcional si no se elige horario." }, links: ["scoring", "email"] },
  // Automatización
  { id: "segmentacion", stage: "automatizacion", label: "Segmentación", what: "Agrupar por necesidad, no solo por datos demográficos.", applied: [{ label: "Avizora", href: "/proyectos/avizora" }, { label: "BaseDeDatosChile", href: "/proyectos/basededatoschile" }], here: { status: "Demo", note: "La demo de Avizora reinterpreta una señal según lo que vendes." }, links: ["email", "ventas"] },
  { id: "scoring", stage: "automatizacion", label: "Lead scoring", what: "Priorizar a quién llamar hoy combinando señales.", applied: [{ label: "Avizora", href: "/proyectos/avizora" }], here: { status: "Demo", note: "Modelo ilustrativo en el caso Avizora." }, links: ["ventas", "agenda"] },
  { id: "email", stage: "automatizacion", label: "Email y flujos", what: "Secuencias que responden a lo que hace cada persona, no solo a aperturas.", applied: [{ label: "SinAdicciones · suscriptores", href: "/proyectos/sinadicciones" }, { label: "Este sitio · flujos", href: "/lab/automatizacion" }], here: { status: "En prueba", note: "Flujos reales con Resend y un simulador en /lab/automatizacion." }, links: ["ventas", "ecommerce", "agenda"] },
  // Conversión
  { id: "ecommerce", stage: "conversion", label: "Ecommerce", what: "Venta en línea con pago inmediato y entrega automática.", applied: [{ label: "BaseDeDatosChile", href: "/proyectos/basededatoschile" }], here: { status: "Planificado", note: "Este sitio no vende." }, links: [] },
  { id: "saas", stage: "conversion", label: "SaaS por suscripción", what: "Plan gratis para probar y planes pagados para crecer.", applied: [{ label: "Avizora", href: "/proyectos/avizora" }], here: { status: "Planificado", note: "Este sitio no vende." }, links: [] },
  { id: "ventas", stage: "conversion", label: "Venta consultiva", what: "Conversación comercial preparada con contexto y una razón para llamar.", applied: [{ label: "Avizora", href: "/proyectos/avizora" }, { label: "TuCumpleañosFeliz", href: "/proyectos/tucumpleanosfeliz" }], here: { status: "Demo", note: "Ángulos de contacto en «De una señal a una oportunidad»." }, links: [] },
  { id: "agenda", stage: "conversion", label: "Agendamiento", what: "Que «me interesa» se convierta en una reunión sin ida y vuelta de correos.", applied: [{ label: "Agendar reunión", href: "/agendar-reunion" }, { label: "Solicitar entrevista", href: "/entrevista" }], here: { status: "En prueba", note: "Calendario de Cal.com embebido bajo demanda en /agendar-reunion; la confirmación y los recordatorios los envía Cal.com." }, links: [] },
];

/* ───────── Módulos del laboratorio ───────── */

export const labModules: { id: string; label: string; what: string; status: LabStatus; phase?: string; href?: string; cta?: string }[] = [
  { id: "senal", label: "De una señal a una oportunidad", what: "Elige una industria y convierte acontecimientos en hipótesis comerciales.", status: "Demo", href: "/lab/inteligencia-comercial", cta: "Probar" },
  { id: "ab", label: "A/B Testing", what: "EXP-003 asigna una variante del titular del home a cada visitante, lo declara y publica el resultado con su prueba estadística.", status: "Real", href: "/lab/resultados#exp-003", cta: "Ver resultados" },
  { id: "seo", label: "SEO", what: "Cada página expone su SEO real en el Marketing X-Ray.", status: "Real", href: "/sobre-mi", cta: "Abrir con X-Ray" },
  { id: "geo", label: "GEO", what: "Respuestas citables y entidades conectadas para buscadores con IA.", status: "Real", href: "/sobre-mi", cta: "Ver preguntas" },
  { id: "scoring", label: "Lead Scoring", what: "Cómo varias señales ayudan a priorizar a quién contactar.", status: "Demo", href: "/proyectos/avizora", cta: "Probar en Avizora" },
  { id: "sales", label: "Sales Intelligence", what: "Una misma señal, distintas oportunidades según lo que vendes.", status: "Demo", href: "/proyectos/avizora", cta: "Probar en Avizora" },
  { id: "funnel", label: "Funnel de conversión", what: "El mapa del ecosistema de esta página: de la visita al ingreso.", status: "Demo", href: "#ecosistema", cta: "Explorar" },
  { id: "product", label: "Product Development", what: "Nueve proyectos construidos de la idea al mercado.", status: "Real", href: "/proyectos", cta: "Ver proyectos" },
  { id: "ia", label: "IA aplicada", what: "Productos construidos con IA a una fracción del costo anterior.", status: "Real", href: "/proyectos/analizatext", cta: "Ver Analizatext" },
  { id: "analitica", label: "Analítica", what: "Medición propia con consentimiento y un panel público con datos agregados.", status: "En prueba", phase: "Fase 3", href: "/lab/resultados", cta: "Ver panel" },
  { id: "automatizacion", label: "Automatización", what: "Flujos por comportamiento, con simulador para verlos sin esperar días.", status: "Demo", href: "/lab/automatizacion", cta: "Simular 6 días" },
  { id: "email", label: "Email Marketing", what: "Suscripción real con doble opt-in y envíos con Resend.", status: "Real", href: "/lab/automatizacion#suscribirse", cta: "Suscribirme" },
  { id: "asistente", label: "Diagnóstico con IA", what: "Analiza tu negocio con preguntas guiadas y resuelve dudas sobre Nelson, solo con lo que el sitio publica.", status: "En prueba", phase: "Fase 5", href: "/diagnostico-ia", cta: "Probar" },
  { id: "visibilidad-ia", label: "Visibilidad en IA", what: "Revisa si la IA puede leer tu sitio y si te recomienda cuando un cliente pregunta.", status: "En prueba", href: "/auditoria-visibilidad-ia", cta: "Auditar" },
  { id: "activos", label: "Activos de growth", what: "19 herramientas gratis, scans, experiencias y estudios propios: qué dolor resuelve cada uno y por qué capta.", status: "Real", href: "/activos-growth", cta: "Ver vitrina" },
  { id: "carrito", label: "Carrito abandonado", what: "Cuéntame tu proyecto, autoriza el recordatorio, no elijas horario y mira qué pasa.", status: "En prueba", phase: "Fase 4", href: "/agendar-reunion", cta: "Probar" },
];

/* ───────── De una señal a una oportunidad (todo ficticio) ───────── */

export type Scenario = {
  type: string;
  source: string;
  company: string;
  event: string;
  when: string;
  hypothesis: string;
  whoSells: string[];
  angle: string;
  factors: { recencia: number; magnitud: number; ajuste: number };
};

export const signalIndustries: { id: string; label: string; scenarios: Scenario[] }[] = [
  {
    id: "construccion",
    label: "Construcción",
    scenarios: [
      { type: "Proyecto de inversión", source: "SEIA", company: "Inmobiliaria Cordillera Ejemplo SpA", event: "Ingresa a evaluación ambiental un proyecto de 240 departamentos.", when: "hace 3 días", hypothesis: "Antes de construir vienen meses de ingeniería, permisos y licitaciones de especialidades: la ventana para entrar como proveedor es ahora, no cuando empiece la obra.", whoSells: ["Ingeniería", "Climatización", "Ascensores", "Seguros"], angle: "«Vimos el ingreso del proyecto al SEIA. Solemos sumarnos en la etapa de diseño para evitar cambios en obra…»", factors: { recencia: 90, magnitud: 85, ajuste: 70 } },
      { type: "Licitación adjudicada", source: "Mercado Público", company: "Constructora Ejemplo Sur Ltda.", event: "Se adjudica la reposición de un liceo municipal.", when: "hace 1 día", hypothesis: "Un contrato público con plazos exigentes suele requerir subcontratos, garantías y capital de trabajo en las primeras semanas.", whoSells: ["Subcontratos", "Factoring", "Boletas de garantía", "Arriendo de maquinaria"], angle: "«Felicitaciones por la adjudicación. Para cumplir los plazos de inicio, podemos…»", factors: { recencia: 98, magnitud: 70, ajuste: 80 } },
      { type: "Permiso de edificación", source: "Registro municipal", company: "Desarrollos Ejemplo Norte SpA", event: "Obtiene permiso para un edificio de oficinas de 12 pisos.", when: "hace 2 semanas", hypothesis: "Con el permiso aprobado, la compra de materiales y equipamiento pasa de idea a calendario.", whoSells: ["Materiales", "Vidrios y fachadas", "Seguridad de obra"], angle: "«Con el permiso ya aprobado, ¿tienen definido el proveedor de fachadas?»", factors: { recencia: 60, magnitud: 75, ajuste: 65 } },
    ],
  },
  {
    id: "salud",
    label: "Salud",
    scenarios: [
      { type: "Nueva empresa", source: "Diario Oficial", company: "Centro Médico Ejemplo SpA", event: "Se constituye una sociedad para operar un centro médico ambulatorio.", when: "hace 5 días", hypothesis: "Una clínica nueva necesita casi todo al mismo tiempo: software de agenda, equipamiento, seguros y contabilidad.", whoSells: ["Software de agenda", "Equipamiento médico", "Contabilidad", "Seguros"], angle: "«Vimos que están partiendo. Ayudamos a centros nuevos a tener la agenda en línea desde el primer día…»", factors: { recencia: 92, magnitud: 55, ajuste: 85 } },
      { type: "Orden de compra", source: "Mercado Público", company: "Hospital Ejemplo Regional", event: "Emite una orden de compra de insumos de esterilización.", when: "hace 4 días", hypothesis: "Una compra recurrente revela un proveedor actual y una fecha probable de recompra.", whoSells: ["Insumos clínicos", "Logística", "Mantención de equipos"], angle: "«Atendemos hospitales de la región con entrega en 48 horas; ¿cuándo evalúan su próxima compra?»", factors: { recencia: 85, magnitud: 45, ajuste: 70 } },
      { type: "Señal de transformación digital", source: "Huella digital", company: "Clínica Ejemplo Oriente", event: "Publica ofertas para un equipo de datos y una nueva app de pacientes.", when: "hace 1 semana", hypothesis: "Contratar un equipo digital suele anticipar compras de software, integraciones y consultoría.", whoSells: ["Integraciones", "Ciberseguridad", "Consultoría"], angle: "«Vimos que están armando su equipo digital; podemos acelerar la integración con…»", factors: { recencia: 75, magnitud: 65, ajuste: 75 } },
    ],
  },
  {
    id: "retail",
    label: "Retail",
    scenarios: [
      { type: "Registro de marca", source: "INAPI", company: "Comercial Ejemplo Andes SpA", event: "Solicita el registro de una nueva marca de productos para el hogar.", when: "hace 6 días", hypothesis: "Una marca nueva suele anticipar un lanzamiento: diseño, packaging, ecommerce y campañas.", whoSells: ["Branding", "Packaging", "Agencia digital", "Ecommerce"], angle: "«Vimos la solicitud de la nueva marca. Si están preparando el lanzamiento…»", factors: { recencia: 88, magnitud: 50, ajuste: 80 } },
      { type: "Nuevo dominio", source: "NIC Chile", company: "Tiendas Ejemplo Ltda.", event: "Registra un dominio con la palabra «outlet».", when: "hace 2 días", hypothesis: "Un dominio nuevo con un concepto comercial anticipa un canal en línea que todavía no existe.", whoSells: ["Desarrollo web", "Pasarelas de pago", "Logística de última milla"], angle: "«Si están armando el nuevo canal en línea, ayudamos a salir en semanas…»", factors: { recencia: 95, magnitud: 40, ajuste: 75 } },
      { type: "Aumento de capital", source: "Diario Oficial", company: "Distribuidora Ejemplo Centro SpA", event: "Aprueba un aumento de capital para abrir tres locales.", when: "hace 3 semanas", hypothesis: "Capital fresco con destino declarado: apertura de locales, arriendos, mobiliario y personal.", whoSells: ["Mobiliario comercial", "Reclutamiento", "Seguridad", "Arriendo"], angle: "«Para la apertura de los nuevos locales, tenemos experiencia en…»", factors: { recencia: 55, magnitud: 80, ajuste: 70 } },
    ],
  },
  {
    id: "transporte",
    label: "Transporte y logística",
    scenarios: [
      { type: "Licitación adjudicada", source: "Mercado Público", company: "Transportes Ejemplo Pacífico SpA", event: "Se adjudica la distribución de alimentos para una red de escuelas.", when: "hace 2 días", hypothesis: "Un contrato de distribución suele requerir flota, conductores, GPS y seguros en pocas semanas.", whoSells: ["Leasing de camiones", "GPS y telemetría", "Seguros", "Reclutamiento"], angle: "«Para la operación del nuevo contrato, podemos tener la flota monitoreada desde el día uno…»", factors: { recencia: 94, magnitud: 75, ajuste: 85 } },
      { type: "Cambio societario", source: "Diario Oficial", company: "Logística Ejemplo Norte Ltda.", event: "Ingresa un nuevo socio y cambia la administración.", when: "hace 10 días", hypothesis: "Una nueva administración suele revisar proveedores, contratos y procesos en sus primeros meses.", whoSells: ["Contabilidad", "Software de gestión", "Asesoría legal"], angle: "«Con la nueva administración, muchas empresas revisan su operación; ¿conversamos 20 minutos?»", factors: { recencia: 70, magnitud: 50, ajuste: 60 } },
      { type: "Necesidad potencial de financiamiento", source: "Convergencia de señales", company: "Fletes Ejemplo Sur SpA", event: "Gana dos contratos públicos el mismo mes y aumenta su dotación.", when: "este mes", hypothesis: "Crecer rápido con clientes que pagan a 30–60 días tensiona la caja: posible necesidad de liquidez.", whoSells: ["Factoring", "Crédito", "Leasing"], angle: "«Si el crecimiento está presionando la caja, podemos adelantar sus facturas…»", factors: { recencia: 80, magnitud: 70, ajuste: 90 } },
    ],
  },
  {
    id: "tecnologia",
    label: "Tecnología",
    scenarios: [
      { type: "Nueva empresa", source: "Diario Oficial · SII", company: "Software Ejemplo Labs SpA", event: "Se constituye una startup de software para el agro.", when: "hace 4 días", hypothesis: "Una startup recién creada necesita contabilidad, legal, nube y sus primeras contrataciones.", whoSells: ["Contabilidad", "Nube", "Legal startup", "Reclutamiento tech"], angle: "«Acompañamos a startups desde la constitución; ¿ya tienen resuelta la contabilidad?»", factors: { recencia: 90, magnitud: 35, ajuste: 80 } },
      { type: "Cambio tecnológico", source: "Sitio corporativo", company: "Servicios Ejemplo Digital SpA", event: "Migra su sitio y anuncia un nuevo producto SaaS.", when: "hace 1 semana", hypothesis: "Lanzar un SaaS abre necesidades de pagos recurrentes, soporte, marketing y ciberseguridad.", whoSells: ["Pagos recurrentes", "Soporte", "Marketing B2B", "Ciberseguridad"], angle: "«Felicitaciones por el lanzamiento. Ayudamos a SaaS nuevos a conseguir sus primeros 100 clientes…»", factors: { recencia: 78, magnitud: 55, ajuste: 75 } },
      { type: "Proyecto de inversión", source: "SEIA", company: "Datos Ejemplo Centro SpA", event: "Ingresa un proyecto de data center en la zona central.", when: "hace 3 semanas", hypothesis: "Un data center requiere energía, climatización, seguridad física y construcción especializada.", whoSells: ["Energía", "Climatización", "Seguridad física", "Construcción"], angle: "«Vimos el ingreso del proyecto; tenemos experiencia en climatización de salas críticas…»", factors: { recencia: 50, magnitud: 95, ajuste: 65 } },
    ],
  },
];

export const scoreOf = (f: Scenario["factors"]) => Math.round(f.recencia * 0.35 + f.magnitud * 0.3 + f.ajuste * 0.35);
export const priorityOf = (s: number) => (s >= 80 ? "Alta" : s >= 65 ? "Media" : "Baja");
