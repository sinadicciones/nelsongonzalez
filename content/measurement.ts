/** Fase 3 · Medición. Eventos aceptados y definición de conversión de cada experimento. */

/** Solo estos eventos se guardan; cualquier otro se descarta. */
export const ALLOWED_EVENTS = [
  "page_view", "experiment_exposure", "hero_cta_click", "interview_cta_click", "interview_started", "interview_completed",
  "interview_form_view", "interview_resume", "subscribe_click", "subscribe_submit", "subscribe_success", "subscribe_error",
  "contact_email_click", "linkedin_click", "booking_calendar_click", "social_profile_click", "video_play", "reel_play",
  "xray_toggle", "xray_tab", "xray_card_open", "xray_skeleton_jump", "xray_invite_shown", "xray_invite_accept", "xray_invite_dismiss", "xray_tour_step", "xray_tour_done", "xray_tour_skip", "marketer_mode_enabled", "lab_signal_industry",
  "lab_signal_open", "lab_flow_play", "lab_flow_email", "lab_ecosystem_node", "avizora_demo_interaction",
  "assistant_question", "assistant_answer", "assistant_error",
  // Etapa comercial (desde la reorientación de diciembre de 2026).
  "meeting_started", "meeting_calendar_load", "meeting_booked", "lead_started", "lead_step", "lead_submitted", "lead_resumed",
  "business_diagnosis_started", "business_diagnosis_completed", "pillar_focus", "ecosystem_industry", "challenge_select",
  "tool_click", "growth_asset_open", "growth_filter", "geo_audit_started", "geo_audit_scanned", "geo_audit_completed",
  "whatsapp_click",
] as const;

/** Propiedades que se guardan (el resto se descarta). Nunca datos personales. */
export const ALLOWED_PROPS = ["experiment", "variant", "industry", "flow", "tab", "id", "node", "status", "title", "interests", "reminder"] as const;

export type ExperimentStatus = "activo" | "archivado";

/** Experimento activo: el que asigna el hero y etiqueta los eventos con su variante. */
export const ACTIVE_EXPERIMENT = "EXP-003";

/**
 * Cada experimento solo cuenta exposiciones y conversiones dentro de su ventana
 * [startedAt, endedAt). Así los resultados de la etapa laboral no se mezclan con los comerciales.
 */
export const EXPERIMENTS = [
  {
    id: "EXP-003",
    name: "Titular del home comercial",
    stage: "Home comercial (10 bloques)",
    status: "activo" as ExperimentStatus,
    storageKey: "ne:exp-003",
    hypothesis: "Un titular que parte del desafío del cliente podría generar más clics en agendar reunión que uno que parte del ecosistema propio de plataformas.",
    variants: {
      A: "«Tu empresa tiene desafíos. Yo tengo la estrategia, los datos y la tecnología.»",
      B: "«Consultoría de marketing con plataformas propias de datos e IA.»",
    },
    primary: { event: "meeting_started", label: "Clic en agendar reunión" },
    secondary: [
      { event: "challenge_select", label: "Desafíos explorados" },
      { event: "business_diagnosis_started", label: "Diagnósticos iniciados" },
      { event: "lead_submitted", label: "Solicitudes comerciales" },
      { event: "meeting_booked", label: "Reuniones confirmadas" },
    ],
    minPerVariant: 200,
    alpha: 0.05,
    startedAt: "2026-12-14T00:28:00Z",
    endedAt: null as string | null,
  },
  {
    id: "EXP-002",
    name: "Propuesta de valor comercial",
    stage: "Etapa comercial (home anterior)",
    status: "archivado" as ExperimentStatus,
    storageKey: "ne:exp-002",
    hypothesis: "Una propuesta centrada en la capacidad de ejecución podría generar una respuesta diferente a una centrada en resultados empresariales.",
    variants: {
      A: "«No solo te asesoro. También lo hago.»",
      B: "«Estrategia, datos e inteligencia artificial para hacer crecer tu empresa.»",
    },
    primary: { event: "meeting_started", label: "Clic en agendar reunión" },
    secondary: [
      { event: "business_diagnosis_started", label: "Diagnósticos iniciados" },
      { event: "business_diagnosis_completed", label: "Diagnósticos completados" },
      { event: "lead_submitted", label: "Solicitudes comerciales" },
      { event: "meeting_booked", label: "Reuniones confirmadas" },
    ],
    minPerVariant: 200,
    alpha: 0.05,
    startedAt: "2026-12-13T02:41:00Z",
    /** Archivado al reestructurar el home en 10 bloques: sus datos se conservan como registro. */
    endedAt: "2026-12-14T00:28:00Z" as string | null,
  },
  {
    id: "EXP-001",
    stage: "Etapa de búsqueda laboral",
    status: "archivado" as ExperimentStatus,
    storageKey: "ne:exp-001",
    name: "Titular del hero",
    hypothesis: "Una propuesta centrada en la creatividad genera una respuesta distinta a una centrada en resultados.",
    variants: {
      A: "«Los conocimientos se adquieren. Las herramientas evolucionan. La creatividad hace la diferencia.»",
      B: "«Tu próximo desafío de marketing es mi próximo caso de éxito.»",
    },
    primary: { event: "hero_cta_click", label: "Clic en el CTA del hero" },
    secondary: [
      { event: "interview_completed", label: "Entrevista solicitada" },
      { event: "subscribe_success", label: "Suscripción enviada" },
    ],
    /** Regla de decisión, fijada antes de mirar los datos. */
    minPerVariant: 200,
    alpha: 0.05,
    startedAt: "2026-12-13",
    /** Archivado al reorientar el sitio: sus resultados quedan como registro histórico. */
    endedAt: "2026-12-13T03:02:00Z" as string | null,
  },
] as const;
