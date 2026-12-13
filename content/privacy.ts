/** Qué datos guarda el sitio y para qué. Fuente única para /privacidad y su versión Markdown. */
export const STORED = [
  { what: "Medición (con consentimiento)", data: "Nombre del evento, ruta de la página, variante A/B y un identificador aleatorio de sesión. Sin IP ni datos personales.", why: "Publicar resultados agregados del sitio y del experimento A/B." },
  { what: "Suscripción", data: "Correo, nombre (opcional), intereses, texto exacto del consentimiento y su fecha, estado (pendiente, confirmada, de baja).", why: "Enviarte los tres correos del flujo que pediste." },
  { what: "Solicitud de reunión", data: "Modalidad que te interesa, nombre, correo, empresa, cargo, teléfono y web (opcionales), industria, tu desafío, plazo, presupuesto estimado (opcional), modalidad de trabajo, el texto del consentimiento y su fecha, y si luego reservaste en el calendario.", why: "Preparar la reunión y responder tu solicitud. No se usa para correos de marketing." },
  { what: "Solicitud de entrevista", data: "Nombre, correo, empresa, cargo, disponibilidad, mensaje y si autorizaste un recordatorio.", why: "Responder tu solicitud y, solo si lo autorizaste, recordártela una vez." },
  { what: "Registro de envíos", data: "A qué dirección se envió qué correo del flujo, cuándo y su identificador en Resend. No se guarda el contenido.", why: "No repetir envíos y respetar la frecuencia máxima." },
  { what: "Eventos de entrega", data: "Rebotes y reclamos informados por Resend.", why: "Dejar de escribir a direcciones que no existen o que marcaron spam." },
  { what: "Asistente con IA", data: "Solo cuántos tokens usó cada respuesta y si terminó bien. El texto de tus preguntas no se guarda en este sitio.", why: "Controlar el costo y el tope diario del asistente." },
  { what: "Diagnóstico con IA", data: "Tus respuestas sobre el negocio y el informe generado, sin nombre ni correo. Si decides enviárselo a Nelson, tu nombre y correo viajan solo en ese correo, no se guardan.", why: "Generar el informe y, si lo pides, enviárselo a Nelson." },
  { what: "Control de abuso", data: "Una huella irreversible (hash) de la IP, sin la IP. Se elimina a los 2 días.", why: "Limitar intentos automatizados en los formularios." },
];

/** Resumen en texto plano (versión Markdown de /privacidad). */
export const privacyNote =
  "Sin tu permiso no se mide nada (también se respeta Global Privacy Control). Con permiso se guardan eventos anónimos, sin IP ni datos personales. La variante A/B y tus preferencias se guardan en tu navegador. Los correos de marketing requieren doble opt-in y cada uno trae baja de un clic. Proveedores: Neon (base de datos), Resend (correos), Vercel (alojamiento) y Anthropic (asistente con IA, solo para generar la respuesta) y Cal.com (agendamiento de reuniones, solo si cargas el calendario). No se venden datos ni se comparten para publicidad. Puedes pedir acceso, corrección o eliminación de tus datos escribiendo al correo de contacto.";
