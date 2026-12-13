/** Liderazgo y metodología de 90 días. Fuente única para /liderazgo y para el asistente. */

export const leadershipTeam = { direct: "3–5 profesionales", indirect: "Hasta 15 profesionales", source: "Cifras reportadas por Nelson" };

export const pillars: [string, string][] = [
  ["Empatía", "Entender a cada persona antes de pedirle resultados."],
  ["Propósito", "Conectar las motivaciones individuales con los objetivos del negocio."],
  ["Asertividad", "Decir lo importante a tiempo y con respeto."],
  ["Claridad", "Objetivos, responsables y plazos que todos entienden."],
  ["Humildad", "Aprender del equipo y reconocer los errores propios."],
  ["Responsabilidad", "Responder por los resultados, buenos y malos."],
  ["Resultados", "La empatía no reemplaza la exigencia: la hace sostenible."],
];

export const ninetyDays = [
  { range: "Días 1–30", verb: "Entender", body: "Entender el modelo de negocio, el propósito, la cultura, los objetivos, los recursos, los equipos y los procesos.", out: ["Mapa del negocio y del funnel actual", "Conversaciones 1:1 con el equipo", "Auditoría de datos, canales y stack"] },
  { range: "Días 31–60", verb: "Potenciar", body: "Identificar qué funciona, potenciarlo y resolver ineficiencias.", out: ["Quick wins priorizados", "Eliminación de fricciones y duplicidades", "Tablero de indicadores compartido"] },
  { range: "Días 61–90", verb: "Ejecutar", body: "Diseñar y comenzar a ejecutar una estrategia alineada con la dirección, con indicadores, responsables y plazos.", out: ["Plan estratégico validado con dirección", "Roadmap de experimentos", "Responsables y rituales de seguimiento"] },
];
