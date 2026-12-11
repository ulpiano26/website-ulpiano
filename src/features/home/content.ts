import { andalusiaGuidePath } from "@/features/fiscalidad/andalusia";
/**
 * Contenido de la home (ES y CA). Mismo contenido en los dos idiomas.
 * Solo lo que existe hoy en el producto (ver BRIEF de la tarea landing-rediseno, 02-12-2026):
 * nada de cifras de impacto, logos ni testimonios sin fuente.
 * Los nombres y cifras de las demostraciones animadas son inventados y se marcan como ejemplo.
 */
import type { IntroVideoContent } from "@/features/intro-video/types";
import { introVideoContentCa, introVideoContentEs } from "@/features/intro-video/content";

export type Locale = "es" | "ca";

type Link = { label: string; href: string };

export type HomeContent = {
  locale: Locale;
  links: {
    demo: string;
    pricing: string;
    ia: string;
    iaClaude: string;
  };
  hero: {
    title: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    claudeLink: string;
    facts: string[];
    panel: {
      title: string;
      meta: string;
      exampleTag: string;
      steps: { label: string; detail: string }[];
      deadlineLabel: string;
      deadlineValue: string;
      chip: string;
      chipDetail: string;
    };
  };
  problem: {
    title: string;
    lead: string;
    points: string[];
    docs: string[];
    folder: string;
    folderDetail: string;
  };
  how: {
    title: string;
    lead: string;
    steps: { id: string; title: string; body: string; link?: Link }[];
    visual: {
      docTitle: string;
      docFields: { key: string; value: string }[];
      treeCaption: string;
      people: { id: string; name: string; role: string; tag?: string }[];
      inventoryTitle: string;
      assets: { name: string; value: string; split: { label: string; pct: number; tone: "a" | "b" | "c" }[] }[];
      shareTitle: string;
      shares: { name: string; pct: number; label: string }[];
      deedLabel: string;
    };
    cta: string;
  };
  video: { title: string; lead: string; player: IntroVideoContent };
  tax: {
    title: string;
    lead: string;
    regimes: { name: string; body: string }[];
    concepts: string[];
    counters: { value: number; label: string }[];
    calc: {
      title: string;
      meta: string;
      rows: { label: string; value: number; kind?: "minus" | "total" | "sub" }[];
      currency: string;
      note: string;
    };
    link: Link;
    modelsLink: Link;
  };
  filing: {
    title: string;
    lead: string;
    regions: { name: string; body: string; status?: string; href?: string }[];
    alertsTitle: string;
    alertsBody: string;
    timeline: { label: string; detail: string }[];
    aroundTitle: string;
    around: string[];
  };
  claude: {
    title: string;
    lead: string;
    can: string[];
    controlTitle: string;
    control: string;
    endpointLabel: string;
    endpoint: string;
    link: string;
    cta: string;
    chat: {
      appLabel: string;
      toolRunning: string;
      toolDone: string;
      pickLabel: string;
      note: string;
      inputPlaceholder: string;
      conversations: {
        id: string;
        question: string;
        tool: string;
        answerIntro: string;
        answerItems?: string[];
        answerOutro?: string;
      }[];
    };
  };
  security: {
    title: string;
    lead: string;
    items: { title: string; body: string }[];
  };
  segments: {
    title: string;
    lead: string;
    tabsLabel: string;
    tabs: {
      id: string;
      label: string;
      shortDesc: string;
      claim: string;
      bullets: string[];
      mockupLabel: string;
      video: string;
      poster: string;
      link: Link;
    }[];
    othersLabel: string;
    others: Link[];
  };
  faq: { title: string; items: { q: string; a: string }[] };
  final: { title: string; lead: string; cta: string; secondary: string };
  schema: { appDescription: string; featureList: string[] };
};

const es: HomeContent = {
  locale: "es",
  links: { demo: "/demo", pricing: "/precios", ia: "/ia", iaClaude: "/ia#claude" },
  hero: {
    title: "Herencias y donaciones, del primer documento a la presentación del impuesto",
    lead:
      "Ulpiano es la plataforma de gestión sucesoria para despachos, asesorías y notarías. Árbol familiar, inventario, legítimas, reparto y el Impuesto de Sucesiones y Donaciones con la ley vigente el día del fallecimiento. Y ahora también desde Claude y ChatGPT.",
    ctaPrimary: "Solicita una demo",
    ctaSecondary: "Ver cómo funciona",
    claudeLink: "Ulpiano dentro de Claude y ChatGPT",
    facts: [
      "ISD de Cataluña, Madrid, Castilla-La Mancha, Andalucía y régimen estatal",
      "Derecho civil catalán y Código civil común",
      "Lectura de documentos con IA europea u OpenAI",
    ],
    panel: {
      title: "Herencia de Teresa Soler",
      meta: "Testada · Derecho civil catalán",
      exampleTag: "Ejemplo",
      steps: [
        { label: "Documentos leídos", detail: "9 de 9" },
        { label: "Árbol familiar", detail: "6 personas" },
        { label: "Inventario y titularidades", detail: "7 bienes" },
        { label: "Legítimas y reparto", detail: "3 herederos" },
        { label: "ISD Cataluña", detail: "Modelos 650 listos" },
      ],
      deadlineLabel: "Plazo voluntario",
      deadlineValue: "Quedan 112 días",
      chip: "Claude · panel_despacho",
      chipDetail: "«¿Qué vence esta semana?»",
    },
  },
  problem: {
    title: "Una herencia no cabe en una hoja de cálculo",
    lead:
      "El árbol familiar está en el libro de familia, los bienes en notas simples y extractos, la voluntad del causante en un testamento de veinte páginas. Y el impuesto depende de la comunidad y de la ley que regía el día del fallecimiento.",
    points: [
      "Los mismos datos, copiados en Word, en Excel y en el correo.",
      "Normativa autonómica que cambia de un año a otro.",
      "Seis meses de plazo que corren aunque falte un papel.",
    ],
    docs: ["DNI", "Libro de familia", "Testamento", "Nota simple", "Últimas voluntades", "Extracto bancario"],
    folder: "Expediente",
    folderDetail: "Todo en un sitio",
  },
  how: {
    title: "Un solo expediente, de los documentos a la escritura",
    lead: "Cada paso parte de lo que ya está en el expediente. Nada se teclea dos veces.",
    steps: [
      {
        id: "documentos",
        title: "La IA lee los documentos",
        body:
          "DNI, libro de familia, notas simples y testamentos, también los largos, cláusula a cláusula. Ulpiano propone los datos y tú los revisas antes de guardarlos.",
        link: { label: "Lectura de documentos", href: "/soluciones/procesamiento-documental" },
      },
      {
        id: "arbol",
        title: "El árbol familiar se dibuja solo",
        body:
          "A partir de los documentos, con cónyuge, descendientes y premuertos. Sobre ese árbol se calculan las legítimas y las cuotas.",
      },
      {
        id: "inventario",
        title: "El inventario, con sus titularidades",
        body:
          "Cada bien con su titularidad real: gananciales, proindiviso, usufructo y nuda propiedad. Ulpiano sabe qué parte entra en la herencia.",
        link: { label: "Planificación sucesoria", href: "/soluciones/planificacion-sucesoria" },
      },
      {
        id: "reparto",
        title: "Escenario, legítimas y reparto",
        body:
          "Herencia testada o intestada, con Derecho civil catalán o Código civil común. Legítimas, reparto y escritura de aceptación a partir de los datos del expediente.",
        link: { label: "Documentación sucesoria", href: "/soluciones/documentacion-sucesoria" },
      },
    ],
    visual: {
      docTitle: "DNI · lectura con IA",
      docFields: [
        { key: "Nombre", value: "Teresa" },
        { key: "Apellidos", value: "Soler Vidal" },
        { key: "Número", value: "12345678-Z" },
        { key: "Fecha de nacimiento", value: "03/05/1941" },
      ],
      treeCaption: "Árbol propuesto desde el libro de familia",
      people: [
        { id: "causante", name: "Teresa", role: "Causante" },
        { id: "conyuge", name: "Andreu", role: "Cónyuge", tag: "Usufructo" },
        { id: "h1", name: "Marta", role: "Hija", tag: "Heredera" },
        { id: "h2", name: "Jordi", role: "Hijo", tag: "Legitimario" },
        { id: "h3", name: "Joan", role: "Hijo · premuerto" },
        { id: "n1", name: "Laia", role: "Nieta", tag: "Legitimaria" },
      ],
      inventoryTitle: "Inventario",
      assets: [
        {
          name: "Vivienda habitual",
          value: "410.000 €",
          split: [
            { label: "Causante 1/2", pct: 50, tone: "a" },
            { label: "Cónyuge 1/2", pct: 50, tone: "c" },
          ],
        },
        {
          name: "Local comercial",
          value: "185.000 €",
          split: [
            { label: "Proindiviso 1/3", pct: 33.33, tone: "a" },
            { label: "Otros titulares", pct: 66.67, tone: "c" },
          ],
        },
        {
          name: "Piso en Girona",
          value: "240.000 €",
          split: [
            { label: "Nuda propiedad", pct: 70, tone: "a" },
            { label: "Usufructo de un tercero", pct: 30, tone: "b" },
          ],
        },
      ],
      shareTitle: "Reparto propuesto",
      shares: [
        { name: "Marta", pct: 83.33, label: "Heredera · 5/6" },
        { name: "Jordi", pct: 8.33, label: "Legítima · 1/12" },
        { name: "Laia", pct: 8.33, label: "Legítima · 1/12" },
      ],
      deedLabel: "Escritura de aceptación · borrador",
    },
    cta: "Verlo con un expediente en una demo",
  },
  video: {
    title: "Un expediente de principio a fin, en 90 segundos",
    lead: "Del primer documento al reparto y los modelos del impuesto, sin cortes.",
    player: introVideoContentEs,
  },
  tax: {
    title: "El impuesto de cada comunidad, con la ley de cada fecha",
    lead:
      "Ulpiano liquida el Impuesto de Sucesiones y Donaciones de cada heredero o donatario con la norma vigente el día del fallecimiento o de la donación. Si la ley ha cambiado desde entonces, se aplica la que tocaba.",
    regimes: [
      { name: "Cataluña", body: "Sucesiones y donaciones con la normativa catalana de cada año." },
      { name: "Comunidad de Madrid", body: "Reducciones y bonificaciones propias de Madrid." },
      { name: "Castilla-La Mancha", body: "Normativa autonómica y comprobación de la autoliquidación." },
      { name: "Andalucía", body: "Cálculo del ISD con normativa andaluza." },
      { name: "Régimen estatal", body: "Ley del impuesto y su reglamento, cuando corresponde aplicar el régimen estatal." },
    ],
    concepts: [
      "Reducciones",
      "Bonificaciones",
      "Ajuar doméstico",
      "Vivienda habitual",
      "Plazos con festivos",
      "Recargos",
    ],
    counters: [
      { value: 5, label: "normativas del impuesto" },
      { value: 2, label: "derechos civiles: catalán y común" },
    ],
    calc: {
      title: "Liquidación · Marta, hija",
      meta: "Ejemplo · Comunidad de Madrid",
      rows: [
        { label: "Base imponible", value: 386400 },
        { label: "Reducciones aplicadas", value: -139000, kind: "minus" },
        { label: "Base liquidable", value: 247400, kind: "sub" },
        { label: "Cuota tributaria", value: 42017.98 },
        { label: "Bonificación 99 %", value: -41597.8, kind: "minus" },
        { label: "A ingresar", value: 420.18, kind: "total" },
      ],
      currency: "€",
      note: "Ejemplo con datos inventados, calculado con el motor de Ulpiano (fallecimiento en 2026).",
    },
    link: { label: "Fiscalidad sucesoria", href: "/soluciones/fiscalidad-sucesoria" },
    modelsLink: { label: "Modelos 650, 651 y 660", href: "/modelos" },
  },
  filing: {
    title: "Documentos y presentación por territorio",
    lead: "La preparación de documentos depende del territorio. La presentación se realiza ante la administración competente.",
    regions: [
      { name: "Cataluña", body: "Modelos 650, 651 y 660 para presentar ante la ATC." },
      {
        name: "Castilla-La Mancha",
        body: "«Preparar en la Junta»: prepara la autoliquidación, la comprueba al céntimo y genera el borrador en PDF con su guía.",
      },
      {
        name: "Comunidad de Madrid",
        body: "Borrador en PDF y guía paso a paso para la Oficina Virtual Tributaria.",
        status: "En desarrollo",
      },
      { name: "Andalucía", body: "Cobertura de cálculo. Consulta los documentos y el canal oficial de presentación en la guía.", href: andalusiaGuidePath.es },
      { name: "Régimen estatal", body: "Cobertura de cálculo cuando aplica la normativa estatal. Consulta los modelos y el canal de la administración competente." },
    ],
    alertsTitle: "Avisos de plazos y sanciones, por correo",
    alertsBody:
      "Ulpiano avisa antes de la prórroga y del fin de plazo, cuenta los festivos y calcula los recargos si el plazo se pasa. También en donaciones.",
    timeline: [
      { label: "Fallecimiento", detail: "Empieza el plazo" },
      { label: "Prórroga", detail: "Aviso por correo" },
      { label: "Fin de plazo", detail: "Aviso por correo" },
      { label: "Fuera de plazo", detail: "Recargo calculado" },
    ],
    aroundTitle: "Y alrededor del expediente",
    around: [
      "Portal del cliente",
      "Solicitudes de documentación",
      "Google Calendar y Drive",
      "HubSpot",
    ],
  },
  claude: {
    title: "Ulpiano, dentro de Claude y ChatGPT",
    lead:
      "Pregunta por tus expedientes en el chat que ya usas. Claude o ChatGPT consultan Ulpiano con tu usuario y responden con tus datos y con los cálculos de los motores de Ulpiano.",
    can: [
      "Consultar y buscar expedientes, también dentro de los PDF",
      "Pedir el resumen de un expediente y el panel de plazos",
      "Liquidar el ISD, calcular legítimas y simular escenarios con los motores de Ulpiano",
      "Leer y subir documentos",
      "Crear y editar, con deshacer, si el despacho lo permite",
    ],
    controlTitle: "Lo controla el despacho",
    control:
      "El despacho activa el conector en el backoffice y cada persona conecta su cuenta con OAuth 2.1 y doble factor. Ve lo mismo que en Ulpiano según su rol, nada más, y todo queda en el registro del despacho.",
    endpointLabel: "Conector remoto (MCP)",
    endpoint: "https://gateway.ulpiano.es/mcp",
    link: "Cómo funciona Ulpiano en Claude",
    cta: "Pide una demo del conector",
    chat: {
      appLabel: "Chat con el conector de Ulpiano",
      toolRunning: "Consultando Ulpiano",
      toolDone: "Ulpiano",
      pickLabel: "Preguntas de ejemplo",
      note: "Conversación de ejemplo con datos inventados.",
      inputPlaceholder: "Pregunta por tus expedientes",
      conversations: [
        {
          id: "plazos",
          question: "¿Qué vence esta semana?",
          tool: "panel_despacho",
          answerIntro: "Esta semana tienes tres plazos:",
          answerItems: [
            "Herencia Lozano · aviso de prórroga, el miércoles.",
            "Herencia Ferrer · fin del plazo voluntario del ISD en Cataluña, el jueves.",
            "Donación Ruiz · presentación del modelo 651, el viernes.",
          ],
        },
        {
          id: "resumen",
          question: "Hazme un resumen del expediente de García",
          tool: "resumen_expediente",
          answerIntro: "Herencia de Josep García, testada, con Derecho civil catalán:",
          answerItems: [
            "Tres herederos y una legitimaria; árbol completo.",
            "Inventario: dos inmuebles y cuatro cuentas, con titularidades revisadas.",
            "ISD de Cataluña: dos de tres modelos 650 listos; falta el certificado de saldos de una cuenta.",
          ],
        },
        {
          id: "usufructo",
          question: "¿Cuánto pagaría la hija si el viudo renuncia al usufructo?",
          tool: "calcular",
          answerIntro:
            "He calculado los dos escenarios con el motor de Ulpiano y la ley catalana vigente el día del fallecimiento.",
          answerItems: ["Con el usufructo del viudo, hereda la nuda propiedad: 20.107,48 €", "Si el viudo renuncia, hereda el pleno dominio: 24.650,81 €", "Diferencia: 4.543,33 € más"],
          answerOutro: "¿Quieres que lo guarde como escenario nuevo en el expediente?",
        },
      ],
    },
  },
  security: {
    title: "Tus expedientes, con las reglas de tu despacho",
    lead: "La IA ayuda a leer y a preguntar. Quién ve qué, y qué se puede cambiar, lo decide el despacho.",
    items: [
      {
        title: "Cada persona, su rol",
        body: "Cada miembro entra con su usuario y ve lo que permite su rol, también desde Claude o ChatGPT.",
      },
      {
        title: "Doble factor",
        body: "La conexión con Claude o ChatGPT usa OAuth 2.1 y verificación en dos pasos.",
      },
      {
        title: "Registro y deshacer",
        body: "Lo que se hace desde el chat queda en el registro del despacho y se puede deshacer.",
      },
      {
        title: "IA europea, si lo prefieres",
        body: "Para leer documentos, el despacho elige proveedor: Mistral, con los datos en la UE, u OpenAI.",
      },
      {
        title: "Cálculos sin IA",
        body: "El impuesto, las legítimas y las simulaciones los calculan los motores de Ulpiano, no un modelo de lenguaje.",
      },
      {
        title: "El despacho decide",
        body: "El conector solo funciona si el despacho lo activa, y crear o editar desde el chat es opcional.",
      },
    ],
  },
  segments: {
    title: "Para quien lleva herencias cada semana",
    lead: "Elige tu perfil y mira qué cambia en tu día a día.",
    tabsLabel: "Perfiles profesionales",
    tabs: [
      {
        id: "despachos",
        label: "Despachos",
        shortDesc: "Legítimas, reparto y escritura",
        claim: "Del encargo a la escritura de aceptación, en un solo expediente.",
        bullets: [
          "Derecho civil catalán y Código civil común",
          "Legítimas y reparto con usufructos y proindivisos",
          "Escritura de aceptación a partir de los datos del expediente",
        ],
        mockupLabel: "Árbol familiar",
        video: "/videos/despachos.mp4",
        poster: "/videos/despachos-poster.jpg",
        link: { label: "Ulpiano para despachos", href: "/pensado-para/despachos" },
      },
      {
        id: "asesorias",
        label: "Asesorías",
        shortDesc: "ISD por comunidad y plazos",
        claim: "El impuesto de cada heredero, con la ley de la fecha del fallecimiento.",
        bullets: [
          "Cataluña, Madrid, Castilla-La Mancha, Andalucía y régimen estatal",
          "Reducciones, bonificaciones, ajuar y vivienda habitual",
          "Avisos de prórroga, fin de plazo y recargos por correo",
        ],
        mockupLabel: "Motor fiscal del ISD",
        video: "/videos/asesorias.mp4",
        poster: "/videos/asesorias-poster.jpg",
        link: { label: "Ulpiano para asesorías", href: "/pensado-para/asesorias" },
      },
      {
        id: "notarias",
        label: "Notarías",
        shortDesc: "Expediente ordenado antes de la firma",
        claim: "El expediente ordenado antes de llegar a la firma.",
        bullets: [
          "Árbol familiar y titularidades desde los documentos",
          "Solicitudes de documentación y portal del cliente",
          "Escritura de aceptación a partir de los datos",
        ],
        mockupLabel: "Panel de expedientes",
        video: "/videos/notarias.mp4",
        poster: "/videos/notarias-poster.jpg",
        link: { label: "Ulpiano para notarías", href: "/pensado-para/notarias" },
      },
    ],
    othersLabel: "También para",
    others: [
      { label: "Family office", href: "/pensado-para/family-office" },
      { label: "Funerarias", href: "/pensado-para/funerarias" },
      { label: "Aseguradoras", href: "/pensado-para/aseguradoras" },
    ],
  },
  faq: {
    title: "Preguntas frecuentes",
    items: [
      {
        q: "¿Qué comunidades autónomas cubre Ulpiano?",
        a: "El Impuesto de Sucesiones y Donaciones de Cataluña, la Comunidad de Madrid, Castilla-La Mancha, Andalucía y el régimen estatal, siempre con la ley vigente el día del fallecimiento o de la donación. En la parte civil, herencias testadas e intestadas con Derecho civil catalán o Código civil común.",
      },
      {
        q: "¿Sirve también para donaciones?",
        a: "Sí. Ulpiano liquida donaciones con su normativa, prepara el modelo 651 en Cataluña y envía avisos de plazo también para donaciones.",
      },
      {
        q: "¿Ulpiano prepara la presentación del impuesto?",
        a: "En Cataluña prepara los modelos 650, 651 y 660 para presentarlos ante la ATC. En Castilla-La Mancha, «Preparar en la Junta» prepara la autoliquidación, la comprueba al céntimo y genera el borrador en PDF con una guía. Para la Comunidad de Madrid, el borrador en PDF y la guía paso a paso para la Oficina Virtual Tributaria están en desarrollo. En Andalucía y en el régimen estatal, la cobertura descrita es de cálculo. La presentación se realiza ante la administración competente.",
      },
      {
        q: "¿Qué es Ulpiano en Claude y ChatGPT?",
        a: "Es un conector MCP remoto (https://gateway.ulpiano.es/mcp). El despacho lo activa en el backoffice y cada miembro conecta su Claude o ChatGPT con su usuario de Ulpiano, con OAuth 2.1 y doble factor. Desde el chat puede consultar y buscar expedientes, también dentro de los PDF, pedir resúmenes, ver los plazos, hacer cálculos con los motores de Ulpiano y leer o subir documentos. Solo ve y hace lo que permite su rol, y todo queda en el registro del despacho.",
      },
      {
        q: "¿La IA calcula el impuesto o las legítimas?",
        a: "No. Los cálculos los hacen los motores de Ulpiano, también cuando se piden desde Claude o ChatGPT. La IA lee documentos y ayuda a consultar; las cifras salen del motor.",
      },
      {
        q: "¿Quién procesa los documentos que lee la IA?",
        a: "El despacho elige el proveedor: uno europeo (Mistral, con los datos en la UE) u OpenAI.",
      },
      {
        q: "¿Cómo es la demo?",
        a: "Son 25 minutos sobre el producto, con un caso real del sector. Sin presentación comercial.",
      },
    ],
  },
  final: {
    title: "Trae un expediente y míralo en Ulpiano",
    lead: "25 minutos sobre el producto, con un caso real del sector. Sin presentación comercial.",
    cta: "Solicita una demo",
    secondary: "Ver precios",
  },
  schema: {
    appDescription:
      "Plataforma de gestión sucesoria para despachos, asesorías y notarías: árbol familiar, inventario con titularidades, legítimas, reparto, escritura de aceptación e Impuesto de Sucesiones y Donaciones de Cataluña, Madrid, Castilla-La Mancha, Andalucía y régimen estatal. Conector MCP para Claude y ChatGPT.",
    featureList: [
      "Lectura de documentos con IA",
      "Árbol familiar desde documentos",
      "Inventario con titularidades: gananciales, proindiviso, usufructo y nuda propiedad",
      "Escenarios testados e intestados con Derecho civil catalán y Código civil común",
      "Legítimas, reparto y escritura de aceptación",
      "Impuesto de Sucesiones y Donaciones de Cataluña, Madrid, Castilla-La Mancha, Andalucía y régimen estatal",
      "Modelos 650, 651 y 660 de Cataluña",
      "Avisos de plazos y sanciones por correo",
      "Conector MCP para Claude y ChatGPT",
    ],
  },
};

const ca: HomeContent = {
  locale: "ca",
  links: { demo: "/ca/demo", pricing: "/ca/preus", ia: "/ca/ia", iaClaude: "/ca/ia#claude" },
  hero: {
    title: "Herències i donacions, del primer document a la presentació de l'impost",
    lead:
      "Ulpiano és la plataforma de gestió successòria per a despatxos, assessories i notaries. Arbre familiar, inventari, llegítimes, repartiment i l'Impost sobre Successions i Donacions amb la llei vigent el dia de la defunció. I ara també des de Claude i ChatGPT.",
    ctaPrimary: "Sol·licita una demo",
    ctaSecondary: "Veure com funciona",
    claudeLink: "Ulpiano dins de Claude i ChatGPT",
    facts: [
      "ISD de Catalunya, Madrid, Castella-la Manxa, Andalusia i règim estatal",
      "Dret civil català i Codi civil comú",
      "Lectura de documents amb IA europea o OpenAI",
    ],
    panel: {
      title: "Herència de Teresa Soler",
      meta: "Testada · Dret civil català",
      exampleTag: "Exemple",
      steps: [
        { label: "Documents llegits", detail: "9 de 9" },
        { label: "Arbre familiar", detail: "6 persones" },
        { label: "Inventari i titularitats", detail: "7 béns" },
        { label: "Llegítimes i repartiment", detail: "3 hereus" },
        { label: "ISD Catalunya", detail: "Models 650 a punt" },
      ],
      deadlineLabel: "Termini voluntari",
      deadlineValue: "Queden 112 dies",
      chip: "Claude · panel_despacho",
      chipDetail: "«Què venç aquesta setmana?»",
    },
  },
  problem: {
    title: "Una herència no cap en un full de càlcul",
    lead:
      "L'arbre familiar és al llibre de família, els béns en notes simples i extractes, la voluntat del causant en un testament de vint pàgines. I l'impost depèn de la comunitat i de la llei que regia el dia de la defunció.",
    points: [
      "Les mateixes dades, copiades al Word, a l'Excel i al correu.",
      "Normativa autonòmica que canvia d'un any a l'altre.",
      "Sis mesos de termini que corren encara que falti un paper.",
    ],
    docs: ["DNI", "Llibre de família", "Testament", "Nota simple", "Últimes voluntats", "Extracte bancari"],
    folder: "Expedient",
    folderDetail: "Tot en un lloc",
  },
  how: {
    title: "Un sol expedient, dels documents a l'escriptura",
    lead: "Cada pas parteix del que ja és a l'expedient. Res no s'escriu dues vegades.",
    steps: [
      {
        id: "documentos",
        title: "La IA llegeix els documents",
        body:
          "DNI, llibre de família, notes simples i testaments, també els llargs, clàusula per clàusula. Ulpiano proposa les dades i tu les revises abans de desar-les.",
        link: { label: "Lectura de documents", href: "/ca/solucions/processament-documental" },
      },
      {
        id: "arbol",
        title: "L'arbre familiar es dibuixa sol",
        body:
          "A partir dels documents, amb cònjuge, descendents i premorts. Sobre aquest arbre es calculen les llegítimes i les quotes.",
      },
      {
        id: "inventario",
        title: "L'inventari, amb les seves titularitats",
        body:
          "Cada bé amb la seva titularitat real: guanys, proindivís, usdefruit i nua propietat. Ulpiano sap quina part entra a l'herència.",
        link: { label: "Planificació successòria", href: "/ca/solucions/planificacio-successoria" },
      },
      {
        id: "reparto",
        title: "Escenari, llegítimes i repartiment",
        body:
          "Herència testada o intestada, amb Dret civil català o Codi civil comú. Llegítimes, repartiment i escriptura d'acceptació a partir de les dades de l'expedient.",
        link: { label: "Documentació successòria", href: "/ca/solucions/documentacio-successoria" },
      },
    ],
    visual: {
      docTitle: "DNI · lectura amb IA",
      docFields: [
        { key: "Nom", value: "Teresa" },
        { key: "Cognoms", value: "Soler Vidal" },
        { key: "Número", value: "12345678-Z" },
        { key: "Data de naixement", value: "03/05/1941" },
      ],
      treeCaption: "Arbre proposat des del llibre de família",
      people: [
        { id: "causante", name: "Teresa", role: "Causant" },
        { id: "conyuge", name: "Andreu", role: "Cònjuge", tag: "Usdefruit" },
        { id: "h1", name: "Marta", role: "Filla", tag: "Hereva" },
        { id: "h2", name: "Jordi", role: "Fill", tag: "Legitimari" },
        { id: "h3", name: "Joan", role: "Fill · premort" },
        { id: "n1", name: "Laia", role: "Néta", tag: "Legitimària" },
      ],
      inventoryTitle: "Inventari",
      assets: [
        {
          name: "Habitatge habitual",
          value: "410.000 €",
          split: [
            { label: "Causant 1/2", pct: 50, tone: "a" },
            { label: "Cònjuge 1/2", pct: 50, tone: "c" },
          ],
        },
        {
          name: "Local comercial",
          value: "185.000 €",
          split: [
            { label: "Proindivís 1/3", pct: 33.33, tone: "a" },
            { label: "Altres titulars", pct: 66.67, tone: "c" },
          ],
        },
        {
          name: "Pis a Girona",
          value: "240.000 €",
          split: [
            { label: "Nua propietat", pct: 70, tone: "a" },
            { label: "Usdefruit d'un tercer", pct: 30, tone: "b" },
          ],
        },
      ],
      shareTitle: "Repartiment proposat",
      shares: [
        { name: "Marta", pct: 83.33, label: "Hereva · 5/6" },
        { name: "Jordi", pct: 8.33, label: "Llegítima · 1/12" },
        { name: "Laia", pct: 8.33, label: "Llegítima · 1/12" },
      ],
      deedLabel: "Escriptura d'acceptació · esborrany",
    },
    cta: "Veure-ho amb un expedient en una demo",
  },
  video: {
    title: "Un expedient de principi a fi, en 90 segons",
    lead: "Del primer document al repartiment i els models de l'impost, sense talls.",
    player: introVideoContentCa,
  },
  tax: {
    title: "L'impost de cada comunitat, amb la llei de cada data",
    lead:
      "Ulpiano liquida l'Impost sobre Successions i Donacions de cada hereu o donatari amb la norma vigent el dia de la defunció o de la donació. Si la llei ha canviat des d'aleshores, s'aplica la que tocava.",
    regimes: [
      { name: "Catalunya", body: "Successions i donacions amb la normativa catalana de cada any." },
      { name: "Comunitat de Madrid", body: "Reduccions i bonificacions pròpies de Madrid." },
      { name: "Castella-la Manxa", body: "Normativa autonòmica i comprovació de l'autoliquidació." },
      { name: "Andalusia", body: "Càlcul de l’ISD amb normativa andalusa." },
      { name: "Règim estatal", body: "Llei de l'impost i el seu reglament, quan correspon aplicar el règim estatal." },
    ],
    concepts: [
      "Reduccions",
      "Bonificacions",
      "Parament domèstic",
      "Habitatge habitual",
      "Terminis amb festius",
      "Recàrrecs",
    ],
    counters: [
      { value: 5, label: "normatives de l'impost" },
      { value: 2, label: "drets civils: català i comú" },
    ],
    calc: {
      title: "Liquidació · Marta, filla",
      meta: "Exemple · Comunitat de Madrid",
      rows: [
        { label: "Base imposable", value: 386400 },
        { label: "Reduccions aplicades", value: -139000, kind: "minus" },
        { label: "Base liquidable", value: 247400, kind: "sub" },
        { label: "Quota tributària", value: 42017.98 },
        { label: "Bonificació 99 %", value: -41597.8, kind: "minus" },
        { label: "A ingressar", value: 420.18, kind: "total" },
      ],
      currency: "€",
      note: "Exemple amb dades inventades, calculat amb el motor d'Ulpiano (defunció el 2026).",
    },
    link: { label: "Fiscalitat successòria", href: "/ca/solucions/fiscalitat-successoria" },
    modelsLink: { label: "Models 650, 651 i 660", href: "/ca/models" },
  },
  filing: {
    title: "Documents i presentació per territori",
    lead: "La preparació de documents depèn del territori. La presentació es fa davant l’administració competent.",
    regions: [
      { name: "Catalunya", body: "Models 650, 651 i 660 per presentar davant l'ATC." },
      {
        name: "Castella-la Manxa",
        body: "«Preparar a la Junta»: prepara l'autoliquidació, la comprova al cèntim i genera l'esborrany en PDF amb la seva guia.",
      },
      {
        name: "Comunitat de Madrid",
        body: "Esborrany en PDF i guia pas a pas per a l'Oficina Virtual Tributària.",
        status: "En desenvolupament",
      },
      { name: "Andalusia", body: "Cobertura de càlcul. Consulta els documents i el canal oficial de presentació a la guia.", href: andalusiaGuidePath.ca },
      { name: "Règim estatal", body: "Cobertura de càlcul quan hi és aplicable la normativa estatal. Consulta els models i el canal de l’administració competent." },
    ],
    alertsTitle: "Avisos de terminis i sancions, per correu",
    alertsBody:
      "Ulpiano avisa abans de la pròrroga i del final del termini, compta els festius i calcula els recàrrecs si el termini es passa. També en donacions.",
    timeline: [
      { label: "Defunció", detail: "Comença el termini" },
      { label: "Pròrroga", detail: "Avís per correu" },
      { label: "Final de termini", detail: "Avís per correu" },
      { label: "Fora de termini", detail: "Recàrrec calculat" },
    ],
    aroundTitle: "I al voltant de l'expedient",
    around: [
      "Portal del client",
      "Sol·licituds de documentació",
      "Google Calendar i Drive",
      "HubSpot",
    ],
  },
  claude: {
    title: "Ulpiano, dins de Claude i ChatGPT",
    lead:
      "Pregunta pels teus expedients al xat que ja fas servir. Claude o ChatGPT consulten Ulpiano amb el teu usuari i responen amb les teves dades i amb els càlculs dels motors d'Ulpiano.",
    can: [
      "Consultar i cercar expedients, també dins dels PDF",
      "Demanar el resum d'un expedient i el tauler de terminis",
      "Liquidar l'ISD, calcular llegítimes i simular escenaris amb els motors d'Ulpiano",
      "Llegir i pujar documents",
      "Crear i editar, amb desfer, si el despatx ho permet",
    ],
    controlTitle: "Ho controla el despatx",
    control:
      "El despatx activa el connector al backoffice i cada persona connecta el seu compte amb OAuth 2.1 i doble factor. Veu el mateix que a Ulpiano segons el seu rol, res més, i tot queda al registre del despatx.",
    endpointLabel: "Connector remot (MCP)",
    endpoint: "https://gateway.ulpiano.es/mcp",
    link: "Com funciona Ulpiano a Claude",
    cta: "Demana una demo del connector",
    chat: {
      appLabel: "Xat amb el connector d'Ulpiano",
      toolRunning: "Consultant Ulpiano",
      toolDone: "Ulpiano",
      pickLabel: "Preguntes d'exemple",
      note: "Conversa d'exemple amb dades inventades.",
      inputPlaceholder: "Pregunta pels teus expedients",
      conversations: [
        {
          id: "plazos",
          question: "Què venç aquesta setmana?",
          tool: "panel_despacho",
          answerIntro: "Aquesta setmana tens tres terminis:",
          answerItems: [
            "Herència Lozano · avís de pròrroga, dimecres.",
            "Herència Ferrer · final del termini voluntari de l'ISD a Catalunya, dijous.",
            "Donació Ruiz · presentació del model 651, divendres.",
          ],
        },
        {
          id: "resumen",
          question: "Fes-me un resum de l'expedient de García",
          tool: "resumen_expediente",
          answerIntro: "Herència de Josep García, testada, amb Dret civil català:",
          answerItems: [
            "Tres hereus i una legitimària; arbre complet.",
            "Inventari: dos immobles i quatre comptes, amb titularitats revisades.",
            "ISD de Catalunya: dos de tres models 650 a punt; falta el certificat de saldos d'un compte.",
          ],
        },
        {
          id: "usufructo",
          question: "Quant pagaria la filla si el vidu renuncia a l'usdefruit?",
          tool: "calcular",
          answerIntro:
            "He calculat els dos escenaris amb el motor d'Ulpiano i la llei catalana vigent el dia de la defunció.",
          answerItems: ["Amb l'usdefruit del vidu, hereta la nua propietat: 20.107,48 €", "Si el vidu renuncia, hereta el ple domini: 24.650,81 €", "Diferència: 4.543,33 € més"],
          answerOutro: "Vols que ho desi com a escenari nou a l'expedient?",
        },
      ],
    },
  },
  security: {
    title: "Els teus expedients, amb les regles del teu despatx",
    lead: "La IA ajuda a llegir i a preguntar. Qui veu què, i què es pot canviar, ho decideix el despatx.",
    items: [
      {
        title: "Cada persona, el seu rol",
        body: "Cada membre entra amb el seu usuari i veu el que permet el seu rol, també des de Claude o ChatGPT.",
      },
      {
        title: "Doble factor",
        body: "La connexió amb Claude o ChatGPT fa servir OAuth 2.1 i verificació en dos passos.",
      },
      {
        title: "Registre i desfer",
        body: "El que es fa des del xat queda al registre del despatx i es pot desfer.",
      },
      {
        title: "IA europea, si ho prefereixes",
        body: "Per llegir documents, el despatx tria proveïdor: Mistral, amb les dades a la UE, o OpenAI.",
      },
      {
        title: "Càlculs sense IA",
        body: "L'impost, les llegítimes i les simulacions els calculen els motors d'Ulpiano, no un model de llenguatge.",
      },
      {
        title: "El despatx decideix",
        body: "El connector només funciona si el despatx l'activa, i crear o editar des del xat és opcional.",
      },
    ],
  },
  segments: {
    title: "Per a qui porta herències cada setmana",
    lead: "Tria el teu perfil i mira què canvia en el teu dia a dia.",
    tabsLabel: "Perfils professionals",
    tabs: [
      {
        id: "despachos",
        label: "Despatxos",
        shortDesc: "Llegítimes, repartiment i escriptura",
        claim: "De l'encàrrec a l'escriptura d'acceptació, en un sol expedient.",
        bullets: [
          "Dret civil català i Codi civil comú",
          "Llegítimes i repartiment amb usdefruits i proindivisos",
          "Escriptura d'acceptació a partir de les dades de l'expedient",
        ],
        mockupLabel: "Arbre familiar",
        video: "/videos/despachos.mp4",
        poster: "/videos/despachos-poster.jpg",
        link: { label: "Ulpiano per a despatxos", href: "/ca/pensat-per/despatxos" },
      },
      {
        id: "asesorias",
        label: "Assessories",
        shortDesc: "ISD per comunitat i terminis",
        claim: "L'impost de cada hereu, amb la llei de la data de la defunció.",
        bullets: [
          "Catalunya, Madrid, Castella-la Manxa, Andalusia i règim estatal",
          "Reduccions, bonificacions, parament i habitatge habitual",
          "Avisos de pròrroga, final de termini i recàrrecs per correu",
        ],
        mockupLabel: "Motor fiscal de l'ISD",
        video: "/videos/asesorias.mp4",
        poster: "/videos/asesorias-poster.jpg",
        link: { label: "Ulpiano per a assessories", href: "/ca/pensat-per/assessories" },
      },
      {
        id: "notarias",
        label: "Notaries",
        shortDesc: "Expedient endreçat abans de la signatura",
        claim: "L'expedient endreçat abans d'arribar a la signatura.",
        bullets: [
          "Arbre familiar i titularitats des dels documents",
          "Sol·licituds de documentació i portal del client",
          "Escriptura d'acceptació a partir de les dades",
        ],
        mockupLabel: "Tauler d'expedients",
        video: "/videos/notarias.mp4",
        poster: "/videos/notarias-poster.jpg",
        link: { label: "Ulpiano per a notaries", href: "/ca/pensat-per/notaries" },
      },
    ],
    othersLabel: "També per a",
    others: [
      { label: "Family office", href: "/ca/pensat-per/family-office" },
      { label: "Funeràries", href: "/ca/pensat-per/funeraries" },
      { label: "Asseguradores", href: "/ca/pensat-per/asseguradores" },
    ],
  },
  faq: {
    title: "Preguntes freqüents",
    items: [
      {
        q: "Quines comunitats autònomes cobreix Ulpiano?",
        a: "L'Impost sobre Successions i Donacions de Catalunya, la Comunitat de Madrid, Castella-la Manxa, Andalusia i el règim estatal, sempre amb la llei vigent el dia de la defunció o de la donació. En la part civil, herències testades i intestades amb Dret civil català o Codi civil comú.",
      },
      {
        q: "Serveix també per a donacions?",
        a: "Sí. Ulpiano liquida donacions amb la seva normativa, prepara el model 651 a Catalunya i envia avisos de termini també per a donacions.",
      },
      {
        q: "Ulpiano prepara la presentació de l'impost?",
        a: "A Catalunya prepara els models 650, 651 i 660 per presentar-los davant l'ATC. A Castella-la Manxa, «Preparar a la Junta» prepara l'autoliquidació, la comprova al cèntim i genera l'esborrany en PDF amb una guia. Per a la Comunitat de Madrid, l'esborrany en PDF i la guia pas a pas per a l'Oficina Virtual Tributària estan en desenvolupament. A Andalusia i en el règim estatal, la cobertura descrita és de càlcul. La presentació es fa davant l’administració competent.",
      },
      {
        q: "Què és Ulpiano a Claude i ChatGPT?",
        a: "És un connector MCP remot (https://gateway.ulpiano.es/mcp). El despatx l'activa al backoffice i cada membre connecta el seu Claude o ChatGPT amb el seu usuari d'Ulpiano, amb OAuth 2.1 i doble factor. Des del xat pot consultar i cercar expedients, també dins dels PDF, demanar resums, veure els terminis, fer càlculs amb els motors d'Ulpiano i llegir o pujar documents. Només veu i fa el que permet el seu rol, i tot queda al registre del despatx.",
      },
      {
        q: "La IA calcula l'impost o les llegítimes?",
        a: "No. Els càlculs els fan els motors d'Ulpiano, també quan es demanen des de Claude o ChatGPT. La IA llegeix documents i ajuda a consultar; les xifres surten del motor.",
      },
      {
        q: "Qui processa els documents que llegeix la IA?",
        a: "El despatx tria el proveïdor: un d'europeu (Mistral, amb les dades a la UE) o OpenAI.",
      },
      {
        q: "Com és la demo?",
        a: "Són 25 minuts sobre el producte, amb un cas real del sector. Sense presentació comercial.",
      },
    ],
  },
  final: {
    title: "Porta un expedient i mira'l a Ulpiano",
    lead: "25 minuts sobre el producte, amb un cas real del sector. Sense presentació comercial.",
    cta: "Sol·licita una demo",
    secondary: "Veure preus",
  },
  schema: {
    appDescription:
      "Plataforma de gestió successòria per a despatxos, assessories i notaries: arbre familiar, inventari amb titularitats, llegítimes, repartiment, escriptura d'acceptació i Impost sobre Successions i Donacions de Catalunya, Madrid, Castella-la Manxa, Andalusia i règim estatal. Connector MCP per a Claude i ChatGPT.",
    featureList: [
      "Lectura de documents amb IA",
      "Arbre familiar des dels documents",
      "Inventari amb titularitats: guanys, proindivís, usdefruit i nua propietat",
      "Escenaris testats i intestats amb Dret civil català i Codi civil comú",
      "Llegítimes, repartiment i escriptura d'acceptació",
      "Impost sobre Successions i Donacions de Catalunya, Madrid, Castella-la Manxa, Andalusia i règim estatal",
      "Models 650, 651 i 660 de Catalunya",
      "Avisos de terminis i sancions per correu",
      "Connector MCP per a Claude i ChatGPT",
    ],
  },
};

export const homeContent: Record<Locale, HomeContent> = { es, ca };
