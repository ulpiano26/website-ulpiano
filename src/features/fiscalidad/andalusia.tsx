import type { Metadata } from "next";
import Link from "next/link";

export const andalusiaGuidePath = {
  es: "/guia/fiscalidad-sucesoria-andalucia",
  ca: "/ca/guia/fiscalitat-successoria-andalusia",
};

const base = "https://www.juntadeandalucia.es/organismos/atrian/areas/";
const procedures = base + "declaracion-pagos/presentacion-impuestos/sucesiones-donaciones.html";
const faq = base + "informacion-tributaria/impuestos/preguntas-frecuentes/";

const copy = {
  es: {
    title: "Impuesto sobre Sucesiones y Donaciones en Andalucía",
    description: "Guía fiscal de Andalucía para identificar los modelos 650, 660 y 651, preparar la documentación y consultar la presentación oficial.",
    jurisdiction: "Confirma primero qué administración es competente y qué normativa se aplica a la operación. Revisa la residencia habitual del causante en sucesiones y, en donaciones, la ubicación del inmueble o la residencia habitual de quien recibe otros bienes. Comprueba por separado los casos con no residentes.",
    inheritance: "Si la gestión corresponde a Andalucía, el modelo 660 recoge los datos comunes de la herencia y el 650 es la autoliquidación individual. Reúne el certificado de defunción, el de últimas voluntades y el testamento o la declaración de herederos. Revisa los justificantes adicionales según los bienes y el expediente.",
    donation: "El modelo 651 corresponde a donaciones. Identifica a las partes, los bienes y su valoración. Consulta qué documento acredita la operación y qué justificantes exige el caso concreto.",
    example: "Una hija hereda una vivienda y una cuenta bancaria de su padre. Una vez confirmada la competencia de Andalucía, reúne los certificados, el título sucesorio y los datos de ambos bienes. Con ellos prepara los datos comunes del 660 y su autoliquidación individual en el 650. Antes de presentar, revisa en la Junta los requisitos y el plazo aplicables a su caso.",
    heads: ["Competencia territorial", "Herencias: modelos 660 y 650", "Donaciones: modelo 651", "Caso hipotético"],
    sources: ["Documentación de sucesiones", "Documentación de donaciones", "Modelos y presentación oficial"],
    product: "Ulpiano calcula el ISD con normativa andaluza. Para preparar y presentar los modelos oficiales, consulta las instrucciones de la Agencia Tributaria de Andalucía.",
    fiscal: { href: "/soluciones/fiscalidad-sucesoria", label: "Ver la cobertura fiscal de Ulpiano" },
  },
  ca: {
    title: "Impost sobre Successions i Donacions a Andalusia",
    description: "Guia fiscal d’Andalusia per identificar els models 650, 660 i 651, preparar la documentació i consultar la presentació oficial.",
    jurisdiction: "Confirma primer quina administració és competent i quina normativa s’aplica a l’operació. Revisa la residència habitual del causant en successions i, en donacions, la ubicació de l’immoble o la residència habitual de qui rep altres béns. Comprova per separat els casos amb no residents.",
    inheritance: "Si la gestió correspon a Andalusia, el model 660 recull les dades comunes de l’herència i el 650 és l’autoliquidació individual. Reuneix el certificat de defunció, el d’últimes voluntats i el testament o la declaració d’hereus. Revisa els justificants addicionals segons els béns i l’expedient.",
    donation: "El model 651 correspon a donacions. Identifica les parts, els béns i la seva valoració. Consulta quin document acredita l’operació i quins justificants exigeix el cas concret.",
    example: "Una filla hereta un habitatge i un compte bancari del seu pare. Un cop confirmada la competència d’Andalusia, reuneix els certificats, el títol successori i les dades de tots dos béns. Amb aquesta informació prepara les dades comunes del 660 i la seva autoliquidació individual en el 650. Abans de presentar-los, revisa a la Junta els requisits i el termini aplicables al seu cas.",
    heads: ["Competència territorial", "Herències: models 660 i 650", "Donacions: model 651", "Cas hipotètic"],
    sources: ["Documentació de successions", "Documentació de donacions", "Models i presentació oficial"],
    product: "Ulpiano calcula l’ISD amb normativa andalusa. Per preparar i presentar els models oficials, consulta les instruccions de l’Agència Tributària d’Andalusia.",
    fiscal: { href: "/ca/solucions/fiscalitat-successoria", label: "Consulta la cobertura fiscal d’Ulpiano" },
  },
};

export function andalusiaMetadata(locale: keyof typeof copy): Metadata {
  const es = "https://ulpiano.es" + andalusiaGuidePath.es;
  const ca = "https://ulpiano.es" + andalusiaGuidePath.ca;
  const { title, description } = copy[locale];
  return {
    title,
    description,
    alternates: { canonical: locale === "es" ? es : ca, languages: { es, ca, "x-default": es } },
  };
}

export function AndalusiaGuide({ locale }: { locale: keyof typeof copy }) {
  const c = copy[locale];
  return (
    <main className="container pb-20 pt-32">
      <article className="mx-auto max-w-3xl space-y-8">
        <h1 className="h1">{c.title}</h1>
        <p className="body-lg">{c.description}</p>
        {[c.jurisdiction, c.inheritance, c.donation, c.example].map((body, index) => (
          <section key={c.heads[index]} className="space-y-3">
            <h2 className="h2">{c.heads[index]}</h2>
            <p>{body}</p>
          </section>
        ))}
        <ul className="space-y-2">
          {["impuestos-sucesiones/documentacion.html", "impuestos-donaciones/documentacion.html", procedures].map((url, index) => (
            <li key={url}><a className="underline" href={index === 2 ? url : faq + url}>{c.sources[index]}</a></li>
          ))}
        </ul>
        <p>{c.product}</p>
        <Link className="underline" href={c.fiscal.href}>{c.fiscal.label}</Link>
      </article>
    </main>
  );
}

export function ModelTerritory({ locale }: { locale: keyof typeof copy }) {
  const es = locale === "es";
  return (
    <section className="container py-12">
      <h2 className="h2">{es ? "Qué instrucciones seguir según el territorio" : "Quines instruccions cal seguir segons el territori"}</h2>
      <p className="my-4">
        {es
          ? "Esta página describe el trámite ante la Agència Tributària de Catalunya. Si la gestión corresponde a Andalucía, usa los modelos y las instrucciones de la Agencia Tributaria de Andalucía."
          : "Aquesta pàgina descriu el tràmit davant l’Agència Tributària de Catalunya. Si la gestió correspon a Andalusia, fes servir els models i les instruccions de l’Agència Tributària d’Andalusia."}
      </p>
      <Link className="underline" href={andalusiaGuidePath[locale]}>{es ? "Guía fiscal de Andalucía" : "Guia fiscal d’Andalusia"}</Link>
      <span aria-hidden="true"> · </span>
      <a className="underline" href={procedures}>{es ? "Modelos oficiales de Andalucía" : "Models oficials d’Andalusia"}</a>
    </section>
  );
}
