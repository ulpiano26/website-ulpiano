/**
 * Guía «Conecta Ulpiano con Claude» (/ia/conectar-claude y /ca/ia/connectar-claude).
 *
 * Fuentes de los pasos de cada asistente (leídas el 04-12-2026):
 * - Claude: support.claude.com/en/articles/11175166 y /11176164
 * - ChatGPT: help.openai.com/en/articles/12584461
 * - Copilot Studio: learn.microsoft.com/microsoft-copilot-studio/mcp-add-existing-server-to-agent
 * Las capturas de Ulpiano son reales (entorno de desarrollo, cuenta de prueba). Las de claude.ai y
 * ChatGPT las hace Pau con su cuenta: se deja el PNG en public/ia/conectar-claude/ con el nombre de `src` y
 * se pone `ready: true` en su entrada de `shotsEs` (vale para es y ca). Mientras, se pinta un hueco.
 * Lista de capturas pendientes: tareas/guia-conector-claude/notas/CAPTURAS_PAU.md.
 * Las respuestas de ejemplo son reales (Claude contra el conector, expediente de prueba inventado).
 */
import type { Locale } from "@/features/home/content";

export const MCP_URL = "https://gateway.ulpiano.es/mcp";
const IMG = "/ia/conectar-claude";

export type Shot = {
  /** Ruta en /public/ia/conectar-claude. */
  src: string;
  /** false mientras la captura no esté subida: se pinta un hueco con `pending`. Al dejar el PNG, ponlo a true. */
  ready: boolean;
  alt: string;
  width: number;
  height: number;
  /** Texto del hueco mientras no hay imagen. */
  pending?: string;
  /** Capturas altas (pantalla de permisos): se muestran más estrechas. */
  narrow?: boolean;
};

export type Step = { title: string; body: string; code?: string; shot?: Shot };
export type Example = { q: string; a: string; changes: boolean };
export type ExampleGroup = { title: string; items: Example[] };
export type Doc = { label: string; href: string };

export type GuideContent = {
  metaTitle: string;
  metaDescription: string;
  breadcrumb: { home: string; ia: string; page: string };
  title: string;
  summary: { label: string; text: string }[];
  urlLabel: string;
  copy: string;
  copied: string;
  pdf: { label: string; href: string };
  video: { title: string; pending: string; src: string; ready: boolean; poster: string | null };
  toc: { id: string; label: string }[];
  admin: { title: string; body: string; steps: Step[] };
  claude: { title: string; intro: string; steps: Step[]; teamTitle: string; team: string; source: Doc };
  desktop: { title: string; items: { title: string; body: string }[]; source: Doc };
  chatgpt: { title: string; plans: string; steps: Step[]; use: string; notes: string[]; source: Doc };
  copilot: { title: string; body: string; steps: string[]; note: string; source: Doc };
  examples: {
    title: string;
    intro: string;
    readLabel: string;
    changeLabel: string;
    answerLabel: string;
    groups: ExampleGroup[];
    undo: string;
  };
  security: { title: string; items: string[]; shots: Shot[] };
  problems: { title: string; items: { q: string; a: string; shot?: Shot }[] };
  help: { title: string; body: string; cta: string; href: string };
  sourcesTitle: string;
};

const shotsEs = {
  boActivar: { ready: true, src: `${IMG}/backoffice-activar.png`, alt: "Backoffice de Ulpiano, Integraciones, Conector MCP: tarjeta «Control del despacho» con el botón «Activar para el despacho»", width: 1100, height: 323 },
  login: { ready: true, src: `${IMG}/ulpiano-login.png`, alt: "Pantalla de Ulpiano «Conectar Claude con Ulpiano» con correo y contraseña", width: 1032, height: 1080, narrow: true },
  twofa: { ready: true, src: `${IMG}/ulpiano-2fa.png`, alt: "Pantalla de Ulpiano «Verificación en dos pasos» con el campo del código de 6 dígitos", width: 1032, height: 898, narrow: true },
  permisos: { ready: true, src: `${IMG}/ulpiano-permisos.png`, alt: "Pantalla de Ulpiano «Autorizar acceso a Claude» con los permisos Lectura, Documentos, Crear y editar y Envíos al exterior", width: 1032, height: 1880, narrow: true },
  desactivado: { ready: true, src: `${IMG}/ulpiano-desactivado.png`, alt: "Pantalla de Ulpiano «Integración MCP desactivada»", width: 1032, height: 672, narrow: true },
  conexiones: { ready: true, src: `${IMG}/backoffice-conexiones.png`, alt: "Backoffice de Ulpiano: «Conexiones activas» con la conexión Claude, sus permisos y el botón «Revocar»", width: 1100, height: 308 },
  actividad: { ready: true, src: `${IMG}/backoffice-actividad.png`, alt: "Backoffice de Ulpiano: «Actividad y cambios recientes» con los botones «Deshacer» y «Deshacer lote»", width: 1100, height: 560 },
  claudeAjustes: { ready: false, src: `${IMG}/claude-01-conectores.png`, alt: "claude.ai: Personalizar, Conectores", width: 1600, height: 1000, pending: "claude.ai · Personalizar › Conectores" },
  claudeAnadir: { ready: false, src: `${IMG}/claude-02-anadir.png`, alt: "claude.ai: menú Añadir, Conector personalizado", width: 1600, height: 1000, pending: "claude.ai · menú «Añadir» › conector personalizado" },
  claudeUrl: { ready: false, src: `${IMG}/claude-03-url.png`, alt: "claude.ai: formulario del conector con el nombre Ulpiano y la dirección https://gateway.ulpiano.es/mcp", width: 1600, height: 1000, pending: "claude.ai · nombre «Ulpiano» y dirección del conector" },
  claudeConectar: { ready: false, src: `${IMG}/claude-04-conectar.png`, alt: "claude.ai: conector Ulpiano en la lista con el botón Conectar", width: 1600, height: 1000, pending: "claude.ai · Ulpiano en la lista, botón «Conectar»" },
  claudeListo: { ready: false, src: `${IMG}/claude-05-conectado.png`, alt: "claude.ai: conector Ulpiano conectado", width: 1600, height: 1000, pending: "claude.ai · Ulpiano conectado" },
  claudeChat: { ready: false, src: `${IMG}/claude-06-chat.png`, alt: "claude.ai: menú + del chat, Conectores, interruptor de Ulpiano activado", width: 1600, height: 1000, pending: "claude.ai · chat › «+» › Conectores › Ulpiano activado" },
  chatgptPlugins: { ready: false, src: `${IMG}/chatgpt-01-plugins.png`, alt: "ChatGPT: Plugins, Add custom MCP server", width: 1600, height: 1000, pending: "ChatGPT · Plugins › «+» › Add custom MCP server" },
  chatgptForm: { ready: false, src: `${IMG}/chatgpt-02-formulario.png`, alt: "ChatGPT: formulario con el nombre Ulpiano, la dirección del conector y OAuth", width: 1600, height: 1000, pending: "ChatGPT · nombre, dirección y OAuth" },
} satisfies Record<string, Shot>;

const es: GuideContent = {
  metaTitle: "Cómo conectar Ulpiano con Claude (y ChatGPT), paso a paso",
  metaDescription:
    "Guía con capturas para conectar tu cuenta de Ulpiano a Claude en dos minutos: qué plan necesitas, los pasos en claude.ai, Claude Desktop, móvil y ChatGPT, y qué puedes preguntarle sobre tus herencias.",
  breadcrumb: { home: "Inicio", ia: "Ulpiano IA", page: "Conectar Claude" },
  title: "Conecta Ulpiano con Claude",
  summary: [
    { label: "Qué es", text: "Preguntas a Claude por tus expedientes en lenguaje normal y te responde con los datos y los cálculos de Ulpiano." },
    { label: "Qué necesitas", text: "Tu usuario de Ulpiano (el administrador del despacho activa el conector una vez) y una cuenta de Claude: sirve cualquier plan, también el gratuito, que admite un conector personalizado." },
    { label: "Cuánto se tarda", text: "Unos 2 minutos, y solo la primera vez." },
  ],
  urlLabel: "Dirección del conector",
  copy: "Copiar",
  copied: "Copiada",
  pdf: { label: "Descargar la guía en PDF", href: `${IMG}/guia-conectar-ulpiano-claude.pdf` },
  video: { title: "El alta completa en 45 segundos", pending: "Vídeo en preparación", src: `${IMG}/conectar-ulpiano-claude.mp4`, ready: false, poster: null },
  toc: [
    { id: "administrador", label: "Antes de empezar" },
    { id: "claude", label: "Claude (web)" },
    { id: "desktop-movil", label: "Claude Desktop y móvil" },
    { id: "chatgpt", label: "ChatGPT" },
    { id: "copilot", label: "Microsoft Copilot" },
    { id: "ejemplos", label: "Qué puedes preguntarle" },
    { id: "seguridad", label: "Seguridad" },
    { id: "problemas", label: "Problemas frecuentes" },
  ],
  admin: {
    title: "Antes de empezar: el administrador lo activa una vez",
    body: "El conector viene apagado en todos los despachos. Un administrador lo enciende y, desde ese momento, cada persona del equipo puede conectar su Claude con su propio usuario.",
    steps: [
      {
        title: "Activa el conector del despacho",
        body: "En Ulpiano, ve a Integraciones › Conector MCP de Ulpiano y pulsa «Activar para el despacho». Solo lo ven los administradores.",
        shot: shotsEs.boActivar,
      },
    ],
  },
  claude: {
    title: "Paso a paso en Claude (claude.ai)",
    intro: "Hazlo en el navegador del ordenador. Lo que conectes aquí aparece también en Claude Desktop y en la app del móvil.",
    steps: [
      {
        title: "Abre los conectores de Claude",
        body: "Entra en claude.ai y ve a Personalizar › Conectores (en inglés, Customize › Connectors). También puedes abrir directamente claude.ai/customize/connectors.",
        shot: shotsEs.claudeAjustes,
      },
      {
        title: "Añade un conector personalizado",
        body: "Pulsa «Añadir» (o el botón «+») y elige el conector personalizado. Según tu cuenta aparece como «Añadir conector personalizado» o como «Personalizado › Web».",
        shot: shotsEs.claudeAnadir,
      },
      {
        title: "Escribe el nombre y pega la dirección",
        body: "Nombre: Ulpiano. Dirección del servidor: la de abajo, completa y con /mcp al final. Pulsa «Continuar». Claude detecta solo que el inicio de sesión es OAuth: deja las opciones que propone y pulsa «Añadir».",
        code: MCP_URL,
        shot: shotsEs.claudeUrl,
      },
      {
        title: "Pulsa «Conectar»",
        body: "Ulpiano aparece en tu lista de conectores. Pulsa «Conectar»: se abre una ventana de Ulpiano.",
        shot: shotsEs.claudeConectar,
      },
      {
        title: "Inicia sesión con tu usuario de Ulpiano",
        body: "El mismo correo y la misma contraseña con los que entras en Ulpiano. Claude no ve tu contraseña: la escribes en la página de Ulpiano.",
        shot: shotsEs.login,
      },
      {
        title: "Escribe el código de verificación",
        body: "El de tu app de autenticación o el que te llega por correo, igual que al entrar en Ulpiano.",
        shot: shotsEs.twofa,
      },
      {
        title: "Elige los permisos y autoriza",
        body: "Lectura va siempre. Documentos, Crear y editar y Envíos al exterior son opcionales: desmarca los que no quieras. Si tu rol en Ulpiano no permite editar, esas casillas no aparecen. Pulsa «Autorizar conexión».",
        shot: shotsEs.permisos,
      },
      {
        title: "Listo",
        body: "Vuelves a Claude y Ulpiano sale como conectado. No tendrás que repetirlo.",
        shot: shotsEs.claudeListo,
      },
      {
        title: "Actívalo en el chat",
        body: "En un chat, pulsa el botón «+» de abajo a la izquierda, ve a Conectores y enciende Ulpiano. Desde ahí, pregunta con normalidad: «¿Qué plazos vencen este mes?».",
        shot: shotsEs.claudeChat,
      },
    ],
    teamTitle: "Si tu despacho tiene Claude Team o Enterprise",
    team: "El propietario de la cuenta de Claude añade Ulpiano una sola vez en Configuración de la organización › Conectores (Organization settings › Connectors). Después, cada persona va a Personalizar › Conectores, busca Ulpiano y pulsa «Conectar» con su propio usuario de Ulpiano.",
    source: { label: "Documentación de Anthropic: conectores personalizados con MCP remoto", href: "https://support.claude.com/es/articles/11175166-get-started-with-custom-connectors-using-remote-mcp" },
  },
  desktop: {
    title: "Claude Desktop y la app del móvil",
    items: [
      { title: "Claude Desktop (Mac y Windows)", body: "Los pasos son los mismos que en la web: Personalizar › Conectores. Si ya lo conectaste en claude.ai, en Desktop ya está: no hay que instalar nada." },
      { title: "App de Claude para iPhone y Android", body: "Se sincroniza solo: lo que conectas en la web o en Desktop está disponible en el móvil la próxima vez que entres. Añadir conectores desde el móvil está en beta; mejor hazlo una vez desde el ordenador." },
    ],
    source: { label: "Documentación de Anthropic: usar conectores", href: "https://support.claude.com/es/articles/11176164-use-connectors-to-extend-claude-s-capabilities" },
  },
  chatgpt: {
    title: "ChatGPT",
    plans:
      "Funciona con ChatGPT Business, Enterprise y Edu, solo en la web, y lo añade un administrador del espacio de trabajo. Con ChatGPT Pro se puede conectar solo para consultar. Plus y la versión gratuita no permiten conectores propios.",
    steps: [
      { title: "Abre Plugins y añade un servidor MCP", body: "En chatgpt.com, ve a Plugins, pulsa «+» y elige «Add custom MCP server».", shot: shotsEs.chatgptPlugins },
      { title: "Nombre, dirección y OAuth", body: "Nombre: Ulpiano. En Connection, pega la dirección del conector. En autenticación, elige OAuth. Marca «I understand and want to continue» y pulsa «Create as a plugin».", code: MCP_URL, shot: shotsEs.chatgptForm },
      { title: "Inicia sesión en Ulpiano", body: "Se abren las mismas pantallas de Ulpiano: usuario, código de verificación y permisos." },
    ],
    use: "Para usarlo, escribe @ en el chat y elige Ulpiano. ChatGPT lo aplica a ese mensaje: vuelve a mencionarlo cuando necesites datos nuevos.",
    notes: ["En el móvil de ChatGPT no se pueden añadir conectores propios."],
    source: { label: "Documentación de OpenAI: conectar servidores MCP personalizados", href: "https://help.openai.com/es-es/articles/12584461" },
  },
  copilot: {
    title: "Microsoft Copilot",
    body: "En Microsoft 365 Copilot no hay un botón para pegar la dirección de un conector. Se puede usar Ulpiano dentro de un agente de Microsoft Copilot Studio, que suele montar el responsable de informática del despacho:",
    steps: [
      "En el agente, ve a Tools › Add a tool › New tool › Model Context Protocol.",
      "Nombre: Ulpiano; descripción: expedientes sucesorios del despacho; Server URL: la dirección del conector.",
      "Autenticación: OAuth 2.0 › Dynamic discovery. Pulsa Create, crea la conexión e inicia sesión con tu usuario de Ulpiano.",
    ],
    note: "Aún no lo hemos probado de principio a fin con Copilot Studio. Si lo montáis, escríbenos y os acompañamos.",
    source: { label: "Documentación de Microsoft: conectar un agente a un servidor MCP", href: "https://learn.microsoft.com/es-es/microsoft-copilot-studio/mcp-add-existing-server-to-agent" },
  },
  examples: {
    title: "Qué puedes preguntarle",
    intro:
      "Preguntas reales hechas a Claude con el conector, sobre un expediente de prueba con datos inventados (una herencia en Cataluña: dos hijos herederos y la viuda con el usufructo). Las respuestas están resumidas; las cifras las calcula Ulpiano, no Claude.",
    readLabel: "Solo consulta",
    changeLabel: "Cambia datos",
    answerLabel: "Respuesta",
    groups: [
      {
        title: "Expedientes y plazos",
        items: [
          { q: "¿Qué expedientes tengo abiertos y qué plazos vencen en los próximos meses?", a: "Uno abierto: la herencia Puig Serra. El plazo del impuesto vence el 15-03-2027 (quedan 101 días); no está presentado ni hay prórroga pedida. Nada vence en los próximos 30 días.", changes: false },
          { q: "¿Hasta cuándo tengo para presentar el impuesto de sucesiones y hasta cuándo puedo pedir prórroga?", a: "Presentación hasta el 15-03-2027. La prórroga hay que pedirla antes del 15-02-2027 y, si la conceden, el plazo pasa al 15-09-2027, con intereses de demora.", changes: false },
          { q: "Resúmeme la herencia de Josep Puig: quién hereda, qué bienes hay y qué falta.", a: "Hijos herederos por mitad y usufructo universal para la viuda. Bienes: 715.000 € (piso en Barcelona, apartamento en Sitges y una cuenta). Faltan los DNI, el régimen económico del matrimonio y marcar el escenario como definitivo.", changes: false },
        ],
      },
      {
        title: "Impuesto y reparto",
        items: [
          { q: "¿Qué le toca pagar a cada heredero y por qué?", a: "Anna y Marc, 1.380,93 € cada uno; la viuda, 0 €. Explica cada paso: base, reducción por parentesco, reducción del 95 % por la vivienda habitual y bonificación catalana.", changes: false },
          { q: "¿Cuánto es la legítima de cada hijo?", a: "89.375 € cada uno: la legítima global es una cuarta parte del caudal (178.750 €, art. 451-5 CCCat). La viuda no es legitimaria, pero puede pedir la cuarta viudal.", changes: false },
        ],
      },
      {
        title: "Documentos",
        items: [
          { q: "Resúmeme el testamento que hay en el expediente en 5 puntos.", a: "Revoca los anteriores, lega el usufructo universal a la viuda, instituye herederos a los dos hijos, cláusula de reducción a la legítima si impugnan y nombra albacea a la hija. Avisa de que en Ulpiano falta el régimen del matrimonio que cita el testamento.", changes: false },
          { q: "¿En qué expediente está el apartamento de Sitges y cuánto vale?", a: "En la herencia Puig Serra (#0001), con su dirección y un valor de 210.000 €. Avisa de que no tiene referencia catastral.", changes: false },
        ],
      },
      {
        title: "Redactar",
        items: [
          { q: "Redacta una carta para los hijos explicando qué heredan, qué tiene su madre, cuánto paga cada uno y hasta cuándo hay que presentarlo. No envíes nada.", a: "Escribe la carta en lenguaje llano con las cifras y fechas de Ulpiano, y avisa de que el escenario aún no está marcado como definitivo.", changes: false },
        ],
      },
      {
        title: "Crear y modificar",
        items: [
          { q: "Monta el expediente de la herencia de Josep Puig: fallecido el 15-09-2026 en Barcelona, dos hijos herederos por mitad, usufructo universal para la viuda, un piso, un apartamento y una cuenta.", a: "Crea el cliente, el expediente, la familia, los tres bienes y el escenario, y lanza el cálculo: 2.761,86 € de impuesto en total. Todo en un minuto.", changes: true },
          { q: "Añade una segunda cuenta de ahorro con 12.000 € y dime cuánto paga ahora cada heredero.", a: "La añade y recalcula: cada hijo pasa a pagar 1.661,10 €. Pregunta si el usufructo de la viuda también debe cubrir esa cuenta.", changes: true },
          { q: "Pon a Marc el DNI 12345678Z.", a: "Lo guarda en la ficha de Marc.", changes: true },
          { q: "Deshaz el último cambio que se ha hecho desde Claude.", a: "Busca en el historial el último cambio (el DNI de Marc) y lo deshace: la ficha vuelve a estar como antes.", changes: true },
        ],
      },
    ],
    undo: "Todo lo que se crea o se cambia desde Claude queda en Ulpiano › Integraciones › Conector MCP › Actividad y cambios recientes, con un botón «Deshacer» para cada cambio o para el lote entero.",
  },
  security: {
    title: "Seguridad",
    items: [
      "Entras con tu usuario de Ulpiano y tu código de verificación: Claude nunca ve tu contraseña.",
      "El administrador del despacho enciende o apaga el conector y puede revocar cualquier conexión al momento.",
      "Cada consulta y cada cambio queda en el historial del despacho, y los cambios se pueden deshacer.",
      "Claude solo ve los expedientes de tu despacho que tu rol te deja ver en Ulpiano.",
    ],
    shots: [shotsEs.conexiones, shotsEs.actividad],
  },
  problems: {
    title: "Problemas frecuentes",
    items: [
      { q: "Sale «Integración MCP desactivada» al iniciar sesión", a: "El administrador del despacho aún no ha activado el conector. Pídele que entre en Ulpiano › Integraciones › Conector MCP de Ulpiano y pulse «Activar para el despacho». Después, vuelve a pulsar «Conectar» en Claude.", shot: shotsEs.desactivado },
      { q: "No veo Ulpiano en el chat", a: "Hay que encenderlo en cada conversación: botón «+» › Conectores › Ulpiano. Si no aparece en la lista, revisa en Personalizar › Conectores que esté conectado." },
      { q: "«Sesión caducada»", a: "La pantalla de inicio de sesión de Ulpiano caduca a los 15 minutos. Ciérrala y vuelve a pulsar «Conectar» en Claude." },
      { q: "No me deja crear ni cambiar datos", a: "Depende de tu rol en Ulpiano y de los permisos que marcaste al conectar. Si quieres más permisos, desconecta Ulpiano en Claude y vuelve a conectarlo marcando «Crear, editar y borrar»; si tu rol no lo permite, habla con el administrador." },
      { q: "No me llega el código de verificación", a: "Si usas una app de autenticación, escribe el código de la app. Si no, pulsa «Enviar código por correo electrónico» y mira también en correo no deseado." },
      { q: "Claude dice que ya tengo un conector con esa dirección", a: "Ya lo añadiste antes. Búscalo en Personalizar › Conectores y pulsa «Conectar». En planes Team o Enterprise puede que lo haya añadido el propietario de la cuenta." },
      { q: "Con el plan gratuito de Claude no me deja añadirlo", a: "El plan gratuito admite un solo conector personalizado. Si ya tienes otro, quítalo o pasa a un plan de pago." },
      { q: "ChatGPT me pide iniciar sesión otra vez", a: "Vuelve a pulsar en conectar e inicia sesión en Ulpiano. Tus datos no se pierden." },
    ],
  },
  help: { title: "¿Te atascas?", body: "Escríbenos y lo conectamos contigo en una llamada corta.", cta: "Contactar con Ulpiano", href: "/contacto" },
  sourcesTitle: "Fuente oficial",
};

const caShots = {
  ...shotsEs,
  boActivar: { ...shotsEs.boActivar, alt: "Backoffice d'Ulpiano, Integracions, Connector MCP: targeta «Control del despacho» amb el botó «Activar para el despacho»" },
  login: { ...shotsEs.login, alt: "Pantalla d'Ulpiano «Conectar Claude con Ulpiano» amb correu i contrasenya" },
  twofa: { ...shotsEs.twofa, alt: "Pantalla d'Ulpiano «Verificación en dos pasos» amb el camp del codi de 6 xifres" },
  permisos: { ...shotsEs.permisos, alt: "Pantalla d'Ulpiano «Autorizar acceso a Claude» amb els permisos de lectura, documents, edició i enviaments" },
  desactivado: { ...shotsEs.desactivado, alt: "Pantalla d'Ulpiano «Integración MCP desactivada»" },
  conexiones: { ...shotsEs.conexiones, alt: "Backoffice d'Ulpiano: connexions actives amb la connexió Claude i el botó «Revocar»" },
  actividad: { ...shotsEs.actividad, alt: "Backoffice d'Ulpiano: activitat i canvis recents amb els botons «Deshacer»" },
  claudeAjustes: { ...shotsEs.claudeAjustes, alt: "claude.ai: Personalitza, Connectors", pending: "claude.ai · Personalitza › Connectors" },
  claudeAnadir: { ...shotsEs.claudeAnadir, alt: "claude.ai: menú Afegeix, connector personalitzat", pending: "claude.ai · menú «Afegeix» › connector personalitzat" },
  claudeUrl: { ...shotsEs.claudeUrl, alt: "claude.ai: formulari del connector amb el nom Ulpiano i l'adreça", pending: "claude.ai · nom «Ulpiano» i adreça del connector" },
  claudeConectar: { ...shotsEs.claudeConectar, alt: "claude.ai: Ulpiano a la llista amb el botó Connecta", pending: "claude.ai · Ulpiano a la llista, botó «Connecta»" },
  claudeListo: { ...shotsEs.claudeListo, alt: "claude.ai: connector Ulpiano connectat", pending: "claude.ai · Ulpiano connectat" },
  claudeChat: { ...shotsEs.claudeChat, alt: "claude.ai: menú + del xat, Connectors, Ulpiano activat", pending: "claude.ai · xat › «+» › Connectors › Ulpiano activat" },
  chatgptPlugins: { ...shotsEs.chatgptPlugins, pending: "ChatGPT · Plugins › «+» › Add custom MCP server" },
  chatgptForm: { ...shotsEs.chatgptForm, alt: "ChatGPT: formulari amb el nom Ulpiano, l'adreça i OAuth", pending: "ChatGPT · nom, adreça i OAuth" },
} satisfies Record<string, Shot>;

const ca: GuideContent = {
  metaTitle: "Com connectar Ulpiano amb Claude (i ChatGPT), pas a pas",
  metaDescription:
    "Guia amb captures per connectar el teu compte d'Ulpiano a Claude en dos minuts: quin pla necessites, els passos a claude.ai, Claude Desktop, mòbil i ChatGPT, i què li pots preguntar sobre les teves herències.",
  breadcrumb: { home: "Inici", ia: "Ulpiano IA", page: "Connectar Claude" },
  title: "Connecta Ulpiano amb Claude",
  summary: [
    { label: "Què és", text: "Preguntes a Claude pels teus expedients en llenguatge normal i et respon amb les dades i els càlculs d'Ulpiano." },
    { label: "Què necessites", text: "El teu usuari d'Ulpiano (l'administrador del despatx activa el connector un cop) i un compte de Claude: serveix qualsevol pla, també el gratuït, que admet un connector personalitzat." },
    { label: "Quant es triga", text: "Uns 2 minuts, i només la primera vegada." },
  ],
  urlLabel: "Adreça del connector",
  copy: "Copia",
  copied: "Copiada",
  pdf: { label: "Descarrega la guia en PDF", href: `${IMG}/guia-conectar-ulpiano-claude.pdf` },
  video: { title: "L'alta completa en 45 segons", pending: "Vídeo en preparació", src: `${IMG}/conectar-ulpiano-claude.mp4`, ready: false, poster: null },
  toc: [
    { id: "administrador", label: "Abans de començar" },
    { id: "claude", label: "Claude (web)" },
    { id: "desktop-movil", label: "Claude Desktop i mòbil" },
    { id: "chatgpt", label: "ChatGPT" },
    { id: "copilot", label: "Microsoft Copilot" },
    { id: "ejemplos", label: "Què li pots preguntar" },
    { id: "seguridad", label: "Seguretat" },
    { id: "problemas", label: "Problemes freqüents" },
  ],
  admin: {
    title: "Abans de començar: l'administrador l'activa un cop",
    body: "El connector ve apagat a tots els despatxos. Un administrador l'encén i, des d'aleshores, cada persona de l'equip pot connectar el seu Claude amb el seu propi usuari.",
    steps: [
      {
        title: "Activa el connector del despatx",
        body: "A Ulpiano, ves a Integracions › Connector MCP d'Ulpiano i prem «Activar para el despacho». Només ho veuen els administradors.",
        shot: caShots.boActivar,
      },
    ],
  },
  claude: {
    title: "Pas a pas a Claude (claude.ai)",
    intro: "Fes-ho al navegador de l'ordinador. El que connectis aquí apareix també a Claude Desktop i a l'app del mòbil.",
    steps: [
      { title: "Obre els connectors de Claude", body: "Entra a claude.ai i ves a Personalitza › Connectors (en anglès, Customize › Connectors). També pots obrir directament claude.ai/customize/connectors.", shot: caShots.claudeAjustes },
      { title: "Afegeix un connector personalitzat", body: "Prem «Afegeix» (o el botó «+») i tria el connector personalitzat. Segons el teu compte apareix com a «Afegeix un connector personalitzat» o com a «Personalitzat › Web».", shot: caShots.claudeAnadir },
      { title: "Escriu el nom i enganxa l'adreça", body: "Nom: Ulpiano. Adreça del servidor: la de sota, completa i amb /mcp al final. Prem «Continua». Claude detecta sol que l'inici de sessió és OAuth: deixa les opcions que proposa i prem «Afegeix».", code: MCP_URL, shot: caShots.claudeUrl },
      { title: "Prem «Connecta»", body: "Ulpiano apareix a la teva llista de connectors. Prem «Connecta»: s'obre una finestra d'Ulpiano.", shot: caShots.claudeConectar },
      { title: "Inicia sessió amb el teu usuari d'Ulpiano", body: "El mateix correu i la mateixa contrasenya amb què entres a Ulpiano. Claude no veu la teva contrasenya: l'escrius a la pàgina d'Ulpiano.", shot: caShots.login },
      { title: "Escriu el codi de verificació", body: "El de la teva app d'autenticació o el que et arriba per correu, igual que quan entres a Ulpiano.", shot: caShots.twofa },
      { title: "Tria els permisos i autoritza", body: "La lectura hi va sempre. Documents, Crear i editar i Enviaments a l'exterior són opcionals: desmarca els que no vulguis. Si el teu rol a Ulpiano no permet editar, aquestes caselles no hi surten. Prem «Autorizar conexión».", shot: caShots.permisos },
      { title: "Fet", body: "Tornes a Claude i Ulpiano surt com a connectat. No ho hauràs de repetir.", shot: caShots.claudeListo },
      { title: "Activa'l al xat", body: "En un xat, prem el botó «+» de baix a l'esquerra, ves a Connectors i encén Ulpiano. A partir d'aquí, pregunta amb normalitat: «Quins terminis vencen aquest mes?».", shot: caShots.claudeChat },
    ],
    teamTitle: "Si el teu despatx té Claude Team o Enterprise",
    team: "El propietari del compte de Claude afegeix Ulpiano un sol cop a Configuració de l'organització › Connectors (Organization settings › Connectors). Després, cada persona va a Personalitza › Connectors, busca Ulpiano i prem «Connecta» amb el seu propi usuari d'Ulpiano.",
    source: es.claude.source,
  },
  desktop: {
    title: "Claude Desktop i l'app del mòbil",
    items: [
      { title: "Claude Desktop (Mac i Windows)", body: "Els passos són els mateixos que a la web: Personalitza › Connectors. Si ja el vas connectar a claude.ai, a Desktop ja hi és: no cal instal·lar res." },
      { title: "App de Claude per a iPhone i Android", body: "Se sincronitza sol: el que connectes a la web o a Desktop està disponible al mòbil la propera vegada que hi entris. Afegir connectors des del mòbil està en beta; millor fes-ho un cop des de l'ordinador." },
    ],
    source: es.desktop.source,
  },
  chatgpt: {
    title: "ChatGPT",
    plans:
      "Funciona amb ChatGPT Business, Enterprise i Edu, només a la web, i l'afegeix un administrador de l'espai de treball. Amb ChatGPT Pro es pot connectar només per consultar. Plus i la versió gratuïta no permeten connectors propis.",
    steps: [
      { title: "Obre Plugins i afegeix un servidor MCP", body: "A chatgpt.com, ves a Plugins, prem «+» i tria «Add custom MCP server».", shot: caShots.chatgptPlugins },
      { title: "Nom, adreça i OAuth", body: "Nom: Ulpiano. A Connection, enganxa l'adreça del connector. A l'autenticació, tria OAuth. Marca «I understand and want to continue» i prem «Create as a plugin».", code: MCP_URL, shot: caShots.chatgptForm },
      { title: "Inicia sessió a Ulpiano", body: "S'obren les mateixes pantalles d'Ulpiano: usuari, codi de verificació i permisos." },
    ],
    use: "Per fer-lo servir, escriu @ al xat i tria Ulpiano. ChatGPT l'aplica a aquell missatge: torna'l a esmentar quan necessitis dades noves.",
    notes: ["Al mòbil de ChatGPT no es poden afegir connectors propis."],
    source: es.chatgpt.source,
  },
  copilot: {
    title: "Microsoft Copilot",
    body: "A Microsoft 365 Copilot no hi ha cap botó per enganxar l'adreça d'un connector. Es pot fer servir Ulpiano dins d'un agent de Microsoft Copilot Studio, que sol muntar el responsable d'informàtica del despatx:",
    steps: [
      "A l'agent, ves a Tools › Add a tool › New tool › Model Context Protocol.",
      "Nom: Ulpiano; descripció: expedients successoris del despatx; Server URL: l'adreça del connector.",
      "Autenticació: OAuth 2.0 › Dynamic discovery. Prem Create, crea la connexió i inicia sessió amb el teu usuari d'Ulpiano.",
    ],
    note: "Encara no ho hem provat de principi a fi amb Copilot Studio. Si el munteu, escriviu-nos i us acompanyem.",
    source: es.copilot.source,
  },
  examples: {
    title: "Què li pots preguntar",
    intro:
      "Preguntes reals fetes a Claude amb el connector, sobre un expedient de prova amb dades inventades (una herència a Catalunya: dos fills hereus i la vídua amb l'usdefruit). Les respostes estan resumides; les xifres les calcula Ulpiano, no Claude.",
    readLabel: "Només consulta",
    changeLabel: "Canvia dades",
    answerLabel: "Resposta",
    groups: [
      {
        title: "Expedients i terminis",
        items: [
          { q: "Quins expedients tinc oberts i quins terminis vencen els propers mesos?", a: "Un d'obert: l'herència Puig Serra. El termini de l'impost venç el 15-03-2027 (queden 101 dies); no està presentat ni s'ha demanat pròrroga. No venç res en els propers 30 dies.", changes: false },
          { q: "Fins quan tinc per presentar l'impost de successions i fins quan puc demanar pròrroga?", a: "Presentació fins al 15-03-2027. La pròrroga s'ha de demanar abans del 15-02-2027 i, si la concedeixen, el termini passa al 15-09-2027, amb interessos de demora.", changes: false },
          { q: "Resumeix-me l'herència d'en Josep Puig: qui hereta, quins béns hi ha i què falta.", a: "Fills hereus per meitat i usdefruit universal per a la vídua. Béns: 715.000 € (pis a Barcelona, apartament a Sitges i un compte). Falten els DNI, el règim econòmic del matrimoni i marcar l'escenari com a definitiu.", changes: false },
        ],
      },
      {
        title: "Impost i repartiment",
        items: [
          { q: "Què ha de pagar cada hereu i per què?", a: "L'Anna i en Marc, 1.380,93 € cadascun; la vídua, 0 €. Explica cada pas: base, reducció per parentiu, reducció del 95 % per l'habitatge habitual i bonificació catalana.", changes: false },
          { q: "Quant és la llegítima de cada fill?", a: "89.375 € cadascun: la llegítima global és una quarta part del cabal (178.750 €, art. 451-5 CCCat). La vídua no és legitimària, però pot demanar la quarta vidual.", changes: false },
        ],
      },
      {
        title: "Documents",
        items: [
          { q: "Resumeix-me en 5 punts el testament que hi ha a l'expedient.", a: "Revoca els anteriors, llega l'usdefruit universal a la vídua, institueix hereus els dos fills, clàusula de reducció a la llegítima si impugnen i nomena marmessora la filla. Avisa que a Ulpiano falta el règim del matrimoni que cita el testament.", changes: false },
          { q: "En quin expedient és l'apartament de Sitges i quant val?", a: "A l'herència Puig Serra (#0001), amb la seva adreça i un valor de 210.000 €. Avisa que no té referència cadastral.", changes: false },
        ],
      },
      {
        title: "Redactar",
        items: [
          { q: "Redacta una carta per als fills explicant què hereten, què té la seva mare, quant paga cadascun i fins quan s'ha de presentar. No enviïs res.", a: "Escriu la carta en llenguatge planer amb les xifres i dates d'Ulpiano, i avisa que l'escenari encara no està marcat com a definitiu.", changes: false },
        ],
      },
      {
        title: "Crear i modificar",
        items: [
          { q: "Munta l'expedient de l'herència d'en Josep Puig: mort el 15-09-2026 a Barcelona, dos fills hereus per meitat, usdefruit universal per a la vídua, un pis, un apartament i un compte.", a: "Crea el client, l'expedient, la família, els tres béns i l'escenari, i llança el càlcul: 2.761,86 € d'impost en total. Tot en un minut.", changes: true },
          { q: "Afegeix un segon compte d'estalvi amb 12.000 € i digues-me quant paga ara cada hereu.", a: "L'afegeix i recalcula: cada fill passa a pagar 1.661,10 €. Pregunta si l'usdefruit de la vídua també ha de cobrir aquest compte.", changes: true },
          { q: "Posa a en Marc el DNI 12345678Z.", a: "El desa a la fitxa d'en Marc.", changes: true },
          { q: "Desfés l'últim canvi que s'ha fet des de Claude.", a: "Busca a l'historial l'últim canvi (el DNI d'en Marc) i el desfà: la fitxa torna a estar com abans.", changes: true },
        ],
      },
    ],
    undo: "Tot el que es crea o es canvia des de Claude queda a Ulpiano › Integracions › Connector MCP › Actividad y cambios recientes, amb un botó «Deshacer» per a cada canvi o per al lot sencer.",
  },
  security: {
    title: "Seguretat",
    items: [
      "Entres amb el teu usuari d'Ulpiano i el teu codi de verificació: Claude no veu mai la teva contrasenya.",
      "L'administrador del despatx encén o apaga el connector i pot revocar qualsevol connexió al moment.",
      "Cada consulta i cada canvi queda a l'historial del despatx, i els canvis es poden desfer.",
      "Claude només veu els expedients del teu despatx que el teu rol et deixa veure a Ulpiano.",
    ],
    shots: [caShots.conexiones, caShots.actividad],
  },
  problems: {
    title: "Problemes freqüents",
    items: [
      { q: "Surt «Integración MCP desactivada» en iniciar sessió", a: "L'administrador del despatx encara no ha activat el connector. Demana-li que entri a Ulpiano › Integracions › Connector MCP d'Ulpiano i premi «Activar para el despacho». Després, torna a prémer «Connecta» a Claude.", shot: caShots.desactivado },
      { q: "No veig Ulpiano al xat", a: "Cal encendre'l a cada conversa: botó «+» › Connectors › Ulpiano. Si no surt a la llista, comprova a Personalitza › Connectors que estigui connectat." },
      { q: "«Sesión caducada»", a: "La pantalla d'inici de sessió d'Ulpiano caduca als 15 minuts. Tanca-la i torna a prémer «Connecta» a Claude." },
      { q: "No em deixa crear ni canviar dades", a: "Depèn del teu rol a Ulpiano i dels permisos que vas marcar en connectar. Si vols més permisos, desconnecta Ulpiano a Claude i torna'l a connectar marcant «Crear, editar y borrar»; si el teu rol no ho permet, parla amb l'administrador." },
      { q: "No em arriba el codi de verificació", a: "Si fas servir una app d'autenticació, escriu el codi de l'app. Si no, prem «Enviar código por correo electrónico» i mira també al correu brossa." },
      { q: "Claude diu que ja tinc un connector amb aquesta adreça", a: "Ja el vas afegir abans. Busca'l a Personalitza › Connectors i prem «Connecta». En plans Team o Enterprise potser l'ha afegit el propietari del compte." },
      { q: "Amb el pla gratuït de Claude no em deixa afegir-lo", a: "El pla gratuït admet un sol connector personalitzat. Si ja en tens un altre, treu-lo o passa a un pla de pagament." },
      { q: "ChatGPT em demana iniciar sessió un altre cop", a: "Torna a connectar i inicia sessió a Ulpiano. Les teves dades no es perden." },
    ],
  },
  help: { title: "T'encalles?", body: "Escriu-nos i el connectem amb tu en una trucada curta.", cta: "Contacta amb Ulpiano", href: "/ca/contacte" },
  sourcesTitle: "Font oficial",
};

export const guideContent: Record<Locale, GuideContent> = { es, ca };
export const GUIDE_PATH: Record<Locale, string> = { es: "/ia/conectar-claude", ca: "/ca/ia/connectar-claude" };
