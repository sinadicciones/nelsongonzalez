/**
 * Activos digitales de growth: herramientas, experiencias, muestras gratuitas y estudios
 * que Nelson construyó en sus propios proyectos para captar y enganchar.
 * Cada ficha usa solo lo que la página publicada dice de sí misma: no se declaran
 * resultados que no estén publicados en el propio activo.
 * Las capturas son de las páginas públicas (public/activos/*.webp).
 */

export type GrowthGoal = "captar" | "muestra" | "emocion" | "relacion" | "confianza";

export const growthGoals: { id: GrowthGoal; label: string; short: string; idea: string; metric: string }[] = [
  { id: "captar", label: "Captar con utilidad", short: "Herramientas gratis", idea: "Resolver una pregunta concreta en segundos. Quien la usa ya se identificó como alguien con ese problema.", metric: "Usos de la herramienta → registros o contactos" },
  { id: "muestra", label: "Probar antes de pagar", short: "Scan o muestra gratis", idea: "Entregar una parte real del producto. El resultado gratis muestra el problema; el informe completo o el servicio lo resuelve.", metric: "Scans gratis → compras" },
  { id: "emocion", label: "Engagement emocional", short: "Experiencias", idea: "Hacer sentir antes de explicar. Una experiencia se recuerda y se comparte más que un artículo.", metric: "Experiencias completadas → siguiente paso (test, reto, cotización)" },
  { id: "relacion", label: "Convertir en relación", short: "Programas y cotizadores", idea: "Pasar de una visita anónima a un acompañamiento: un programa por correo, una cotización o una conversación.", metric: "Inicios → personas acompañadas o derivadas" },
  { id: "confianza", label: "Confianza y contenido para IA", short: "Estudios propios", idea: "Publicar datos propios que nadie más tiene. Atraen enlaces, prensa y citas de los buscadores con IA.", metric: "Visitas orgánicas, enlaces y menciones" },
];

export type GrowthAsset = {
  key: string;
  name: string;
  project: string;
  /** Caso de estudio en este sitio, si existe. */
  caseHref?: string;
  url: string;
  goal: GrowthGoal;
  /** Formato corto: «Herramienta», «Experiencia», «Estudio»… */
  format: string;
  pain: string;
  mechanic: string;
  objective: string;
  why: string;
  /** Etapa del funnel donde trabaja. */
  stage: "Atracción" | "Consideración" | "Conversión" | "Retención";
  /** Datos que la propia página publica (no son resultados medidos por este sitio). */
  facts?: string[];
  /** Captura larga disponible (public/activos/{key}-largo.webp, 720 px de ancho). */
  tallH?: number;
};

export const growthAssets: GrowthAsset[] = [
  // ── Captar con utilidad
  {
    key: "auditoria-ia", name: "Auditoría de visibilidad en IA", project: "Este sitio", url: "https://nelsongonzalez.online/auditoria-visibilidad-ia", goal: "captar", format: "Herramienta con IA", stage: "Consideración",
    pain: "«La IA me está quitando clientes y no sé si me recomienda.»",
    mechanic: "Ingresas sitio, marca y tres palabras clave. Revisa si los rastreadores de IA pueden leer el sitio y pregunta a una IA con búsqueda web lo que preguntaría un cliente, sin nombrar la marca.",
    objective: "Atraer a gerentes y dueños preocupados por la IA y llevarlos a contratar la implementación.",
    why: "Mide algo que hoy nadie ve. Ver que la IA recomienda a tu competencia mueve más que cualquier explicación sobre GEO.",
    facts: ["Puntaje con pesos públicos", "Solución por plataforma"], tallH: 1800,
  },
  {
    key: "avizora-oportunidades", name: "¿Qué empresas de tu rubro están listas para comprar?", project: "Avizora", caseHref: "/proyectos/avizora", url: "https://avizora.cl/herramientas/oportunidades", goal: "captar", format: "Herramienta B2B", stage: "Atracción",
    pain: "«No sé a quién llamar hoy. Mi equipo prospecta a ciegas.»",
    mechanic: "Eliges tu rubro y la herramienta estima cuántas empresas están entrando en etapa de compra en 30, 60 y 90 días, cruzando fuentes públicas como Mercado Público, SEIA, Diario Oficial, SII y NIC.cl.",
    objective: "Captar equipos comerciales B2B y llevarlos a la prueba gratis de Avizora.",
    why: "Responde la pregunta que todo vendedor se hace cada mañana y deja ver el valor del producto antes de registrarse.",
    facts: ["17 verticales", "8 fuentes oficiales"], tallH: 1800,
  },
  {
    key: "validador-emails", name: "Validador de emails", project: "BaseDeDatosChile", caseHref: "/proyectos/basededatoschile", url: "https://basededatoschile.cl/validador-emails", goal: "captar", format: "Herramienta", stage: "Atracción",
    pain: "«Mis campañas rebotan y estoy quemando mi dominio.»",
    mechanic: "Pegas un correo y en segundos sabes si es válido, riesgoso o inválido. Tres pruebas gratis; la validación masiva es pagada.",
    objective: "Atraer búsquedas de alta intención («validar email») hacia la validación masiva y las bases de datos.",
    why: "Es una necesidad técnica, recurrente y urgente. Quien valida un correo hoy validará una lista mañana.",
    facts: ["3 pruebas gratis", "Masivo desde $15.000"], tallH: 1800,
  },
  {
    key: "rutificador", name: "Arma tu base de empresas a medida", project: "BaseDeDatosChile", caseHref: "/proyectos/basededatoschile", url: "https://basededatoschile.cl/rutificador-sii-empresa", goal: "captar", format: "Configurador", stage: "Consideración",
    pain: "«Necesito contactos de empresas de mi nicho y no sé cuánto cuesta.»",
    mechanic: "Filtras por rubro, región, tamaño y más; el conteo y el precio aparecen al instante, antes de pedir datos.",
    objective: "Llevar la búsqueda de «rutificador de empresas» a una compra con precio transparente.",
    why: "Ver el tamaño de tu mercado y el precio en tiempo real quita la fricción de cotizar y crea la sensación de «ya casi lo tengo».",
    facts: ["1,18 millones de empresas", "75 % con email"], tallH: 1800,
  },
  {
    key: "avizora-dominios", name: "Dominios .cl registrados recientemente", project: "Avizora", caseHref: "/proyectos/avizora", url: "https://avizora.cl/senales/dominios-nuevos", goal: "captar", format: "Señal pública", stage: "Atracción",
    pain: "«Quiero clientes que recién están partiendo y necesitan de todo.»",
    mechanic: "Muestra cuántos dominios .cl se registraron en los últimos días y una lista de los más recientes, con buscador por rubro.",
    objective: "Atraer agencias, hosting y proveedores de servicios digitales que venden a empresas nuevas.",
    why: "Convierte un dato público en una señal de compra fácil de entender y actualizada, ideal para posicionar en buscadores.",
    facts: ["Top 10 más recientes", "Preguntas frecuentes indexables"], tallH: 1800,
  },
  {
    key: "sa-herramientas", name: "Herramientas gratis de SinAdicciones", project: "SinAdicciones", caseHref: "/proyectos/sinadicciones", url: "https://www.sinadicciones.org/herramientas", goal: "captar", format: "Hub de herramientas", stage: "Atracción",
    pain: "«No sé si tengo un problema, ni por dónde empezar.»",
    mechanic: "Reúne en un lugar el Reto 21 días, el cotizador, una calculadora de costos, tests validados, TerapeutIA y las experiencias inmersivas. Una bienvenida pregunta qué te trae y muestra lo que mejor calza.",
    objective: "Que cada persona encuentre su primer paso según su momento: tomar conciencia, parar, acompañar a alguien o atender pacientes.",
    why: "Distintas intenciones, una sola puerta. Segmentar por necesidad desde el primer clic hace que cada herramienta lleve a la siguiente.",
    facts: ["6 tests validados (OMS/SENDA)", "100 % gratis"], tallH: 1800,
  },
  // ── Probar antes de pagar
  {
    key: "borrame", name: "Scan gratis: ¿dónde aparece tu RUT?", project: "Bórrame", caseHref: "/proyectos/borrame", url: "https://borra-me.com/", goal: "muestra", format: "Scan gratuito", stage: "Conversión",
    pain: "«Mis datos están en sitios que no autoricé y me llega spam.»",
    mechanic: "Ingresas nombre y RUT y el scan muestra en qué rutificadores aparecen. Si quieres, Bórrame gestiona las solicitudes de eliminación con un pago único.",
    objective: "Convertir la preocupación por la privacidad en el servicio de eliminación.",
    why: "Ver tus propios datos expuestos es más fuerte que cualquier argumento. El scan crea el problema visible y el servicio lo cierra.",
    facts: ["Scan en segundos", "Pago único"], tallH: 1800,
  },
  {
    key: "leydedatos", name: "Escáner de la Ley 21.719", project: "Ley de Datos Chile", url: "https://leydedatoschile.com/", goal: "muestra", format: "Scan gratuito", stage: "Conversión",
    pain: "«Se viene la nueva ley de datos y no sé qué le falta a mi sitio.»",
    mechanic: "Pegas la URL y el escáner lee tu sitio real y entrega un puntaje con hallazgos priorizados. El reporte completo y los documentos son la parte pagada.",
    objective: "Captar pymes que deben adecuarse a la Ley 21.719 y llevarlas al módulo pagado.",
    why: "Una fecha límite, un puntaje y una lista de pendientes: urgencia, diagnóstico y siguiente paso en una sola pantalla.",
    facts: ["3 análisis gratis, sin registro", "Lee el sitio, no un formulario"], tallH: 1800,
  },
  {
    key: "due-diligence", name: "Verifica con quién estás haciendo negocios", project: "Findatos", caseHref: "/proyectos/findatos", url: "https://findatos.com/due-diligence", goal: "muestra", format: "Vista previa gratis", stage: "Conversión",
    pain: "«Voy a cerrar un trato y no sé si la otra parte es confiable.»",
    mechanic: "Ingresas un RUT y en segundos ves una vista previa del riesgo, cruzando fuentes oficiales. El informe completo en PDF es pagado.",
    objective: "Vender informes de due diligence a quien está a punto de tomar una decisión.",
    why: "Llega en el momento exacto del miedo a equivocarse. La vista previa prueba que hay información; el PDF da la tranquilidad.",
    facts: ["Vista previa gratis", "5 fuentes oficiales"], tallH: 1581,
  },
  {
    key: "analizatext", name: "Lino lee tu chat", project: "Analizatext", caseHref: "/proyectos/analizatext", url: "https://analizatext.com/", goal: "muestra", format: "Análisis con IA", stage: "Conversión",
    pain: "«¿Qué tan sana es mi relación? Nadie me lo dice de frente.»",
    mechanic: "Subes un chat de WhatsApp y Lino, un personaje con IA, lo analiza con citas comprobadas contra el chat real. Empiezas gratis y los análisis profundos son pagados.",
    objective: "Convertir curiosidad emocional en análisis pagados.",
    why: "Un personaje cercano baja la barrera, y las citas verificables hacen creíble el resultado. Las conclusiones invitan a compartir.",
    facts: ["Empieza gratis", "Citas verificadas contra el chat"], tallH: 1544,
  },
  {
    key: "landing-bdch", name: "Universo de empresas chilenas", project: "BaseDeDatosChile", caseHref: "/proyectos/basededatoschile", url: "https://basededatoschile.cl/landing-bdch", goal: "muestra", format: "Experiencia interactiva", stage: "Consideración",
    pain: "«Comprar una base de datos se siente como comprar a ciegas.»",
    mechanic: "Cada punto de luz es una empresa. Activas filtros reales y el «universo» se reduce, con el mismo contador y precio del producto, hasta llegar a tu archivo.",
    objective: "Que el visitante entienda el producto jugando con él y llegue a la compra con su segmento armado.",
    why: "Convierte una tabla aburrida en algo que se toca. Ver cómo se esculpe el nicho hace tangible el valor y el precio.",
    facts: ["Más de 800.000 empresas", "Contador y precio reales"], tallH: 1800,
  },
  // ── Engagement emocional
  {
    key: "espejo", name: "Mírate en 5 años", project: "SinAdicciones", caseHref: "/proyectos/sinadicciones", url: "https://www.sinadicciones.org/espejo?pais=CL", goal: "emocion", format: "Experiencia con IA", stage: "Atracción",
    pain: "«Sé que me hace mal, pero no lo veo.»",
    mechanic: "Subes una foto y una IA simula cómo cambiarías tras 5 años de adicción severa. La foto se procesa y se descarta: no se guarda.",
    objective: "Generar conciencia en quien todavía no busca ayuda y llevarlo a un primer paso.",
    why: "Verse a uno mismo cambia la conversación: pasa de «las drogas» en abstracto a «mi cara». Es educativo y profundamente compartible.",
    facts: ["La foto no se guarda", "Fines educativos"],
  },
  {
    key: "yo-futuro", name: "Un mensaje desde 2030", project: "SinAdicciones", caseHref: "/proyectos/sinadicciones", url: "https://www.sinadicciones.org/yo-del-futuro?pais=CL", goal: "emocion", format: "Test narrativo", stage: "Consideración",
    pain: "«Me da miedo hacer un test de adicción.»",
    mechanic: "Una «transmisión» de tu yo del futuro te hace 5 preguntas. Es un test de dependencia con una recomendación de tratamiento personalizada, anónimo y gratis.",
    objective: "Que más personas completen un test y reciban una recomendación concreta.",
    why: "La narrativa convierte un cuestionario clínico en una historia. Menos juicio, más curiosidad, más tests terminados.",
    facts: ["5 preguntas", "Anónimo y gratis"],
  },
  {
    key: "experiencia", name: "La historia de Nelson", project: "SinAdicciones", caseHref: "/proyectos/sinadicciones", url: "https://www.sinadicciones.org/experiencia?pais=CL", goal: "emocion", format: "Experiencia inmersiva", stage: "Atracción",
    pain: "«Nadie entiende lo que se vive en una adicción.»",
    mechanic: "Una experiencia inmersiva de unos 4 minutos, con sonido, sobre la cruda realidad de la adicción. Antes de entrar muestra un aviso y líneas de ayuda; al final lleva a herramientas para pedir orientación.",
    objective: "Generar empatía en familias y personas cercanas, y llevarlas a pedir orientación.",
    why: "Una historia se recuerda más que un dato. Ponerle cara y voz a la adicción mueve a actuar y a compartir.",
    facts: ["Unos 4 minutos", "Aviso y líneas de ayuda al entrar"],
  },
  // ── Convertir en relación
  {
    key: "reto-21", name: "Reto de 21 días sin drogas", project: "SinAdicciones", caseHref: "/proyectos/sinadicciones", url: "https://www.sinadicciones.org/reto-21-dias", goal: "relacion", format: "Programa por email", stage: "Retención",
    pain: "«Quiero parar, pero solo no puedo y no sé por dónde empezar.»",
    mechanic: "En unos 5 minutos recibes un plan personalizado en PDF y 21 correos diarios de acompañamiento. Gratis y confidencial.",
    objective: "Convertir una visita en una relación diaria de 21 días, con permiso para acompañar.",
    why: "Un compromiso con fecha de término es fácil de aceptar. Cada correo es un punto de contacto con valor, no publicidad.",
    facts: ["PDF personalizado + 21 emails", "La página publica +2.300 personas"], tallH: 1800,
  },
  {
    key: "cotizar", name: "Cotiza tu tratamiento gratis", project: "SinAdicciones", caseHref: "/proyectos/sinadicciones", url: "https://www.sinadicciones.org/cotizar?pais=CL", goal: "relacion", format: "Cotizador", stage: "Conversión",
    pain: "«No sé cuánto cuesta un tratamiento ni a quién llamar.»",
    mechanic: "Un formulario por pasos (para quién, país, modalidad) conecta tu caso con centros y profesionales verificados que responden con propuestas.",
    objective: "Generar solicitudes calificadas para centros de tratamiento.",
    why: "Preguntas simples, una a la vez, y la promesa de comparar precios en tu moneda. Ayuda a la familia y entrega contexto al centro.",
    facts: ["Gratis y confidencial", "Residencial, ambulatorio, online o SENDA"], tallH: 1800,
  },
  {
    key: "terapeutia", name: "TerapeutIA", project: "SinAdicciones", caseHref: "/proyectos/sinadicciones", url: "https://www.sinadicciones.org/terapeutia", goal: "relacion", format: "Guía con IA", stage: "Consideración",
    pain: "«Son las 3 de la mañana y necesito hablar con alguien.»",
    mechanic: "Un chat con IA enfocado en adicciones que orienta 24/7, no diagnostica y conecta con centros, tests y recursos verificados.",
    objective: "Resolver las primeras dudas sin juicio y derivar a ayuda real.",
    why: "Está disponible justo cuando nadie más lo está. Responder primero genera la confianza para dar el siguiente paso.",
    facts: ["Disponible 24/7", "No diagnostica"], tallH: 1800,
  },
  // ── Confianza y contenido para IA
  {
    key: "estudio-reto", name: "Estudio: quienes intentan dejar las drogas", project: "SinAdicciones", caseHref: "/proyectos/sinadicciones", url: "https://www.sinadicciones.org/estudio-reto-21-dias", goal: "confianza", format: "Estudio propio en vivo", stage: "Atracción",
    pain: "«No hay datos sobre lo que vive la gente que intenta recuperarse.»",
    mechanic: "Datos agregados y anonimizados de quienes iniciaron el Reto 21 días, actualizados en vivo, con hallazgos, gráficos, preguntas frecuentes y PDF descargable.",
    objective: "Posicionar a SinAdicciones como fuente de datos y atraer enlaces, prensa y citas de la IA.",
    why: "Los datos propios no se pueden copiar. Un hallazgo fuerte se cita, y el estudio alimenta al mismo reto que lo genera.",
    facts: ["La página publica n=1.894", "Agregado y anonimizado"], tallH: 1800,
  },
  {
    key: "estudio-mercado", name: "Estudio de mercado Chile", project: "Findatos", caseHref: "/proyectos/findatos", url: "https://findatos.com/estudio-mercado", goal: "confianza", format: "Panel de datos", stage: "Consideración",
    pain: "«Quiero dimensionar un mercado antes de invertir.»",
    mechanic: "Un panel que visualiza registros de empresas de Chile por región, tipo y rubro, con filtros, para tomar decisiones con datos.",
    objective: "Atraer búsquedas de investigación de mercado y llevarlas a las bases de datos de Findatos.",
    why: "Entrega una respuesta útil y visual antes de vender. El que dimensiona su mercado ya está a un paso de pedir los contactos.",
    facts: ["Gráficos por región y tipo de empresa"], tallH: 1800,
  },
];

export const growthPage = {
  path: "/activos-growth",
  title: "Activos digitales de growth",
  h1: "Herramientas, experiencias y datos que atraen clientes.",
  intro: "Experimentación, herramientas gratuitas, información útil y experiencias que se sienten. Estos son los activos que construí en mis propios proyectos para captar y enganchar: cada uno parte de un dolor concreto del usuario y lo lleva al siguiente paso.",
  note: "Capturas de las páginas públicas de cada proyecto. Los datos de cada ficha son los que publica el propio activo; no son resultados medidos por este sitio.",
};

/** Presentación: cómo se diseña un activo de growth. */
export const growthPrinciples: { n: string; t: string; d: string; ex: string; exKey: string }[] = [
  { n: "01", t: "Parte del dolor, no del producto", d: "El activo responde la pregunta que el cliente ya se hace. El producto aparece después, como la forma de resolverlo del todo.", ex: "«¿Qué tan tóxica es mi relación?» antes que «compra un análisis».", exKey: "analizatext" },
  { n: "02", t: "Valor en segundos", d: "Un resultado real en menos de un minuto, sin registro. La confianza se gana entregando, no prometiendo.", ex: "Validar un email o ver dónde aparece tu RUT en segundos.", exKey: "borrame" },
  { n: "03", t: "Hazlo sentir", d: "Experiencias, personajes y narrativas convierten un formulario en algo que se recuerda y se comparte.", ex: "Un test de 5 preguntas contado como un mensaje desde 2030.", exKey: "yo-futuro" },
  { n: "04", t: "Pide permiso con una razón", d: "El correo se pide cuando hay algo que entregar: un plan, un informe, 21 días de acompañamiento.", ex: "Plan personalizado en PDF + 21 correos diarios.", exKey: "reto-21" },
  { n: "05", t: "Publica datos que nadie más tiene", d: "Los estudios propios atraen enlaces, prensa y citas de la IA, y vuelven a alimentar a las herramientas.", ex: "Un estudio en vivo con los datos agregados del reto.", exKey: "estudio-reto" },
  { n: "06", t: "Mide, prueba y vuelve a empezar", d: "Cada activo es un experimento: hipótesis, evento medido y siguiente versión. Lo que no mueve la métrica se cambia.", ex: "La auditoría de visibilidad en IA, medida de punta a punta en este sitio.", exKey: "auditoria-ia" },
];

export const assetsByGoal = (g: GrowthGoal) => growthAssets.filter((a) => a.goal === g);
export const getGrowthAsset = (key: string) => growthAssets.find((a) => a.key === key);
