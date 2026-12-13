export type Chapter = {
  n: string;
  title: string;
  summary: string;
  body: string[];
  projects?: { label: string; href: string }[];
  /** Fechas: solo las confirmadas por Nelson. */
  period?: string;
};

export const chapters: Chapter[] = [
  {
    n: "01",
    title: "Diseño y tecnología",
    summary: "Formación en diseño y en Diseño y Programación Multimedia en INACAP.",
    period: "≈ 2010",
    body: [
      "Todo empezó por el diseño. Después llegó la programación multimedia en INACAP, donde la estética se encontró con la lógica.",
      "Esa doble base —crear y construir— sigue presente en cada proyecto: pensar la experiencia y, al mismo tiempo, saber cómo se implementa.",
    ],
  },
  {
    n: "02",
    title: "El comienzo del marketing digital",
    summary: "Desarrollo web, Community Management y especialización en publicidad digital.",
    period: "≈ 2011",
    body: [
      "Los primeros pasos fueron desarrollando páginas web. Alrededor de 2011 llegó el primer rol en marketing digital: Community Manager en Brasil Cacao.",
      "Desde ahí, la especialización: SEO, Google AdWords, publicidad digital y gestión de cuentas en industrias como telecomunicaciones, retail y automotoras.",
    ],
  },
  {
    n: "03",
    title: "La revolución del inbound marketing",
    summary: "Brian Halligan, HubSpot, InboundMarketingChile.cl, divulgación y contenidos.",
    body: [
      "Después de asistir a una conferencia de Brian Halligan, fundador de HubSpot —quien le entregó y autografió su libro—, Nelson detectó que la metodología inbound todavía era poco conocida en Chile.",
      "Así nació InboundMarketingChile.cl, un blog para educar al mercado. Vinieron columnas en Startup Daily, charlas en la Universidad Mayor y desarrollo de contenidos para empresas y plataformas, incluida Entel.",
    ],
    projects: [{ label: "InboundMarketingChile.cl", href: "/proyectos/inbound-marketing-chile" }],
  },
  {
    n: "04",
    title: "Emprender y liderar",
    summary: "TuCumpleañosFeliz.cl y las primeras experiencias dirigiendo equipos de desarrollo y ventas.",
    body: [
      "TuCumpleañosFeliz.cl conectó a personas que celebraban con proveedores y ofertas. Fue inbound marketing antes de la IA: más de 50.000 suscriptores reportados y cerca de 2.000 visitas diarias.",
      "También fue la primera escuela de liderazgo: coordinar desarrollo, ventas y operación al mismo tiempo.",
    ],
    projects: [{ label: "TuCumpleañosFeliz.cl", href: "/proyectos/tucumpleanosfeliz" }],
  },
  {
    n: "05",
    title: "Convertir marketing en ingresos",
    summary: "BaseDeDatosChile.cl, ecommerce, automatización y crecimiento comercial.",
    body: [
      "BaseDeDatosChile.cl comenzó en Wix, migró a Shopify y hoy opera sobre una plataforma propia desarrollada con IA.",
      "Durante la pandemia, cuando las empresas buscaban canales digitales de adquisición, alcanzó USD 15.000 de facturación mensual y más de 1.000 clientes (cifras reportadas).",
    ],
    projects: [{ label: "BaseDeDatosChile.cl", href: "/proyectos/basededatoschile" }],
  },
  {
    n: "06",
    title: "De los datos a la inteligencia comercial",
    summary: "Findatos.com y Avizora.cl: de buscar información a interpretar señales empresariales.",
    body: [
      "Findatos.com llevó la búsqueda de información a un producto digital con monetización por acceso.",
      "Avizora.cl dio el salto siguiente: dejar de vender listas y empezar a detectar acontecimientos empresariales que pueden convertirse en oportunidades B2B.",
    ],
    projects: [
      { label: "Findatos.com", href: "/proyectos/findatos" },
      { label: "Avizora.cl", href: "/proyectos/avizora" },
    ],
  },
  {
    n: "07",
    title: "La revolución de la IA",
    summary: "Productos digitales, automatización, producción creativa y reducción de costos.",
    body: [
      "Con IA, el costo y el tiempo de convertir una idea en producto cambiaron radicalmente. Analizatext y Bórrame se construyeron con una fracción del presupuesto que antes exigía un proyecto similar.",
      "SinAdicciones.org mostró el otro lado: IA y automatización al servicio del crecimiento orgánico y del impacto social.",
    ],
    projects: [
      { label: "SinAdicciones.org", href: "/proyectos/sinadicciones" },
      { label: "Analizatext.com", href: "/proyectos/analizatext" },
      { label: "Borra-me.com", href: "/proyectos/borrame" },
    ],
  },
  {
    n: "08",
    title: "El próximo desafío",
    summary: "Llevar esta experiencia a una organización que valore innovación, creatividad y resultados.",
    body: [
      "Después de 15 años construyendo negocios digitales, el siguiente capítulo no se escribe solo.",
      "Se escribe dentro de un equipo que quiera evolucionar con estrategia, creatividad, datos y tecnología.",
    ],
  },
];
