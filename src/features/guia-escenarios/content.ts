import type { Locale } from "@/features/home/content";

export const GUIDE_PATH: Record<Locale, string> = {
  es: "/guia/escenarios-sucesorios",
  ca: "/ca/guia/escenaris-successoris",
};

export interface VideoChapter {
  id: string;
  label: string;
  time: number;
  timeLabel: string;
}

export interface CalloutItem {
  num: number;
  title: string;
  body: string;
}

export interface GuideStep {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  lead: string;
  body: string;
  image: string;
  imageAlt: string;
  callouts: CalloutItem[];
  tipTitle: string;
  tipBody: string;
}

export interface ComparisonRow {
  criterion: string;
  definitive: string;
  alternative: string;
}

export interface GuideContent {
  metaTitle: string;
  metaDescription: string;
  breadcrumb: { home: string; solutions: string; page: string };
  badge: string;
  title: string;
  lead: string;
  summary: Array<{ label: string; text: string }>;
  heroCtas: { primary: string; secondary: string };
  video: {
    src: string;
    poster: string;
    title: string;
    caption: string;
    duration: string;
    playLabel: string;
    chaptersLabel: string;
    chapters: VideoChapter[];
  };
  toc: Array<{ id: string; label: string }>;
  concept: {
    title: string;
    lead: string;
    cards: Array<{ title: string; body: string }>;
  };
  stepsTitle: string;
  stepsLead: string;
  zoomLabel: string;
  closeLabel: string;
  steps: GuideStep[];
  comparison: {
    title: string;
    lead: string;
    colCriterion: string;
    colDefinitive: string;
    colAlternative: string;
    rows: ComparisonRow[];
  };
  practices: {
    title: string;
    lead: string;
    items: Array<{ title: string; body: string }>;
  };
  faq: {
    title: string;
    items: Array<{ q: string; a: string }>;
  };
  cta: {
    title: string;
    body: string;
    primary: { label: string; href: string };
    secondary: { label: string; href: string };
  };
}

export const guideContent: Record<Locale, GuideContent> = {
  es: {
    metaTitle: "Guía de escenarios sucesorios — Cómo simular repartos e ISD",
    metaDescription:
      "Aprende cómo funcionan los escenarios sucesorios en Ulpiano: compara alternativas de reparto, valida legítimas, calcula el Impuesto sobre Sucesiones y fija el escenario definitivo.",
    breadcrumb: {
      home: "Inicio",
      solutions: "Planificación sucesoria",
      page: "Guía de escenarios sucesorios",
    },
    badge: "Guía práctica de producto",
    title: "Cómo funcionan los escenarios sucesorios",
    lead: "Simula distintas formas de repartir una misma herencia, compara al instante su impacto en el Impuesto sobre Sucesiones y Donaciones (ISD) y promueve a definitivo el escenario acordado antes de firmar en notaría.",
    summary: [
      {
        label: "Qué es",
        text: "Una simulación independiente de reparto y fiscalidad sobre el mismo inventario de bienes y personas del expediente.",
      },
      {
        label: "Para qué sirve",
        text: "Comparar alternativas (usufructo universal, legados, renuncias, mejora) sin duplicar el expediente ni recalcular hojas de cálculo.",
      },
      {
        label: "Qué genera",
        text: "El escenario definitivo alimenta directamente la liquidación del ISD (Modelos 650/660) y el cuaderno particional.",
      },
    ],
    heroCtas: {
      primary: "Ver paso a paso",
      secondary: "Probar con una demo",
    },
    video: {
      src: "/guia/escenarios-sucesorios/demo-escenarios-sucesorios.mp4",
      poster: "/guia/escenarios-sucesorios/poster-escenarios-sucesorios.png",
      title: "Recorrido visual por los escenarios sucesorios en Ulpiano",
      caption: "Recorrido interactivo de 28 segundos. Haz clic en cualquier capítulo para saltar directamente a ese paso.",
      duration: "0:28",
      playLabel: "Reproducir recorrido en vídeo",
      chaptersLabel: "Capítulos del vídeo",
      chapters: [
        { id: "intro", label: "Resumen", time: 0, timeLabel: "0:00" },
        { id: "panel", label: "1. Panel", time: 3, timeLabel: "0:03" },
        { id: "crear", label: "2. Crear", time: 8, timeLabel: "0:08" },
        { id: "reparto", label: "3. Reparto", time: 13, timeLabel: "0:13" },
        { id: "fiscalidad", label: "4. Fiscalidad", time: 18, timeLabel: "0:18" },
        { id: "definitivo", label: "5. Definitivo", time: 23, timeLabel: "0:23" },
      ],
    },
    toc: [
      { id: "que-es", label: "Qué es un escenario" },
      { id: "paso-1-panel", label: "1. Panel y comparativa" },
      { id: "paso-2-crear", label: "2. Crear una simulación" },
      { id: "paso-3-reparto", label: "3. Reparto y beneficiarios" },
      { id: "paso-4-fiscalidad", label: "4. Fiscalidad e ISD" },
      { id: "paso-5-configuracion", label: "5. Configuración y definitivo" },
      { id: "comparativa", label: "Definitivo vs alternativo" },
      { id: "buenas-practicas", label: "Buenas prácticas" },
      { id: "preguntas", label: "Preguntas frecuentes" },
    ],
    concept: {
      title: "Un mismo expediente, múltiples hipótesis de reparto",
      lead: "En una sucesión real rara vez existe una única manera de adjudicar el caudal relicto. Los escenarios sucesorios de Ulpiano te permiten trabajar varias opciones en paralelo sobre una única fuente de verdad: el inventario de bienes, las deudas y las personas del expediente.",
      cards: [
        {
          title: "Inventario compartido, cero duplicidades",
          body: "Si actualizas el valor de un inmueble o incorporas una cuenta bancaria en el expediente, todos los escenarios recalculan automáticamente sus cuotas e impuestos.",
        },
        {
          title: "Cálculo jurídico y fiscal sincronizado",
          body: "Cada escenario combina la ley civil aplicable (derecho común o foral) con la normativa autonómica del ISD para reflejar legítimas, usufructos, reducciones y bonificaciones reales.",
        },
        {
          title: "Un único escenario definitivo",
          body: "Puedes crear tantas simulaciones como necesites para negociar con los herederos, pero solo una queda marcada como definitiva para emitir documentos y modelos fiscales.",
        },
      ],
    },
    stepsTitle: "Paso a paso: del borrador al escenario definitivo",
    stepsLead:
      "Cada pantalla está marcada con referencias numeradas para que identifiques exactamente qué hace cada bloque en la aplicación. Pulsa sobre cualquier captura para ampliarla.",
    zoomLabel: "Ampliar captura",
    closeLabel: "Cerrar vista ampliada",
    steps: [
      {
        id: "paso-1-panel",
        number: "01",
        eyebrow: "Paso 1 · Vista general",
        title: "Domina el panel de escenarios y compara cuotas al instante",
        lead: "Al entrar en la pestaña Escenarios sucesorios verás siempre una jerarquía clara: arriba destaca el escenario definitivo activo y debajo se agrupan todos los escenarios alternativos listos para comparar.",
        body: "De un solo vistazo puedes contrastar cuánto paga cada opción en Impuesto sobre Sucesiones, qué volumen de reducciones y bonificaciones aprovecha y qué ley civil y normativa autonómica están aplicadas. Además, puedes promover cualquier alternativa arrastrándola sobre la tarjeta superior o desde su menú de acciones.",
        image: "/guia/escenarios-sucesorios/01-panel-escenarios.png",
        imageAlt: "Panel principal de Escenarios sucesorios en Ulpiano con escenario definitivo arriba y alternativos debajo",
        callouts: [
          {
            num: 1,
            title: "Escenario definitivo",
            body: "Tarjeta destacada con el reparto oficial activo. Es la única fuente que se usa al generar el cuaderno particional y las liquidaciones del ISD.",
          },
          {
            num: 2,
            title: "ISD, reducciones y normativa",
            body: "Panel de cifras clave con cuota total estimada, ahorro fiscal obtenido y el marco legal vigente (ley civil de reparto y comunidad autónoma fiscal).",
          },
          {
            num: 3,
            title: "Crear simulación",
            body: "El botón «+ Nuevo escenario» abre una nueva hipótesis de reparto sin alterar el escenario definitivo ni tocar los datos del inventario.",
          },
          {
            num: 4,
            title: "Alternativos comparables",
            body: "Lista compacta de simulaciones paralelas con su cuota estimada y reducciones. Puedes abrir cualquiera o arrastrarla arriba para hacerla definitiva.",
          },
        ],
        tipTitle: "Cambio reversible sin pérdida de datos",
        tipBody:
          "Cuando promueves un escenario alternativo a definitivo, el anterior no se borra: pasa automáticamente a la lista de alternativos para conservar todo tu historial.",
      },
      {
        id: "paso-2-crear",
        number: "02",
        eyebrow: "Paso 2 · Nueva hipótesis",
        title: "Crea un nuevo escenario con su estrategia bien documentada",
        lead: "Al pulsar «+ Nuevo escenario» se abre el asistente de creación. En menos de un minuto defines qué supuesto vas a modelar y bajo qué tipo de sucesión opera.",
        body: "Nombrar bien cada escenario y dejar una nota breve marca la diferencia cuando el expediente se revisa semanas después o se comparte con otros compañeros del despacho y con los propios herederos.",
        image: "/guia/escenarios-sucesorios/02-crear-escenario.png",
        imageAlt: "Modal para crear un nuevo escenario sucesorio con nombre, tipo de sucesión y descripción",
        callouts: [
          {
            num: 1,
            title: "Nombre identificativo",
            body: "Usa títulos descriptivos que expresen la estrategia (por ejemplo, «Testamento con cautela socini» o «Adjudicación directa con exceso de adjudicación»).",
          },
          {
            num: 2,
            title: "Herencia testada o intestada",
            body: "Indica si existe testamento válido o si debe aplicarse el orden sucesorio legal según la vecindad civil del causante.",
          },
          {
            num: 3,
            title: "Notas de estrategia",
            body: "Anota el criterio jurídico, la petición del cliente o la fecha de la propuesta para que cualquier miembro del equipo entienda el contexto al abrirla.",
          },
        ],
        tipTitle: "Atajo útil: duplica un escenario existente",
        tipBody:
          "Si ya tienes un reparto casi cerrado y solo quieres probar una variación (como la renuncia de un heredero o un legado concreto), puedes duplicar el escenario desde su menú «…» y editar únicamente el cambio.",
      },
      {
        id: "paso-3-reparto",
        number: "03",
        eyebrow: "Paso 3 · Adjudicación de bienes",
        title: "Configura beneficiarios, roles sucesorios y reparto de bienes",
        lead: "Dentro del escenario, la pestaña Reparto concentra toda la ingeniería jurídica: quién interviene, qué título jurídico ostenta y qué porcentaje o bien concreto recibe.",
        body: "Ulpiano valida de forma continua que las asignaciones sean coherentes con el tipo de sucesión, las legítimas y los derechos del cónyuge viudo, mostrando avisos contextuales antes de que el error llegue a la escritura o al impuesto.",
        image: "/guia/escenarios-sucesorios/03-reparto-beneficiarios.png",
        imageAlt: "Vista de detalle de un escenario sucesorio mostrando pestañas, avisos jurídicos y listado de beneficiarios",
        callouts: [
          {
            num: 1,
            title: "Navegación Reparto · Fiscalidad · Config.",
            body: "Tres vistas integradas dentro del mismo escenario para pasar del reparto civil al impacto tributario y a sus ajustes sin perder contexto.",
          },
          {
            num: 2,
            title: "Avisos jurídicos en tiempo real",
            body: "Alertas tempranas si faltan datos relevantes, hay bienes sin adjudicar o existe alguna inconsistencia en cuotas o legítimas.",
          },
          {
            num: 3,
            title: "Beneficiarios y roles",
            body: "Identificación clara de cada interviniente (Heredero, Legatario, Usufructuario, Legitimario) con su parentesco, grupo fiscal y participación.",
          },
          {
            num: 4,
            title: "Cuotas y bienes asignados",
            body: "Detalle de los bienes adjudicados en pleno dominio, nuda propiedad o usufructo y su valor económico dentro de la masa hereditaria.",
          },
        ],
        tipTitle: "Pruebas limpias con usufructo y legados",
        tipBody:
          "Crea un escenario manteniendo el usufructo universal del cónyuge y otro conmutándolo por bienes en pleno dominio para enseñar a la familia la diferencia exacta en liquidez e ISD.",
      },
      {
        id: "paso-4-fiscalidad",
        number: "04",
        eyebrow: "Paso 4 · Impacto tributario",
        title: "Analiza la fiscalidad del escenario y el ISD heredero a heredero",
        lead: "En la pestaña Fiscalidad compruebas de inmediato el coste tributario real de tu reparto: desde el resumen agregado de la herencia hasta la liquidación individual de cada beneficiario.",
        body: "El motor fiscal aplica automáticamente las reducciones estatales y autonómicas (parentesco, vivienda habitual, empresa familiar, discapacidad, seguros de vida), el coeficiente multiplicador por patrimonio preexistente y las bonificaciones vigentes en la comunidad autónoma competente.",
        image: "/guia/escenarios-sucesorios/04-fiscalidad-isd.png",
        imageAlt: "Pestaña Fiscalidad de un escenario sucesorio con resumen del ISD, alertas de valoración y liquidación por beneficiario",
        callouts: [
          {
            num: 1,
            title: "Caudal, ahorro e ISD total",
            body: "Cabecera con las grandes magnitudes del escenario: caudal relicto, masa hereditaria neta, total de reducciones aplicadas y cuota final del ISD.",
          },
          {
            num: 2,
            title: "Alertas de valoración y requisitos",
            body: "Avisos automáticos cuando algún bien requiere revisar su valor de referencia o existen condiciones que afectan a una reducción fiscal.",
          },
          {
            num: 3,
            title: "Liquidación por beneficiario",
            body: "Desglose completo de base imponible, reducciones, base liquidable, cuota íntegra, bonificación y cuota a ingresar para cada heredero o legatario.",
          },
          {
            num: 4,
            title: "Vista global o individual",
            body: "Alterna entre el cuadro conjunto de toda la herencia y la ficha detallada de un beneficiario concreto para preparar su reunión o su Modelo 650.",
          },
        ],
        tipTitle: "Justifica tus decisiones con cifras trazables",
        tipBody:
          "Cada reducción aplicada refleja la base sobre la que se calcula, facilitando explicar al cliente por qué una alternativa ahorra impuestos frente a otra.",
      },
      {
        id: "paso-5-configuracion",
        number: "05",
        eyebrow: "Paso 5 · Marco normativo y cierre",
        title: "Verifica el marco normativo, gestiona versiones y fija el definitivo",
        lead: "La pestaña Configuración te permite revisar el estado del escenario, confirmar la ley civil y la comunidad autónoma fiscal aplicables y conservar instantáneas inmutables de las versiones aprobadas.",
        body: "Cuando el cliente da luz verde al reparto, marca el escenario como definitivo. Desde ese instante quedará fijado como referencia oficial del expediente para generar la documentación sucesoria y las autoliquidaciones.",
        image: "/guia/escenarios-sucesorios/05-configuracion-escenario.png",
        imageAlt: "Pestaña Configuración del escenario sucesorio mostrando estado Simulado o Definitivo, marco legal y versiones",
        callouts: [
          {
            num: 1,
            title: "Estado Simulado vs Definitivo",
            body: "Control explícito para distinguir las hipótesis de trabajo del reparto aprobado que se traslada a escritura y modelos tributarios.",
          },
          {
            num: 2,
            title: "Marco legal y fiscal",
            body: "Revisión de la ley civil aplicable (Derecho civil común o foral) y de la normativa autonómica del ISD que gobierna este escenario.",
          },
          {
            num: 3,
            title: "Versiones inmutables",
            body: "Trazabilidad de los hitos guardados para que puedas auditar qué reparto se propuso en cada fecha sin riesgo de sobrescribir un acuerdo previo.",
          },
        ],
        tipTitle: "Listo para pasar a documentación y modelos",
        tipBody:
          "Antes de marcar el escenario como definitivo, repasa que no queden alertas críticas en Reparto ni en Fiscalidad: así el cuaderno particional y el Modelo 650 saldrán cuadrados a la primera.",
      },
    ],
    comparison: {
      title: "Escenario definitivo frente a escenario alternativo",
      lead: "Entender la diferencia entre ambos estados evita errores al preparar modelos fiscales o compartir propuestas con la familia.",
      colCriterion: "Aspecto",
      colDefinitive: "Escenario definitivo",
      colAlternative: "Escenario alternativo (simulación)",
      rows: [
        {
          criterion: "Cuántos puede haber",
          definitive: "Exactamente uno activo por expediente.",
          alternative: "Ilimitados, tantos como hipótesis quieras comparar.",
        },
        {
          criterion: "Cálculo del ISD",
          definitive: "Calculado en tiempo real y usado como cifra oficial del expediente.",
          alternative: "Calculado en tiempo real únicamente para comparar alternativas.",
        },
        {
          criterion: "Modelos 650 / 660 y documentos",
          definitive: "Alimenta la generación del cuaderno particional y las liquidaciones.",
          alternative: "No altera los documentos oficiales ni las autoliquidaciones.",
        },
        {
          criterion: "Cuándo utilizarlo",
          definitive: "Cuando los herederos aprueban el reparto o para la opción principal en curso.",
          alternative: "Para probar mejoras, renuncias, conmutación de usufructo o escenarios de planificación.",
        },
        {
          criterion: "Cómo cambiarlo",
          definitive: "Se sustituye automáticamente al promover otra alternativa.",
          alternative: "Arrastra la tarjeta arriba en el panel o pulsa «Marcar como definitivo».",
        },
      ],
    },
    practices: {
      title: "Cuatro buenas prácticas de despachos que ya usan escenarios",
      lead: "Pequeños hábitos que aceleran las reuniones con herederos y dejan tu expediente blindado ante cualquier revisión.",
      items: [
        {
          title: "1. Conserva siempre el «Escenario base» sin tocar",
          body: "Crea un primer escenario con el reparto literal del testamento (o la sucesión intestada) y úsalo como referencia para medir el ahorro real de cualquier optimización.",
        },
        {
          title: "2. Compara usufructo frente a adjudicación en pleno dominio",
          body: "En herencias con cónyuge viudo e hijos, simular la conmutación del usufructo permite visualizar el impacto inmediato en el ISD y evitar futuras consolidaciones gravosas.",
        },
        {
          title: "3. Nombra cada alternativa por su efecto, no por «Prueba 2»",
          body: "Usar títulos como «Opción A · Usufructo universal» y «Opción B · Conmutación vivienda + metálico» hace que el cliente entienda el panel en segundos durante la videollamada.",
        },
        {
          title: "4. Mantén las alternativas descartadas como respaldo",
          body: "No borres las simulaciones que la familia rechazó: sirven como constancia documental de que el despacho evaluó y explicó todas las vías fiscales disponibles.",
        },
      ],
    },
    faq: {
      title: "Preguntas frecuentes sobre escenarios sucesorios",
      items: [
        {
          q: "¿Si creo un escenario alternativo se duplican los bienes o las personas del expediente?",
          a: "No. Todos los escenarios de un expediente comparten exactamente el mismo inventario de bienes, deudas y personas. Si modificas la valoración de un inmueble o añades un saldo bancario, el cambio se refleja automáticamente en todos los escenarios.",
        },
        {
          q: "¿Qué ocurre con el escenario definitivo anterior si marco otro como definitivo?",
          a: "No se pierde nada. El escenario que era definitivo pasa automáticamente a la lista de escenarios alternativos conservando todo su reparto, notas y cálculos fiscales, y podrás volver a activarlo en cualquier momento.",
        },
        {
          q: "¿Puedo simular distintas comunidades autónomas o leyes civiles en un mismo expediente?",
          a: "Cada escenario hereda por defecto la vecindad civil y la normativa autonómica del expediente, y desde su pestaña de Configuración puedes comprobar y ajustar el marco aplicable cuando analizas casos con puntos de conexión dudosos o planificación preventiva.",
        },
        {
          q: "¿Los cambios en una simulación afectan a los documentos o al Modelo 650?",
          a: "No. Mientras un escenario esté en estado alternativo (simulado), puedes experimentar libremente con porcentajes, legados o renuncias sin afectar al cuaderno particional ni a las autoliquidaciones ligadas al escenario definitivo.",
        },
        {
          q: "¿Pueden ver los escenarios los clientes con acceso externo al expediente?",
          a: "Sí, desde el portal compartido del expediente se muestra de forma clara el escenario activo y las alternativas que decidas compartir para facilitar la toma de decisiones de los herederos.",
        },
        {
          q: "¿Cómo afecta a los derechos forales como Cataluña, Aragón, Galicia, Navarra o País Vasco?",
          a: "Ulpiano incorpora las particularidades civiles (legítimas, cuarta falcidia, usufructos viduales, apartaciones) y la normativa autonómica del ISD correspondiente para que las simulaciones reflejen el derecho real aplicable al causante.",
        },
      ],
    },
    cta: {
      title: "¿Quieres ver los escenarios sucesorios con un expediente de tu despacho?",
      body: "Te enseñamos en 20 minutos cómo modelar alternativas de reparto, calcular el ISD por comunidad autónoma y pasar del escenario definitivo al cuaderno particional.",
      primary: { label: "Solicitar una demo", href: "/demo" },
      secondary: { label: "Ver planificación sucesoria", href: "/soluciones/planificacion-sucesoria" },
    },
  },
  ca: {
    metaTitle: "Guia d'escenaris successoris — Com simular repartiments i ISD",
    metaDescription:
      "Aprèn com funcionen els escenaris successoris a Ulpiano: compara alternatives de repartiment, valida llegítimes, calcula l'Impost sobre Successions i fixa l'escenari definitiu.",
    breadcrumb: {
      home: "Inici",
      solutions: "Planificació successòria",
      page: "Guia d'escenaris successoris",
    },
    badge: "Guia pràctica de producte",
    title: "Com funcionen els escenaris successoris",
    lead: "Simula diferents maneres de repartir una mateixa herència, compara a l'instant l'impacte en l'Impost sobre Successions i Donacions (ISD) i promou a definitiu l'escenari acordat abans de signar a notaria.",
    summary: [
      {
        label: "Què és",
        text: "Una simulació independent de repartiment i fiscalitat sobre el mateix inventari de béns i persones de l'expedient.",
      },
      {
        label: "Per a què serveix",
        text: "Comparar alternatives (usdefruit universal, llegats, renúncies, commutació) sense duplicar l'expedient ni refer fulls de càlcul.",
      },
      {
        label: "Què genera",
        text: "L'escenari definitiu alimenta directament la liquidació de l'ISD (Models 650/660) i el quadern particional.",
      },
    ],
    heroCtas: {
      primary: "Veure pas a pas",
      secondary: "Provar amb una demo",
    },
    video: {
      src: "/guia/escenarios-sucesorios/demo-escenarios-sucesorios.mp4",
      poster: "/guia/escenarios-sucesorios/poster-escenarios-sucesorios.png",
      title: "Recorregut visual pels escenaris successoris a Ulpiano",
      caption: "Recorregut interactiu de 28 segons. Fes clic a qualsevol capítol per saltar directament a aquell pas.",
      duration: "0:28",
      playLabel: "Reproduir recorregut en vídeo",
      chaptersLabel: "Capítols del vídeo",
      chapters: [
        { id: "intro", label: "Resum", time: 0, timeLabel: "0:00" },
        { id: "panel", label: "1. Panell", time: 3, timeLabel: "0:03" },
        { id: "crear", label: "2. Crear", time: 8, timeLabel: "0:08" },
        { id: "reparto", label: "3. Repartiment", time: 13, timeLabel: "0:13" },
        { id: "fiscalidad", label: "4. Fiscalitat", time: 18, timeLabel: "0:18" },
        { id: "definitivo", label: "5. Definitiu", time: 23, timeLabel: "0:23" },
      ],
    },
    toc: [
      { id: "que-es", label: "Què és un escenari" },
      { id: "paso-1-panel", label: "1. Panell i comparativa" },
      { id: "paso-2-crear", label: "2. Crear una simulació" },
      { id: "paso-3-reparto", label: "3. Repartiment i beneficiaris" },
      { id: "paso-4-fiscalidad", label: "4. Fiscalitat i ISD" },
      { id: "paso-5-configuracion", label: "5. Configuració i definitiu" },
      { id: "comparativa", label: "Definitiu vs alternatiu" },
      { id: "buenas-practicas", label: "Bones pràctiques" },
      { id: "preguntas", label: "Preguntes freqüents" },
    ],
    concept: {
      title: "Un mateix expedient, múltiples hipòtesis de repartiment",
      lead: "En una successió real rarament hi ha una única manera d'adjudicar el cabal relicte. Els escenaris successoris d'Ulpiano et permeten treballar diverses opcions en paral·lel sobre una única font de veritat: l'inventari de béns, els deutes i les persones de l'expedient.",
      cards: [
        {
          title: "Inventari compartit, zero duplicitats",
          body: "Si actualitzes el valor d'un immoble o afegeixes un compte bancari a l'expedient, tots els escenaris recalculen automàticament les seves quotes i impostos.",
        },
        {
          title: "Càlcul jurídic i fiscal sincronitzat",
          body: "Cada escenari combina la llei civil aplicable (dret català, comú o altres drets forals) amb la normativa autonòmica de l'ISD per reflectir llegítimes, usdefruits, reduccions i bonificacions reals.",
        },
        {
          title: "Un únic escenari definitiu",
          body: "Pots crear tantes simulacions com necessitis per negociar amb els hereus, però només una queda marcada com a definitiva per emetre documents i models fiscals.",
        },
      ],
    },
    stepsTitle: "Pas a pas: de l'esborrany a l'escenari definitiu",
    stepsLead:
      "Cada pantalla està marcada amb referències numerades perquè identifiquis exactament què fa cada bloc dins l'aplicació. Prem sobre qualsevol captura per ampliar-la.",
    zoomLabel: "Ampliar captura",
    closeLabel: "Tancar vista ampliada",
    steps: [
      {
        id: "paso-1-panel",
        number: "01",
        eyebrow: "Pas 1 · Vista general",
        title: "Domina el panell d'escenaris i compara quotes a l'instant",
        lead: "En entrar a la pestanya Escenaris successoris veuràs sempre una jerarquia clara: a dalt destaca l'escenari definitiu actiu i a sota s'agrupen tots els escenaris alternatius preparats per comparar.",
        body: "D'un sol cop d'ull pots contrastar quant paga cada opció en Impost sobre Successions, quin volum de reduccions i bonificacions aprofita i quina llei civil i normativa autonòmica hi apliquen. A més, pots promoure qualsevol alternativa arrossegant-la sobre la targeta superior o des del seu menú d'accions.",
        image: "/guia/escenarios-sucesorios/01-panel-escenarios.png",
        imageAlt: "Panell principal d'Escenaris successoris a Ulpiano amb l'escenari definitiu a dalt i els alternatius a sota",
        callouts: [
          {
            num: 1,
            title: "Escenari definitiu",
            body: "Targeta destacada amb el repartiment oficial actiu. És l'única font utilitzada en generar el quadern particional i les liquidacions de l'ISD.",
          },
          {
            num: 2,
            title: "ISD, reduccions i normativa",
            body: "Panell de xifres clau amb quota total estimada, estalvi fiscal obtingut i marc legal vigent (llei civil de repartiment i comunitat autònoma fiscal).",
          },
          {
            num: 3,
            title: "Crear simulació",
            body: "El botó «+ Nou escenari» obre una nova hipòtesi de repartiment sense alterar l'escenari definitiu ni tocar les dades de l'inventari.",
          },
          {
            num: 4,
            title: "Alternatius comparables",
            body: "Llista compacta de simulacions paral·leles amb la seva quota estimada i reduccions. Pots obrir-ne qualsevol o arrossegar-la a dalt per fer-la definitiva.",
          },
        ],
        tipTitle: "Canvi reversible sense pèrdua de dades",
        tipBody:
          "Quan promous un escenari alternatiu a definitiu, l'anterior no s'esborra: passa automàticament a la llista d'alternatius per conservar tot l'historial.",
      },
      {
        id: "paso-2-crear",
        number: "02",
        eyebrow: "Pas 2 · Nova hipòtesi",
        title: "Crea un nou escenari amb la seva estratègia ben documentada",
        lead: "En prémer «+ Nou escenari» s'obre l'assistent de creació. En menys d'un minut defineixes quin supòsit modelaràs i sota quin tipus de successió opera.",
        body: "Anomenar bé cada escenari i deixar-hi una nota breu marca la diferència quan l'expedient es revisa setmanes després o es comparteix amb altres companys del despatx i amb els hereus.",
        image: "/guia/escenarios-sucesorios/02-crear-escenario.png",
        imageAlt: "Finestra per crear un nou escenari successori amb nom, tipus de successió i descripció",
        callouts: [
          {
            num: 1,
            title: "Nom identificatiu",
            body: "Fes servir títols descriptius que expressin l'estratègia (per exemple, «Testament amb usdefruit universal» o «Commutació de l'usdefruit vidu»).",
          },
          {
            num: 2,
            title: "Herència testada o intestada",
            body: "Indica si existeix testament vàlid o si s'ha d'aplicar l'ordre successori legal segons el veïnatge civil del causant.",
          },
          {
            num: 3,
            title: "Notes d'estratègia",
            body: "Anota el criteri jurídic, la petició del client o la data de la proposta perquè qualsevol membre de l'equip n'entengui el context en obrir-la.",
          },
        ],
        tipTitle: "Drecera útil: duplica un escenari existent",
        tipBody:
          "Si ja tens un repartiment gairebé tancat i només vols provar una variació (com la renúncia d'un hereu o un llegat concret), duplica l'escenari des del menú «…» i edita només el canvi.",
      },
      {
        id: "paso-3-reparto",
        number: "03",
        eyebrow: "Pas 3 · Adjudicació de béns",
        title: "Configura beneficiaris, rols successoris i repartiment de béns",
        lead: "Dins l'escenari, la pestanya Repartiment concentra tota l'enginyeria jurídica: qui hi intervé, quin títol jurídic ostenta i quin percentatge o bé concret rep.",
        body: "Ulpiano valida de manera contínua que les assignacions siguin coherents amb el tipus de successió, les llegítimes i els drets del cònjuge vidu, mostrant avisos contextuals abans que l'error arribi a l'escriptura o a l'impost.",
        image: "/guia/escenarios-sucesorios/03-reparto-beneficiarios.png",
        imageAlt: "Vista de detall d'un escenari successori amb pestanyes, avisos jurídics i llistat de beneficiaris",
        callouts: [
          {
            num: 1,
            title: "Navegació Repartiment · Fiscalitat · Config.",
            body: "Tres vistes integrades dins del mateix escenari per passar del repartiment civil a l'impacte tributari i als ajustos sense perdre context.",
          },
          {
            num: 2,
            title: "Avisos jurídics en temps real",
            body: "Alertes primerenques si falten dades rellevants, hi ha béns sense adjudicar o alguna inconsistència en quotes o llegítimes.",
          },
          {
            num: 3,
            title: "Beneficiaris i rols",
            body: "Identificació clara de cada intervinent (Hereu, Legatari, Usufructuari, Legitimari) amb el seu parentiu, grup fiscal i participació.",
          },
          {
            num: 4,
            title: "Quotes i béns assignats",
            body: "Detall dels béns adjudicats en ple domini, nua propietat o usdefruit i el seu valor econòmic dins la massa hereditària.",
          },
        ],
        tipTitle: "Proves netes amb usdefruit i llegats",
        tipBody:
          "Crea un escenari mantenint l'usdefruit universal del cònjuge i un altre commutant-lo per béns en ple domini per mostrar a la família la diferència exacta en liquiditat i ISD.",
      },
      {
        id: "paso-4-fiscalidad",
        number: "04",
        eyebrow: "Pas 4 · Impacte tributari",
        title: "Analitza la fiscalitat de l'escenari i l'ISD hereu per hereu",
        lead: "A la pestanya Fiscalitat comproves immediatament el cost tributari real del teu repartiment: des del resum agregat de l'herència fins a la liquidació individual de cada beneficiari.",
        body: "El motor fiscal aplica automàticament les reduccions estatals i autonòmiques (parentiu, habitatge habitual, empresa familiar, discapacitat, assegurances de vida), el coeficient multiplicador per patrimoni preexistent i les bonificacions vigents a la comunitat autònoma competent.",
        image: "/guia/escenarios-sucesorios/04-fiscalidad-isd.png",
        imageAlt: "Pestanya Fiscalitat d'un escenari successori amb resum de l'ISD, alertes de valoració i liquidació per beneficiari",
        callouts: [
          {
            num: 1,
            title: "Cabal, estalvi i ISD total",
            body: "Capçalera amb les grans magnituds de l'escenari: cabal relicte, massa hereditària neta, total de reduccions aplicades i quota final de l'ISD.",
          },
          {
            num: 2,
            title: "Alertes de valoració i requisits",
            body: "Avisos automàtics quan algun bé requereix revisar el seu valor de referència o existeixen condicions que afecten una reducció fiscal.",
          },
          {
            num: 3,
            title: "Liquidació per beneficiari",
            body: "Desglossament complet de base imposable, reduccions, base liquidable, quota íntegra, bonificació i quota a ingressar per a cada hereu o legatari.",
          },
          {
            num: 4,
            title: "Vista global o individual",
            body: "Alterna entre el quadre conjunt de tota l'herència i la fitxa detallada d'un beneficiari concret per preparar la seva reunió o el seu Model 650.",
          },
        ],
        tipTitle: "Justifica les decisions amb xifres traçables",
        tipBody:
          "Cada reducció aplicada mostra la base sobre la qual es calcula, cosa que facilita explicar al client per què una alternativa estalvia impostos respecte a una altra.",
      },
      {
        id: "paso-5-configuracion",
        number: "05",
        eyebrow: "Pas 5 · Marc normatiu i tancament",
        title: "Verifica el marc normatiu, gestiona versions i fixa el definitiu",
        lead: "La pestanya Configuració et permet revisar l'estat de l'escenari, confirmar la llei civil i la comunitat autònoma fiscal aplicables i conservar instantànies immutables de les versions aprovades.",
        body: "Quan el client dona llum verda al repartiment, marca l'escenari com a definitiu. A partir d'aquest moment quedarà fixat com a referència oficial de l'expedient per generar la documentació successòria i les autoliquidacions.",
        image: "/guia/escenarios-sucesorios/05-configuracion-escenario.png",
        imageAlt: "Pestanya Configuració de l'escenari successori amb l'estat Simulat o Definitiu, marc legal i versions",
        callouts: [
          {
            num: 1,
            title: "Estat Simulat vs Definitiu",
            body: "Control explícit per distingir les hipòtesis de treball del repartiment aprovat que es trasllada a escriptura i models tributaris.",
          },
          {
            num: 2,
            title: "Marc legal i fiscal",
            body: "Revisió de la llei civil aplicable (Dret civil català, comú o foral) i de la normativa autonòmica de l'ISD que governa aquest escenari.",
          },
          {
            num: 3,
            title: "Versions immutables",
            body: "Traçabilitat de les fites guardades per poder auditar quin repartiment es va proposar en cada data sense risc de sobreescriure un acord previ.",
          },
        ],
        tipTitle: "Llest per passar a documentació i models",
        tipBody:
          "Abans de marcar l'escenari com a definitiu, repassa que no quedin alertes crítiques a Repartiment ni a Fiscalitat: així el quadern particional i el Model 650 sortiran quadrats a la primera.",
      },
    ],
    comparison: {
      title: "Escenari definitiu enfront d'escenari alternatiu",
      lead: "Entendre la diferència entre tots dos estats evita errors en preparar models fiscals o compartir propostes amb la família.",
      colCriterion: "Aspecte",
      colDefinitive: "Escenari definitiu",
      colAlternative: "Escenari alternatiu (simulació)",
      rows: [
        {
          criterion: "Quants n'hi pot haver",
          definitive: "Exactament un d'actiu per expedient.",
          alternative: "Il·limitats, tants com hipòtesis vulguis comparar.",
        },
        {
          criterion: "Càlcul de l'ISD",
          definitive: "Calculat en temps real i usat com a xifra oficial de l'expedient.",
          alternative: "Calculat en temps real únicament per comparar alternatives.",
        },
        {
          criterion: "Models 650 / 660 i documents",
          definitive: "Alimenta la generació del quadern particional i les liquidacions.",
          alternative: "No altera els documents oficials ni les autoliquidacions.",
        },
        {
          criterion: "Quan utilitzar-lo",
          definitive: "Quan els hereus aproven el repartiment o per a l'opció principal en curs.",
          alternative: "Per provar millores, renúncies, commutació d'usdefruit o escenaris de planificació.",
        },
        {
          criterion: "Com canviar-lo",
          definitive: "Se substitueix automàticament en promoure una altra alternativa.",
          alternative: "Arrossega la targeta a dalt al panell o prem «Marcar com a definitiu».",
        },
      ],
    },
    practices: {
      title: "Quatre bones pràctiques de despatxos que ja usen escenaris",
      lead: "Petits hàbits que acceleren les reunions amb hereus i deixen l'expedient blindat davant qualsevol revisió.",
      items: [
        {
          title: "1. Conserva sempre l'«Escenari base» sense tocar",
          body: "Crea un primer escenari amb el repartiment literal del testament (o la successió intestada) i usa'l com a referència per mesurar l'estalvi real de qualsevol optimització.",
        },
        {
          title: "2. Compara usdefruit enfront d'adjudicació en ple domini",
          body: "En herències amb cònjuge vidu i fills, simular la commutació de l'usdefruit permet visualitzar l'impacte immediat en l'ISD i evitar futures consolidacions costoses.",
        },
        {
          title: "3. Anomena cada alternativa pel seu efecte, no «Prova 2»",
          body: "Utilitzar títols com «Opció A · Usdefruit universal» i «Opció B · Commutació habitatge + metàl·lic» fa que el client entengui el panell en segons durant la videotrucada.",
        },
        {
          title: "4. Mantén les alternatives descartades com a suport documental",
          body: "No esborris les simulacions que la família ha rebutjat: serveixen com a constància que el despatx va avaluar i explicar totes les vies fiscals disponibles.",
        },
      ],
    },
    faq: {
      title: "Preguntes freqüents sobre escenaris successoris",
      items: [
        {
          q: "Si creo un escenari alternatiu es dupliquen els béns o les persones de l'expedient?",
          a: "No. Tots els escenaris d'un expedient comparteixen exactament el mateix inventari de béns, deutes i persones. Si modifiques la valoració d'un immoble o afegeixes un saldo bancari, el canvi es reflecteix automàticament en tots els escenaris.",
        },
        {
          q: "Què passa amb l'escenari definitiu anterior si en marco un altre com a definitiu?",
          a: "No es perd res. L'escenari que era definitiu passa automàticament a la llista d'escenaris alternatius conservant tot el repartiment, notes i càlculs fiscals, i podràs tornar-lo a activar en qualsevol moment.",
        },
        {
          q: "Puc simular diferents comunitats autònomes o lleis civils en un mateix expedient?",
          a: "Cada escenari hereta per defecte el veïnatge civil i la normativa autonòmica de l'expedient, i des de la seva pestanya de Configuració pots comprovar i ajustar el marc aplicable quan analitzes casos amb punts de connexió dubtosos o planificació preventiva.",
        },
        {
          q: "Els canvis en una simulació afecten els documents o el Model 650?",
          a: "No. Mentre un escenari estigui en estat alternatiu (simulat), pots experimentar lliurement amb percentatges, llegats o renúncies sense afectar el quadern particional ni les autoliquidacions lligades a l'escenari definitiu.",
        },
        {
          q: "Poden veure els escenaris els clients amb accés extern a l'expedient?",
          a: "Sí, des del portal compartit de l'expedient es mostra de manera clara l'escenari actiu i les alternatives que decideixis compartir per facilitar la presa de decisions dels hereus.",
        },
        {
          q: "Com s'aplica als drets civils propis com Catalunya, Aragó, Galícia, Navarra o el País Basc?",
          a: "Ulpiano incorpora les particularitats civils (llegítima catalana, quarta falcídia, quarta vidual, usdefruits vidus) i la normativa autonòmica de l'ISD corresponent perquè les simulacions reflecteixin el dret real aplicable al causant.",
        },
      ],
    },
    cta: {
      title: "Vols veure els escenaris successoris amb un expedient del teu despatx?",
      body: "T'ensenyem en 20 minuts com modelar alternatives de repartiment, calcular l'ISD per comunitat autònoma i passar de l'escenari definitiu al quadern particional.",
      primary: { label: "Sol·licitar una demo", href: "/ca/demo" },
      secondary: { label: "Veure planificació successòria", href: "/ca/solucions/planificacio-successoria" },
    },
  },
};
