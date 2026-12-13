/** Fase 3 · Medición. Eventos aceptados y definición de conversión de cada experimento. */

/** Solo estos eventos se guardan; cualquier otro se descarta. */
export const ALLOWED_EVENTS = [
  "page_view", "experiment_exposure", "hero_cta_click", "interview_cta_click", "interview_started", "interview_completed",
  "interview_form_view", "interview_resume", "subscribe_click", "subscribe_submit", "subscribe_success", "subscribe_error",
  "contact_email_click", "linkedin_click", "booking_calendar_click", "social_profile_click", "video_play", "reel_play",
  "xray_toggle", "xray_tab", "xray_card_open", "xray_skeleton_jump", "marketer_mode_enabled", "lab_signal_industry",
  "lab_signal_open", "lab_flow_play", "lab_flow_email", "lab_ecosystem_node", "avizora_demo_interaction",
  "assistant_question", "assistant_answer", "assistant_error",
] as const;

/** Propiedades que se guardan (el resto se descarta). Nunca datos personales. */
export const ALLOWED_PROPS = ["experiment", "variant", "industry", "flow", "tab", "id", "node", "status", "title", "interests", "reminder"] as const;

export const EXPERIMENTS = [
  {
    id: "EXP-001",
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
  },
] as const;
