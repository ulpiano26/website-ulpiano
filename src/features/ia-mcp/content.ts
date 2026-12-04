/**
 * Sección «Ulpiano en Claude y ChatGPT (MCP)» de /ia y /ca/ia.
 * Solo lo que existe hoy (BRIEF landing-rediseno, 02-12-2026). La home resume; /ia profundiza.
 */
import type { Locale } from "@/features/home/content";

export type IaMcpContent = {
  title: string;
  lead: string;
  stepsTitle: string;
  steps: string[];
  endpointLabel: string;
  endpoint: string;
  toolsTitle: string;
  tools: { name: string; body: string }[];
  limitsTitle: string;
  limits: string[];
  faqTitle: string;
  faq: { q: string; a: string }[];
  cta: string;
  demoHref: string;
  guideCta: string;
  guideHref: string;
};

const es: IaMcpContent = {
  title: "Ulpiano en Claude y ChatGPT: el conector MCP",
  lead:
    "Ulpiano tiene un conector remoto MCP (Model Context Protocol) para Claude y ChatGPT. Cada miembro del despacho pregunta por sus expedientes en el chat que ya usa, con su usuario de Ulpiano, y las cifras salen de los mismos motores de cálculo que la plataforma.",
  stepsTitle: "Cómo se conecta",
  steps: [
    "El despacho activa el conector en el backoffice de Ulpiano.",
    "Cada persona añade el conector remoto de Ulpiano en su Claude o su ChatGPT.",
    "Inicia sesión con su usuario de Ulpiano (OAuth 2.1) y confirma el doble factor.",
  ],
  endpointLabel: "Dirección del conector",
  endpoint: "https://gateway.ulpiano.es/mcp",
  toolsTitle: "Qué se puede pedir desde el chat",
  tools: [
    { name: "Consultar y buscar", body: "Expedientes, personas y bienes, también el texto de dentro de los PDF." },
    { name: "Resumen de expediente", body: "Estado, herederos, inventario y lo que falta, en una respuesta." },
    { name: "Panel de plazos", body: "Qué vence esta semana y qué expedientes necesitan atención." },
    {
      name: "Cálculos con los motores de Ulpiano",
      body: "Liquidación del ISD, legítimas y simulaciones de escenarios, con la ley de la fecha del fallecimiento o de la donación.",
    },
    { name: "Documentos", body: "Leer los documentos del expediente y subir otros nuevos." },
    { name: "Crear y editar", body: "Solo si el despacho lo permite, y siempre con deshacer." },
  ],
  limitsTitle: "Qué no hace",
  limits: [
    "No ve nada que el rol de esa persona no permita ver en Ulpiano.",
    "No calcula con el modelo de lenguaje: los importes salen del motor de Ulpiano.",
    "No funciona si el despacho no lo ha activado.",
    "No deja cambios sin rastro: todo queda en el registro del despacho.",
  ],
  faqTitle: "Preguntas sobre el conector",
  faq: [
    {
      q: "¿Qué es el conector MCP de Ulpiano?",
      a: "Es un servidor MCP remoto en https://gateway.ulpiano.es/mcp que permite a Claude y a ChatGPT consultar Ulpiano en nombre de un usuario del despacho. MCP (Model Context Protocol) es el estándar con el que estos asistentes se conectan a herramientas externas.",
    },
    {
      q: "¿Cómo se activa?",
      a: "El despacho lo activa en el backoffice de Ulpiano. Después, cada miembro añade el conector en su Claude o ChatGPT e inicia sesión con su usuario de Ulpiano mediante OAuth 2.1 y doble factor.",
    },
    {
      q: "¿Qué datos ve Claude o ChatGPT?",
      a: "Los mismos que esa persona ve en Ulpiano según su rol, ni uno más. Lo que se consulta o se hace desde el chat queda en el registro del despacho.",
    },
    {
      q: "¿Se pueden modificar expedientes desde el chat?",
      a: "Solo si el despacho lo permite. En ese caso se puede crear y editar, y cada cambio se puede deshacer.",
    },
    {
      q: "¿Quién hace los cálculos del impuesto y de las legítimas?",
      a: "Los motores de Ulpiano, los mismos que usa la plataforma. Claude o ChatGPT piden el cálculo y explican el resultado, pero no calculan las cifras.",
    },
  ],
  cta: "Pide una demo del conector",
  demoHref: "/demo",
  guideCta: "Guía paso a paso para conectarlo",
  guideHref: "/ia/conectar-claude",
};

const ca: IaMcpContent = {
  title: "Ulpiano a Claude i ChatGPT: el connector MCP",
  lead:
    "Ulpiano té un connector remot MCP (Model Context Protocol) per a Claude i ChatGPT. Cada membre del despatx pregunta pels seus expedients al xat que ja fa servir, amb el seu usuari d'Ulpiano, i les xifres surten dels mateixos motors de càlcul que la plataforma.",
  stepsTitle: "Com es connecta",
  steps: [
    "El despatx activa el connector al backoffice d'Ulpiano.",
    "Cada persona afegeix el connector remot d'Ulpiano al seu Claude o al seu ChatGPT.",
    "Inicia sessió amb el seu usuari d'Ulpiano (OAuth 2.1) i confirma el doble factor.",
  ],
  endpointLabel: "Adreça del connector",
  endpoint: "https://gateway.ulpiano.es/mcp",
  toolsTitle: "Què es pot demanar des del xat",
  tools: [
    { name: "Consultar i cercar", body: "Expedients, persones i béns, també el text de dins dels PDF." },
    { name: "Resum d'expedient", body: "Estat, hereus, inventari i el que falta, en una resposta." },
    { name: "Tauler de terminis", body: "Què venç aquesta setmana i quins expedients necessiten atenció." },
    {
      name: "Càlculs amb els motors d'Ulpiano",
      body: "Liquidació de l'ISD, llegítimes i simulacions d'escenaris, amb la llei de la data de la defunció o de la donació.",
    },
    { name: "Documents", body: "Llegir els documents de l'expedient i pujar-ne de nous." },
    { name: "Crear i editar", body: "Només si el despatx ho permet, i sempre amb desfer." },
  ],
  limitsTitle: "Què no fa",
  limits: [
    "No veu res que el rol d'aquella persona no permeti veure a Ulpiano.",
    "No calcula amb el model de llenguatge: els imports surten del motor d'Ulpiano.",
    "No funciona si el despatx no l'ha activat.",
    "No deixa canvis sense rastre: tot queda al registre del despatx.",
  ],
  faqTitle: "Preguntes sobre el connector",
  faq: [
    {
      q: "Què és el connector MCP d'Ulpiano?",
      a: "És un servidor MCP remot a https://gateway.ulpiano.es/mcp que permet a Claude i a ChatGPT consultar Ulpiano en nom d'un usuari del despatx. MCP (Model Context Protocol) és l'estàndard amb què aquests assistents es connecten a eines externes.",
    },
    {
      q: "Com s'activa?",
      a: "El despatx l'activa al backoffice d'Ulpiano. Després, cada membre afegeix el connector al seu Claude o ChatGPT i inicia sessió amb el seu usuari d'Ulpiano mitjançant OAuth 2.1 i doble factor.",
    },
    {
      q: "Quines dades veu Claude o ChatGPT?",
      a: "Les mateixes que aquella persona veu a Ulpiano segons el seu rol, ni una més. El que es consulta o es fa des del xat queda al registre del despatx.",
    },
    {
      q: "Es poden modificar expedients des del xat?",
      a: "Només si el despatx ho permet. En aquest cas es pot crear i editar, i cada canvi es pot desfer.",
    },
    {
      q: "Qui fa els càlculs de l'impost i de les llegítimes?",
      a: "Els motors d'Ulpiano, els mateixos que fa servir la plataforma. Claude o ChatGPT demanen el càlcul i n'expliquen el resultat, però no calculen les xifres.",
    },
  ],
  cta: "Demana una demo del connector",
  demoHref: "/ca/demo",
  guideCta: "Guia pas a pas per connectar-lo",
  guideHref: "/ca/ia/connectar-claude",
};

export const iaMcpContent: Record<Locale, IaMcpContent> = { es, ca };
