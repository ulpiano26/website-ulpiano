import { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { ModelNavCa } from "@/components/modelos/ModelNavCa";
import { Model652InteractiveShellsCa } from "./Model652Client";

export const metadata: Metadata = {
  title: "Model 652 a Catalunya: assegurances de vida",
  description:
    "Model 652 de Catalunya: assegurances de vida subjectes a successions, quan escau el pagament a compte, diferències amb el 651 i reduccions.",
  alternates: {
    canonical: "https://ulpiano.es/ca/models/model-652",
    languages: {
      es: "https://ulpiano.es/modelos/modelo-652",
      ca: "https://ulpiano.es/ca/models/model-652",
      "x-default": "https://ulpiano.es/modelos/modelo-652",
    },
  },
  openGraph: {
    url: "https://ulpiano.es/ca/models/model-652",
    images: [{ url: "https://ulpiano.es/opengraph-image", width: 1200, height: 630, alt: "Ulpiano" }],
  },

};

const summaryTable = [
  { field: "Denominació oficial", value: "Autoliquidació de l'ISD — Assegurances de Vida" },
  { field: "Base legal estatal", value: "Art. 9.c) Llei 29/1987 (LISD) + Art. 39 RD 1629/1991 (RISD)" },
  { field: "Base legal autonòmica", value: "Codi tributari de Catalunya (art. 631-5 per a la reducció per assegurances de vida)" },
  { field: "Fet imposable", value: "Percepció d'assegurances de vida per defunció en els supòsits subjectes a successions" },
  { field: "Subjecte passiu", value: "El beneficiari de l'assegurança de vida" },
  { field: "Termini", value: "6 mesos des de la data de defunció de l'assegurat" },
  { field: "Administració competent", value: "Agència Tributària de Catalunya (ATC), quan sigui l’administració competent" },
  { field: "Relació amb altres models", value: "Si s’hereten altres béns, el 652 és un pagament a compte quan s’utilitza per avançar el cobrament" },
];

const faqs = [
  {
    q: "Quan es presenta el Model 652 si també s’hereten altres béns?",
    a: "A Catalunya, si també heretes altres béns, pots declarar l’assegurança de vida subjecta a successions directament amb els models 660 i 650. Si en vols avançar el cobrament i encara no has presentat la declaració de l'herència, pots presentar el 652 com a autoliquidació parcial a compte. Després cal incloure l’assegurança i la resta de béns en la declaració global i descomptar la quota pagada amb el 652.",
  },
  {
    q: "Quan correspon el Model 651 en lloc del 652?",
    a: "Si l'assegurança individual té un prenedor diferent de la persona assegurada i de qui cobra, es declara en la modalitat de donacions amb el model 651, no el 652. Les assegurances col·lectives per defunció es regeixen per la modalitat de successions. Consulta la guia de l'ATC segons el teu cas.",
  },
  {
    q: "Quina reducció específica existeix per a assegurances de vida a Catalunya?",
    a: "A Catalunya, en el règim general, la reducció per assegurances de vida és del 100 % de l’import percebut, fins a 25.000 € en total per contribuent que compleixi els requisits de parentiu o assimilació, no per pòlissa. En assegurances col·lectives o contractades per l’empresa es té en compte la relació entre la persona assegurada i la beneficiària. Per a pòlisses antigues o subjectes a règims diferents, consulta les regles específiques de l’ATC.",
  },
  {
    q: "Quin termini hi ha per al Model 652?",
    a: "El termini és de 6 mesos des de la data de defunció de l'assegurat, el mateix que regeix per al Model 650. Es pot sol·licitar una pròrroga de 6 mesos addicionals dins dels primers 5 mesos (Art. 68 RISD), que comporta interessos de demora.",
  },
  {
    q: "Com es declara l’assegurança en el 660 i el 650 si ja s’ha presentat el 652?",
    a: "Si presentes el 652 per avançar el cobrament, és una autoliquidació parcial. En presentar després els models 660 i 650, cal incloure-hi també l’assegurança i indicar la quota ja ingressada perquè es descompti de la liquidació global.",
  },
  {
    q: "Pot Ulpiano generar el Model 652 automàticament?",
    a: "No. En els escenaris compatibles, el motor fiscal té en compte assegurances de vida subjectes a successions i les seves reduccions. El 652 oficial es tramita per separat a l'ATC quan correspon.",
  },
];

export default function Model652PageCa() {
  return (
    <main>

      <BreadcrumbJsonLd
        items={[
          { name: "Inici", href: "/ca" },
          { name: "Models fiscals", href: "/ca/models" },
          { name: "Model 652", href: "/ca/models/model-652" },
        ]}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.a,
              },
            })),
          }),
        }}
      />

      <section style={{ background: "var(--night)", color: "var(--white)", padding: "var(--space-20) 0" }}>
        <div className="container">
          <div style={{ marginBottom: "var(--space-6)" }}>
            <a href="/ca/models" style={{ fontSize: "14px", color: "var(--mist)", textDecoration: "none" }}>
              Models fiscals
            </a>
          </div>
          <ModelNavCa active="652" />
          <div style={{ marginTop: "var(--space-8)" }}>
            <div className="eyebrow" style={{ color: "var(--mist)", marginBottom: "var(--space-4)" }}>
              MODEL FISCAL
            </div>
            <h1 className="h1" style={{ color: "var(--white)", marginBottom: "var(--space-6)" }}>
              Model 652 a Catalunya: assegurances de vida
            </h1>
            <p className="body-lg" style={{ maxWidth: 640, color: "var(--mist)", marginBottom: "var(--space-6)" }}>
              El model 652 de l'ATC permet declarar determinades assegurances de vida per defunció subjectes a successions. No totes les assegurances tributen amb aquest model: cal distingir el prenedor, la persona assegurada i la beneficiària.
            </p>
            <div style={{ display: "inline-block", padding: "var(--space-3) var(--space-4)", background: "var(--warning-bg)", borderRadius: "6px", fontSize: "13px", color: "var(--warning)" }}>
              Normativa: Llei 29/1987 (ISD) i Decret legislatiu 1/2024 (art. 631-5, reducció)
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--white)", padding: "var(--space-20) 0" }}>
        <div className="container">
          <div className="eyebrow" style={{ color: "var(--slate)", marginBottom: "var(--space-4)" }}>
            DEFINICIÓ
          </div>
          <h2 className="h2" style={{ color: "var(--ink)", marginBottom: "var(--space-6)" }}>
            Què és el Model 652?
          </h2>
          <p style={{ color: "var(--slate)", fontSize: "16px", lineHeight: 1.7, marginBottom: "var(--space-6)", maxWidth: 720 }}>
            A Catalunya, si també s'hereten altres béns i encara no s'ha presentat la declaració de l'herència, el model 652 permet avançar el cobrament d'una assegurança de vida subjecta a successions.
          </p>
          <p style={{ color: "var(--slate)", fontSize: "16px", lineHeight: 1.7, marginBottom: "var(--space-8)", maxWidth: 720 }}>
            Si també s’hereten altres béns, es pot incloure l’assegurança directament en els models 660 i 650. Si ja s'ha presentat l'herència, correspon una complementària d'aquests models; si només es rep l'assegurança, cal comprovar l'administració competent. Si es presenta abans el 652 per avançar-ne el cobrament, és una autoliquidació parcial: en la declaració global es torna a incloure l’assegurança i es descompta la quota ja ingressada. Consulta la{" "}
            <a href="https://atc.gencat.cat/ca/tributs/isd/assegurances-vida/declarar-asseguranca-vida/">guia de l’ATC sobre assegurances de vida</a>.
          </p>
          <div style={{ marginTop: "var(--space-8)" }}>
            {summaryTable.map((row) => (
              <div key={row.field} className="mod-summary-row">
                <div className="mod-summary-field">{row.field}</div>
                <div className="mod-summary-value">{row.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "var(--surface)", padding: "var(--space-20) 0" }}>
        <div className="container">
          <div className="eyebrow" style={{ color: "var(--slate)", marginBottom: "var(--space-4)" }}>
            SUPÒSITS
          </div>
          <h2 className="h2" style={{ color: "var(--ink)", marginBottom: "var(--space-8)" }}>
            Quan es tributa pel Model 652?
          </h2>
          <div className="mod-obligados-grid">
            <div>
              <h3>Prenedor, assegurat i beneficiari</h3>
              <p>En una assegurança individual, si prenedor i assegurat coincideixen i cobra una altra persona, s'aplica la modalitat de successions. També les assegurances col·lectives per defunció tenen aquest tractament.</p>
            </div>
            <div>
              <h3>Quan correspon el 651</h3>
              <p>Quan en una pòlissa individual per defunció el prenedor no és l'assegurat ni qui cobra, correspon la modalitat de donacions (model 651).</p>
            </div>
            <div>
              <h3>Persona física beneficiària</h3>
              <p>El subjecte passiu és sempre una persona física. Si el beneficiari és una persona jurídica, el tractament fiscal és diferent.</p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--white)", padding: "var(--space-20) 0" }}>
        <div className="container">
          <h2 className="h2" style={{ color: "var(--ink)", marginBottom: "var(--space-8)" }}>
            Amb Ulpiano
          </h2>
          <p style={{ color: "var(--slate)", fontSize: "16px", lineHeight: 1.7, marginBottom: "var(--space-6)", maxWidth: 640 }}>
            En els escenaris compatibles, Ulpiano permet tenir en compte els imports d'assegurances de vida en el càlcul de successions per beneficiari i revisar les reduccions aplicables. No genera ni presenta el Model 652 oficial.
          </p>
          <ul style={{ marginBottom: "var(--space-8)", paddingLeft: "var(--space-6)" }}>
            <li style={{ color: "var(--slate)", fontSize: "15px", lineHeight: 1.7, marginBottom: "var(--space-3)" }}>
              Registre d'imports d'assegurances subjectes a successions en les atribucions compatibles.
            </li>
            <li style={{ color: "var(--slate)", fontSize: "15px", lineHeight: 1.7, marginBottom: "var(--space-3)" }}>
              Càlcul de reduccions catalanes d'assegurances de vida quan es compleixen els requisits (art. 631-5).
            </li>
            <li style={{ color: "var(--slate)", fontSize: "15px", lineHeight: 1.7, marginBottom: "var(--space-3)" }}>
              Consulta a l'ATC el tràmit oficial del 652, quan escaigui.
            </li>
          </ul>
          <div style={{ display: "flex", gap: "var(--space-4)", flexWrap: "wrap" }}>
            <a href="/ca/demo" className="btn-primary" style={{ padding: "var(--space-3) var(--space-6)", textDecoration: "none", borderRadius: "6px", background: "var(--ulpiano-green)", color: "var(--white)" }}>
              Veure demo
            </a>
            <a href="/ca/solucions/fiscalitat-successoria" className="btn-ghost" style={{ padding: "var(--space-3) var(--space-6)", textDecoration: "none", borderRadius: "6px", border: "1px solid var(--mist)", color: "var(--ink)" }}>
              Veure motor fiscal complet
            </a>
          </div>
        </div>
      </section>

      <Model652InteractiveShellsCa faqs={faqs} />

      <section style={{ background: "var(--surface)", padding: "var(--space-20) 0" }}>
        <div className="container">
          <h2 className="h2" style={{ color: "var(--ink)", marginBottom: "var(--space-8)" }}>
            Altres models relacionats
          </h2>
          <div className="mod-related-grid">
            <a href="/ca/models/model-650" style={{ display: "block" }}>
              <h4>Model 650</h4>
              <p>Autoliquidació per herència de béns i drets del caudal relicte.</p>
            </a>
            <a href="/ca/models/model-660" style={{ display: "block" }}>
              <h4>Model 660</h4>
              <p>Inventari de béns i drets que integren el caudal hereditari.</p>
            </a>
            <a href="/ca/models/model-651" style={{ display: "block" }}>
              <h4>Model 651</h4>
              <p>Autoliquidació per donació de béns i drets entre vius.</p>
            </a>
            <a href="/ca/models/model-653" style={{ display: "block" }}>
              <h4>Model 653</h4>
              <p>Model català de consolidació de domini per extinció de l'usdefruit.</p>
            </a>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--night)", color: "var(--white)", padding: "var(--space-20) 0" }}>
        <div className="container">
          <h2 className="h2" style={{ color: "var(--white)", marginBottom: "var(--space-6)", maxWidth: 640 }}>
            Revisa la fiscalitat de l'herència des de l'expedient.
          </h2>
          <p className="body-lg" style={{ color: "var(--mist)", marginBottom: "var(--space-8)", maxWidth: 640 }}>
            Sol·licita una demo per conèixer els càlculs i models fiscals disponibles segons la normativa aplicable.
          </p>
          <div style={{ display: "flex", gap: "var(--space-4)", flexWrap: "wrap" }}>
            <a href="/ca/demo" className="btn-primary" style={{ padding: "var(--space-3) var(--space-6)", textDecoration: "none", borderRadius: "6px", background: "var(--ulpiano-green)", color: "var(--white)" }}>
              Sol·licita demo
            </a>
            <a href="/ca/solucions/fiscalitat-successoria" className="btn-ghost" style={{ padding: "var(--space-3) var(--space-6)", textDecoration: "none", borderRadius: "6px", border: "1px solid var(--mist)", color: "var(--white)" }}>
              Veure solució
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
