# THE NELSON EXPERIMENT

Portafolio ejecutivo de **Nelson González Rodríguez**: marketing digital, growth, data e IA.
Este no es un currículum. Es una campaña de marketing.

**Dominio objetivo:** nelsongonzalez.online · **Estado:** Fase 3 (Medición), Fase 4 (Automatización) y Fase 5 (Asistente con IA, en prueba)

## Stack

| Capa | Tecnología | Por qué |
|---|---|---|
| Framework | Next.js 16 (App Router) | Todas las páginas se generan como **HTML estático (SSG)**: los crawlers reciben el contenido completo sin ejecutar JS |
| Estilos | Tailwind CSS 4 | Tokens de marca en `app/globals.css` (`@theme`) |
| Animación | Motion (Framer Motion) | Respeta `prefers-reduced-motion`; el contenido sigue visible sin JS (`<noscript>`) |
| Logos | simple-icons (CC0) | Logos oficiales; si una marca no está disponible, se muestra solo su nombre |
| Hosting | Vercel | Despliegue automático desde GitHub |

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de producción (verifica tipos)
```

Variable opcional: `NEXT_PUBLIC_SITE_URL` (por defecto `https://nelsongonzalez.online`).

## Dónde se edita el contenido (Fase 1)

Todo el contenido vive en `content/`, tipado. En una fase posterior estos tipos pasan a ser el esquema del CMS `/admin`.

| Archivo | Contenido |
|---|---|
| `content/site.ts` | Nombre, metadatos, **disponibilidad laboral**, foto, correo, agendamiento, perfiles `sameAs`, visibilidad de la historia personal |
| `content/metrics.ts` | 13 métricas con ficha de evidencia (proyecto, periodo, fuente, fecha, estado) |
| `content/projects.ts` | 9 proyectos. Los campos `null` se muestran como «Pendiente de confirmar» |
| `content/avizora.ts` | Caso Avizora: fuentes, pipeline, señales, scoring, industrias, planes, funnel e integraciones |
| `content/timeline.ts` | 8 capítulos de la trayectoria |
| `content/skills.ts` | Herramientas, niveles autoevaluados y áreas |
| `content/xray.ts` | Fichas de Marketing X-Ray por componente |

**Fotos y video reales** (`public/nelson/`), convertidos a blanco y negro de alto contraste: retrato circular (hero e imagen Open Graph), dos fotos en escenario (sección «En escena» y /sobre-mi) y un loop de video silencioso en cámara lenta, recortado para que solo aparezca Nelson. No hay rostros generados.

## Mapa del sitio

`/` · `/servicios` · `/servicios/[slug]` (3) · `/ecosistema-de-datos` · `/diagnostico-ia` · `/agendar-reunion` · `/sobre-mi` · `/trayectoria` · `/proyectos` · `/proyectos/[slug]` (9) · `/skills` · `/liderazgo` · `/contacto` · `/privacidad`
En construcción (`noindex`): `/lab`. `/insights` y `/insights/[slug]` quedan `noindex` hasta que exista al menos un artículo publicado.

## SEO y GEO implementado

- HTML estático por URL, con title, description, canonical y Open Graph propios
- Imagen Open Graph generada (`app/opengraph-image.tsx`) y favicon con el monograma
- JSON-LD: `Person` + `WebSite` (global), `ProfilePage` (home), `FAQPage` (/sobre-mi), `BreadcrumbList`, `CollectionPage`, `WebPage` + `SoftwareApplication`/`Organization` por proyecto
- `/sobre-mi` es la página de identidad para agentes: respuestas claras a «¿Quién es Nelson González Rodríguez?» y otras preguntas
- `sitemap.xml` y `robots.txt`: buscadores y buscadores con IA (Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, Claude-SearchBot…) permitidos; **bots de entrenamiento bloqueados** (`ALLOW_AI_TRAINING` en `app/robots.ts`)
- Los previews de Vercel envían `X-Robots-Tag: noindex` y un robots.txt que bloquea todo; solo `VERCEL_ENV=production` se indexa
- 404 real y redirecciones 308 (`next.config.ts`)
- El test A/B no altera el HTML indexable: el servidor siempre entrega la variante A (sin cloaking)

## Funcionalidades de la Fase 1

- **Marketing X-Ray**: interruptor en el header, animación de escaneo y fichas técnicas por componente (objetivo, estrategia, hipótesis, KPI, eventos, tecnología y estado real)
- **EXP-001 (A/B del hero)**: asignación aleatoria persistente (localStorage), declarada al visitante; `?variante=A|B` muestra cada variante sin contar en la muestra. **Todavía no se miden resultados** (Fase 3)
- **Eventos**: `lib/track.ts` encola eventos en `window.dataLayer` (listo para GA4/GTM), sin datos personales. **No se envían a ningún servicio todavía**
- **Avizora**: grafo animado de fuentes, pipeline con estado (publicado / conceptual), radar de 12 señales, demo de scoring, demo «un mismo acontecimiento, múltiples oportunidades», 17 industrias, planes, funnel, SEO e integraciones
- Contadores animados, tipografía cinética, manifiesto activado por scroll, parallax, marquesina de logos, CTAs magnéticos, cursor en escritorio y transiciones entre páginas

## Verificación de datos

| Dato | Estado |
|---|---|
| Métricas profesionales (USD, suscriptores, seguidores…) | M-004, M-006, M-010 y M-014 **documentadas** (capturas en `public/evidencias/`; la exportación de Shopify no se publica). M-003 (facturación) retirada a pedido de Nelson; el resto reportadas por Nelson |
| Métricas de Avizora (836.697 / 55.375 / 29.228 / 17) | Publicadas en avizora.cl según la consulta del 12-12-2026. Ese mismo día la portada mostraba 55.510 señales y 29.116 empresas con señales activas; son cifras en vivo |
| Fuentes de Avizora | CMF confirmada por Nelson; las 13 listadas están en producción (la portada menciona 12) |
| Planes y precios de Avizora | Leídos de avizora.cl/precios el 12-12-2026 |
| Componentes del pipeline y factores del scoring | Pendientes de confirmar con el backend |
| Integraciones de Avizora | Solo compatibilidades vía CSV, API, Zapier o webhooks, **no conectores nativos** |
| Capturas de pantalla | Reales, tomadas el 12-12-2026 |

## Pendiente (información de Nelson)

Se recoge con el formulario privado «Información pendiente del sitio» (artefacto de Claude). Falta:

- Fechas de creación y stack real de los proyectos activos
- Casos de clientes con permiso de publicación
- Detalle de servicios para la Fase B

## Funcionalidades de la Fase 2

- **Marketing X-Ray completo** (interruptor en la navegación):
  - **Brief de la página** (`content/briefs.ts`): objetivo, audiencia, insight, mensaje, esqueleto de la estrategia por capas, CTA, KPI, funnel, intención de búsqueda, herramientas y skills. Las fichas de proyecto se generan desde `content/projects.ts`.
  - **Esqueleto**: componentes instrumentados (`data-xray-id`) con seguimiento de scroll y estructura H1/H2/H3, clicables.
  - **SEO en vivo**: título, descripción, canonical, robots, H1, palabras, alt, enlaces, Open Graph y tipos JSON-LD leídos del HTML real.
  - **Modo plano**: etiquetas H1/H2/H3, medidas reales de cada bloque, escaneo animado y fichas por componente (`content/xray.ts`, con fichas generadas por proyecto).
- **/lab**: mapa interactivo del ecosistema (adquisición → captación → automatización → conversión) y 12 módulos marcados como Real, Demo o Planificado (`content/lab.ts`).
- **/lab/inteligencia-comercial**: «De una señal a una oportunidad», con 5 industrias y 15 señales ficticias.
- **/llms.txt** generado desde el contenido del sitio.

## Próximas fases

3. A/B con medición, GA4 y dashboard · 4. Resend, suscripciones, flujos y agendamiento · 5. Asistente IA con base de conocimiento · 6. Insights (CMS editorial) · 7. Validación.

> **Nota sobre avizora.cl:** el sitio es una SPA que entrega el mismo HTML (solo el JSON-LD de Organization) en todas las URLs. Si eso no se resuelve con prerender o SSR, es probable que debilite su SEO escalable, y conviene revisarlo.


## Funcionalidades de la Fase 4 · Automatización

Estado: **en prueba**. El código está integrado; se declara operativo solo después de probarlo con envíos reales en producción.

- `/lab/automatizacion` (indexable): suscripción real con doble opt-in, simulador de 6 días (sin envíos), tabla de flujos y reglas.
- `/entrevista` (noindex): solicitud en dos pasos. Si se inicia, no se termina y se autorizó, envía un único recordatorio a las 24 h («¿Dejaste un candidato en tu carrito?»).
- `/confirmar`, `/baja` (noindex): confirmación y baja con botón (POST), para que los escáneres de enlaces no actúen por la persona.
- Cada correo incluye «Detrás de este email»: trigger, condición, segmentación, tecnología, objetivo, skills y variante.

| Flujo | Disparador | Cuándo | Se detiene si |
|---|---|---|---|
| 000 Confirmación | Formulario de suscripción | Inmediato | — |
| 001 Bienvenida (A/B de asunto) | Confirmación | Inmediato | Baja |
| 002 Contenido por interés | Bienvenida | +2 días | Baja o entrevista |
| 004 Caso relevante | Bienvenida | +5 días | Baja o entrevista |
| 003 Carrito abandonado | Entrevista iniciada sin terminar (con permiso) | +24 h | Entrevista completada o baja |
| 005 Solicitud recibida + aviso a Nelson | Entrevista completada | Inmediato | — |

Reglas: máximo 1 correo de marketing cada 20 h · List-Unsubscribe de un clic (RFC 8058) · rebotes y reclamos (webhook firmado de Resend) dan de baja · honeypot + rate limit con hash de IP.

**Arquitectura:** `lib/server/*` (Neon, Resend por REST, flujos), `lib/email/templates.ts` (plantillas puras compartidas con el simulador), `content/automation.ts` (intereses y flujos). Las tablas se crean solas (`create table if not exists`) en la primera llamada.

**Rutas API:** `POST /api/subscribe`, `POST /api/subscribe/confirm`, `POST /api/unsubscribe`, `POST /api/booking/start`, `POST /api/booking/complete`, `GET /api/cron/flows` (Bearer CRON_SECRET; Vercel Cron diario en `vercel.json`), `POST /api/webhooks/resend`, `GET /api/health` (solo booleanos).

En el plan Hobby de Vercel el cron corre una vez al día; además, cada interacción procesa pasos vencidos. Por eso un correo «+24 h» puede llegar hasta un día más tarde.

**Conservación (12 meses):** el mismo cron elimina cada día las solicitudes de reunión y entrevista, los diagnósticos, el registro de envíos y los eventos de entrega con más de 12 meses, las suscripciones dadas de baja hace más de 12 meses y las pendientes nunca confirmadas (`lib/server/retention.ts`). Las suscripciones activas se conservan.


## Funcionalidades de la Fase 3 · Medición

Estado: **en prueba** hasta acumular datos reales en producción.

- **Consentimiento:** aviso propio (Sí / No), revocable desde «Preferencias de medición» en el pie. Respeta Global Privacy Control. Sin consentimiento no se envía ningún evento.
- **Medición propia:** `track()` envía eventos en lotes (`sendBeacon`) a `POST /api/events`, que guarda solo eventos y propiedades de una lista permitida (`content/measurement.ts`) en la tabla `events` de Neon. Sin IP ni user agent; el identificador de sesión es aleatorio por pestaña.
- **GA4 opcional:** con `NEXT_PUBLIC_GA_ID` se carga gtag solo tras el consentimiento (publicidad denegada).
- **Panel público** `/lab/resultados` (ISR cada 10 min): resultado de EXP-001 con prueba z de dos proporciones y regla de decisión fijada de antemano (≥ 200 sesiones por variante y p < 0,05), funnel de la automatización, páginas e interacciones.
- **Excluir tus visitas:** abre el sitio una vez con `?interno=1` (se recuerda en ese navegador; `?interno=0` lo revierte). Las vistas forzadas `?variante=A|B` no cuentan para el experimento.

## Funcionalidades de la Fase 5 · Asistente con IA

Estado: **en prueba** hasta validarlo con la clave real en producción.

- Integrado en `/diagnostico-ia` (antes `/lab/asistente`, que ahora redirige con 308).
- **Fuente única:** `lib/server/knowledge.ts` genera la base de conocimiento desde `content/*.ts` (perfil, trayectoria, proyectos, cifras con su estado de verificación, skills, liderazgo y módulos del laboratorio). Si un dato no está en el contenido, el asistente responde que el sitio no lo publica.
- **Reglas:** no inventa cargos, fechas, títulos ni resultados; cita las cifras como reportadas; separa datos publicados por un proyecto de logros de Nelson; no presenta demos como resultados; no responde sobre datos personales ni salario.
- **API:** `POST /api/assistant` (Claude vía `@anthropic-ai/sdk`, streaming de texto plano). Prompt caching sobre las reglas + base de conocimiento (deterministas). Fallback del servidor ante rechazos.
- **Costo:** 10 preguntas / 10 min y 30 / día por visitante (hash de IP), tope global diario `ASSISTANT_DAILY_CAP` (200 por defecto), máximo 2.000 tokens de salida por respuesta, preguntas de hasta 500 caracteres e historial de 8 mensajes. La tabla `assistant_log` guarda solo tokens y estado, nunca el texto.
- **Variables:** `GEMINI_API_KEY` (principal; modelo en `GEMINI_MODEL`, por defecto `gemini-flash-latest`) o `ANTHROPIC_API_KEY` (respaldo), `ASSISTANT_DAILY_CAP`, `ASSISTANT_DISABLED=1` para apagarlo. `GET /api/health` muestra `configured.assistant`.

## Preparación para agentes de IA (GEO)

- **Markdown por negociación** (`proxy.ts` + `/api/md`): cualquier página pedida con `Accept: text/markdown` responde Markdown (`Content-Type: text/markdown`, `Vary: Accept`) desde el mismo contenido (`lib/agent-markdown.ts`). También `/ruta.md` e `/index.md`. Rutas inexistentes: 404 con cuerpo Markdown que enlaza a llms.txt y al sitemap. Los navegadores siguen recibiendo HTML.
- **llms.txt** con secciones «When to use» y «How to use» (`content/agents.ts`) y **llms-full.txt** con todos los hechos del sitio.
- **JSON-LD**: Person con `contactPoint` (recruiting) y `address` (solo ciudad y país, ya publicados).
- **Rutas estándar**: `/about`, `/contact`, `/privacy` redirigen (308) a las páginas en español.
- **Marketing X-Ray → pestaña «IA · GEO»**: consulta en vivo lo que recibe un agente en cada URL.
- **Pruebas**: `npm test` (negociación de Accept) y `npm run check:agents -- https://nelsongonzalez.online` (verifica todos los endpoints de un despliegue).

## Fase 6 · Insights (en curso)

Los artículos viven en `content/insights.ts` (sin CMS externo: cada cambio pasa por Git y por Vercel). Cada artículo responde **una pregunta concreta** con una respuesta directa al inicio, para que buscadores y asistentes de IA puedan citarla.

**Cómo publicar un Insight**

1. Agrega un objeto al arreglo `insights` con `status: "borrador"`. Campos: `slug`, `question` (termina en «?»), `answer` (30–90 palabras, la respuesta directa), `description` (70–160 caracteres), `topic`, `publishedAt` / `updatedAt` (AAAA-MM-DD), `sections` (cada una con su pregunta y párrafos), `evidence` (fuentes enlazables) y `relatedProjects` (slugs de `content/projects.ts`).
2. Haz push: el borrador se ve en los *preview deploys* de Vercel con una franja «Borrador», queda `noindex` y no entra en el sitemap, llms.txt ni la versión Markdown pública. En producción no se muestra.
3. `npm test` valida los publicados (largo de respuesta y descripción, fechas, al menos una fuente, proyectos existentes, slugs únicos).
4. Cuando esté revisado, cambia a `status: "publicado"`. Al existir el primero, `/insights` pasa a indexable y el artículo aparece en sitemap, llms.txt, `/insights` en Markdown y con JSON-LD `BlogPosting` (autor y editor: Nelson).

Reglas: solo cifras y casos que Nelson pueda respaldar; si un dato no tiene fuente, no se publica. `editorialBacklog` (mismo archivo) lista 7 preguntas propuestas a partir de la experiencia ya verificada; no se publican ni se muestran.

Variable opcional: `INSIGHTS_DRAFTS=0` oculta los borradores también en preview.

**Grafo de entidades (JSON-LD):** cada empresa del portafolio es una `Organization` con `founder` → Nelson (`#person`); InboundMarketingChile es un `Blog` con `author` → Nelson; Avizora, AnalizaText y Borra-me suman un `SoftwareApplication` con `creator` → Nelson y `provider` → la empresa. Así la relación se declara en la dirección que define schema.org.

## Auditoría de visibilidad en IA (GEO / LLMO)

- **`/auditoria-visibilidad-ia`**: el visitante ingresa sitio, marca, tres palabras clave, país y ciudad (y, opcionalmente, plataforma, industria, público, negocio, competidores, contenido y perfil de Google). Acepta `?sitio=` y `?marca=` para precargar.
- **Paso 1 · `/api/geo/scan`** (sin IA): lee la portada, robots.txt, sitemap y llms.txt con `lib/server/safe-fetch.ts` (solo http/https y puertos estándar, rechaza IP internas en cada conexión y en cada redirección, máx. 4 redirecciones, tiempo y tamaño limitados). Los chequeos, pesos y el puntaje están en `content/geo.ts` y se publican en la página. Si el sitio no responde, no se guarda nada ni se consulta a la IA.
- **Paso 2 · `/api/geo/ask`** (una llamada por palabra clave y motor): pregunta a ChatGPT (Responses API de OpenAI con `web_search`) y a Gemini (con Google Search), como lo haría un cliente y sin nombrar la marca; detecta mención, cita y competidores. Cada respuesta indica qué IA respondió. Claude solo responde si no hay claves de OpenAI ni de Google (`lib/server/llm.ts`).
- **Paso 3 · `/api/geo/report`** (Gemini; Claude como respaldo): diagnóstico y plan de solución con salida estructurada (JSON Schema) a partir de las mediciones. Sin precios.
- **`/api/geo/send`**: envío opcional a Nelson (flujo 008); nombre y correo viajan solo en el correo.
- Costos y abuso: 4 auditorías por hora y 10 al día por IP; cada llamada a la IA cuenta para `ASSISTANT_DAILY_CAP`. Variables: `OPENAI_API_KEY` (ChatGPT, modelo en `OPENAI_MODEL`, por defecto `gpt-5-mini`) y `GEMINI_API_KEY` (Gemini y el informe). Con ambas, cada palabra clave se pregunta a los dos (6 respuestas por auditoría) y la página invita a conversar para conocer las otras IA. Sin ninguna, usa `ANTHROPIC_API_KEY` como respaldo; sin claves, entrega solo la parte técnica con sus soluciones.
- Tabla `geo_audits`, borrada a los 12 meses por el cron.
- Prueba local con sitios en 127.0.0.1: `GEO_ALLOW_PRIVATE=1` (no tiene efecto en Vercel).

## Panel privado (/admin)

- `/admin`: estadísticas propias del sitio (sesiones medidas, páginas, interacciones, CTAs, embudo diagnóstico → auditoría → lead → reserva, últimos leads/reservas/auditorías, uso de IA y correos), por 7, 30 o 90 días. Muestra datos personales de leads: solo dentro del panel.
- `/admin/prospectos`: escáner de prospectos. Lee la portada con ZenRows (navegador con JavaScript; si el sitio bloquea, proxy residencial de Chile), arma la huella digital (plataforma, analítica y píxeles, email marketing, chat, agenda, WhatsApp, SEO básico, robots/sitemap/llms.txt), detecta oportunidades por reglas con evidencia (`content/prospect.ts`) y Gemini las prioriza y aterriza al negocio. Luego redacta un email frío (3 asuntos, cuerpo, un enlace coherente del sitio con UTM, CTA a `/agendar-reunion`, firma y línea de baja) con botón «Abrir en Gmail» (ventana de redacción precargada; nunca envía). Los prospectos se guardan 12 meses o hasta borrarlos.
- Fuera de buscadores (`noindex`, `robots.txt`), del sitemap, de llms.txt y del Markdown para agentes; el panel no se mide ni muestra el banner de cookies.
- Variables:
  - `ADMIN_EMAIL`: correo de acceso.
  - `ADMIN_PASSWORD`: contraseña de acceso (mínimo 8 caracteres). Vive solo en Vercel; nunca en el repositorio. Cambiarla cierra todas las sesiones.
  - Opcionales, más seguras: `ADMIN_PASSWORD_HASH` (la contraseña cifrada con scrypt, que reemplaza a `ADMIN_PASSWORD`; se genera con
    `node -e 'const c=require("crypto");const s=c.randomBytes(16);c.scrypt(process.argv[1],s,32,(e,h)=>console.log("scrypt$"+s.toString("base64url")+"$"+h.toString("base64url")))' 'TU-CONTRASEÑA'`)
    y `ADMIN_SESSION_SECRET` (32+ caracteres aleatorios para firmar la sesión; si falta, se deriva de la contraseña).
  - `ZENROWS_API_KEY`: lectura de sitios (≈5 créditos por escaneo; 25 más si hay que usar proxy residencial).
- Seguridad: cookie `HttpOnly` y `Secure` de 7 días firmada con HMAC, login con 5 intentos cada 15 minutos por IP, API del panel exige sesión y mismo origen.

## Activos digitales de growth

- **`/activos-growth`**: vitrina de 19 herramientas, scans, experiencias y estudios publicados en los proyectos, agrupados por objetivo (`content/growth-assets.ts`). Cada ficha: dolor, cómo funciona, objetivo, por qué funciona y solo datos que publica el propio activo.
- Presentación animada de seis principios (`components/growth/GrowthDeck.tsx`), mazo de capturas en el hero y capturas largas que se recorren solas en pantalla (`ShotFrame`). Con movimiento reducido todo queda fijo; sin JS todo el texto sigue en el HTML.
- Capturas en `public/activos/` (`{clave}.webp` 960×600 y `{clave}-largo.webp` 720 px de ancho). Para actualizarlas, volver a capturar la página pública y reemplazar el archivo.
- Eventos `growth_filter` y `growth_asset_open`. Enlazada en el menú Herramientas, la portada, el pie, el laboratorio, llms.txt y la versión Markdown.

## Reorientación comercial · Fase E (diagnóstico con IA)

- **`/diagnostico-ia`**: preguntas progresivas (`content/diagnosis.ts`, se adaptan a las respuestas) → `/api/diagnosis` genera un informe con salida estructurada (JSON Schema), sin precios, que termina en agendar con la modalidad sugerida.
- Se basa solo en las respuestas: no visita el sitio del visitante. Guarda respuestas e informe en `diagnoses`, sin datos de contacto.
- Envío opcional a Nelson (`/api/diagnosis/send`, flujo 007): nombre y correo viajan solo en el correo.
- El asistente se integró aquí: chat debajo que responde sobre Nelson y, tras el diagnóstico, sobre el informe. `/lab/asistente` redirige (308).
- Usa `GEMINI_API_KEY` (o `ANTHROPIC_API_KEY` como respaldo; y `NOTIFY_EMAIL` para el envío). Sin la clave, la página ofrece agendar directamente.

## Reorientación comercial · Fase D (ecosistema de datos)

- **`/ecosistema-de-datos`**: BaseDeDatosChile, Avizora y Findatos con captura real, cifras publicadas (de `publishedFacts`) y aplicaciones. Contenido en `content/ecosystem.ts`.
- Demo de siete pasos por industria (`components/EcosystemDemo.tsx`, ejemplo ficticio, evento `ecosystem_industry`).
- Uso responsable en cuatro líneas, sin afirmaciones legales genéricas. Única integración declarada: Findatos → Avizora.
- Conectado a nav, sitemap, Markdown, llms.txt, asistente, briefs (BRIEF-ECOSYSTEM) y X-Ray (ECO-001).

## Reorientación comercial · Fase B (servicios)

- **`content/services.ts`**: tres servicios (dirección de marketing externa / Fractional CMO, proyectos de crecimiento digital, asesoría estratégica), preguntas frecuentes comerciales y el bloque «¿Qué podemos construir para tu empresa?» de cada proyecto. Sin precios, sin duraciones inventadas y sin casos de clientes: la evidencia son proyectos propios y métricas con ficha. Un test lo comprueba.
- **`/servicios`** (CollectionPage + Service + FAQPage) y **`/servicios/[slug]`** (Service): para quién, señales, incluye, entregables, pasos, qué no incluye, evidencia y CTA.
- Los CTA llevan a `/agendar-reunion?modalidad=…`: el formulario abre con la modalidad elegida y salta al paso «Tu empresa».
- «Servicios» en la navegación (Insights se oculta bajo 1280 px para que el menú quepa), enlaces en «¿Hacemos match?», sitemap, Markdown, llms.txt, asistente y X-Ray (`SERV-001`, briefs por servicio).
- Las cifras de cada proyecto enlazan a su métrica (`reportedResults[].metric`) y muestran su estado real: documentada o reportada.

## Reorientación comercial · Fase A (mensaje y base)

El sitio pasa de campaña de búsqueda laboral a plataforma de captación de clientes. La incorporación permanente queda como alternativa secundaria (`site.careerOpportunities.open` en `content/site.ts` muestra u oculta los enlaces a `/entrevista`, que sigue publicada e indexable).

- **Posicionamiento** (`content/site.ts`): etiqueta, rol, conceptos (Fractional CMO, Growth Marketing Consultant…), propuesta de valor, title y description. Alimenta hero, JSON-LD (`jobTitle`, `contactPoint` de ventas y de selección), Markdown, llms.txt y el asistente.
- **Portada**: hero con CTA principal «Agenda una reunión conmigo», secundario hacia el asistente con IA y enlace discreto a proyectos; cuatro pilares conectados (`components/Pillars.tsx`, `content/pillars.ts`); manifiesto nuevo; cierre «¿Hacemos match?» comercial.
- **CTA permanente**: botón «Agendar reunión» en la navegación (desde tablet), en el menú móvil y una barra fija en móvil que aparece tras el hero (se oculta con X-Ray activo y en la propia página de agenda).
- **`/agendar-reunion`**: calendario de Cal.com (`site.bookingUrl` / `site.calLink`) que se carga solo al pedirlo. La confirmación que se muestra viene de Cal.com (`bookingSuccessful`); no se simula. Eventos: `meeting_started`, `meeting_calendar_load`, `meeting_booked`.
- **A/B**: `EXP-002 · Propuesta de valor comercial` (A: «No solo te asesoro. También lo hago.» · B: «Estrategia, datos e inteligencia artificial para hacer crecer tu empresa.»). Métrica primaria: clic en agendar reunión. `EXP-001` queda **archivado**: cada experimento cuenta solo dentro de su ventana (`endedAt`), con su propia clave de asignación, así los datos laborales y comerciales no se mezclan. `tests/experiments.test.ts` lo valida.

Siguientes fases: B (servicios y casos), C (formulario por modalidad y briefing), D (ecosistema de datos), E (diagnóstico con IA), F (flujos y dashboard comercial), G (soluciones y lab).

**Formulario previo a la reunión** (adelantado de la fase C): en `/agendar-reunion` el calendario aparece después de tres pasos (`components/LeadFlow.tsx`): modalidad → empresa → desafío, plazo y presupuesto estimado (opcional). Las opciones y los rangos de presupuesto se editan en `content/leadForm.ts` y el servidor (`/api/leads`) valida contra ellos. Se guarda en la tabla `leads`, Nelson recibe un **briefing** por correo (flujo 006, requiere `NOTIFY_EMAIL` y Resend) y el calendario de Cal.com se abre con nombre, correo y un resumen precargados. Si Cal.com confirma la reserva, el prospecto pasa a estado `reunion`. El envío también cancela los correos de marketing pendientes de esa dirección. Eventos: `lead_started`, `lead_step`, `lead_submitted`, `meeting_booked`.

