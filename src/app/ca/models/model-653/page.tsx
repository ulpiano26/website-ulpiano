import { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { ModelNavCa } from "@/components/modelos/ModelNavCa";
import { Model653InteractiveShellsCa } from "./Model653Client";

export const metadata: Metadata = {
  title: "Model 653: consolidació de domini",
  description:
    "Model 653: extinció d'usdefruit i quota complementària (art. 26.c LISD). Simula la consolidació abans de constituir l'usdefruit.",
  alternates: {
    canonical: "https://ulpiano.es/ca/models/model-653",
    languages: {
      es: "https://ulpiano.es/modelos/modelo-653",
      ca: "https://ulpiano.es/ca/models/model-653",
      "x-default": "https://ulpiano.es/modelos/modelo-653",
    },
  },
  openGraph: {
    url: "https://ulpiano.es/ca/models/model-653",
    images: [{ url: "https://ulpiano.es/opengraph-image", width: 1200, height: 630, alt: "Ulpiano" }],
  },

};

const summaryTable = [
  { field: "Denominació oficial", value: "Autoliquidació de l'ISD — Consolidació de domini" },
  { field: "Base legal estatal", value: "Art. 26.c) Llei 29/1987 (LISD) + Art. 51.2 RD 1629/1991 (RISD)" },
  { field: "Fet imposable", value: "Extinció de l'usdefruit i consolidació del ple domini en el nu propietari" },
  { field: "Subjecte passiu", value: "Nu propietari que consolida el ple domini" },
  { field: "Termini", value: "A Catalunya: 6 mesos per defunció de la persona titular de l'usdefruit vitalici; 1 mes per venciment del temporal o extinció per una altra causa" },
  { field: "Administració competent", value: "Administració competent en el desmembrament original" },
  { field: "Model previ", value: "Model 650 (herència) o 651 (donació), segons l'origen" },
];

const faqs = [
  {
    q: "Quan neix l'obligació de presentar el Model 653?",
    a: "A Catalunya, l'impost es merita quan s'extingeix l'usdefruit. El termini és de sis mesos si mor la persona titular de l'usdefruit vitalici i d'un mes si venç un usdefruit temporal o s'extingeix per una causa diferent de la prevista. Es computa de data a data, amb ajust al següent dia hàbil si escau. En altres comunitats, consulta l'administració competent.",
  },
  {
    q: "Com es calcula la quota del Model 653?",
    a: "Si el primer nu propietari consolida per la causa prevista, es parteix del valor fiscal original de l'usdefruit segons la seva participació, es resten les reduccions pendents aplicables i s'aplica el tipus mitjà efectiu de la liquidació original de la nua propietat. Després s'apliquen els beneficis fiscals que corresponguin.",
  },
  {
    q: "S'apliquen les normes del moment de la consolidació o del moment de la defunció original?",
    a: "Per al primer nu propietari que consolida per la causa prevista, no es recalcula l'usdefruit amb l'edat de la persona usufructuària en extingir-se. S'utilitza el valor fiscal i el tipus mitjà originals. La transmissió posterior de la nua propietat i l'extinció anticipada tenen regles específiques.",
  },
  {
    q: "Què passa si no es va presentar correctament el Model 650 en el seu moment?",
    a: "Convé revisar l'autoliquidació original i les correccions notificades per l'Administració, ja que poden afectar la liquidació de la consolidació. Una possible regularització està subjecta a les regles i els terminis aplicables.",
  },
  {
    q: "Pot Ulpiano simular la consolidació abans que s'extingeixi l'usdefruit?",
    a: "Sí. Ulpiano permet executar una simulació prospectiva: calcula la quota complementària que haurà de pagar el nu propietari quan es produeixi la consolidació, abans que ocorri. Això permet al professional planificar la càrrega fiscal total de l'operació successòria des de l'inici.",
  },
];

export default function Model653PageCa() {
  return (
    <main>

      <BreadcrumbJsonLd
        items={[
          { name: "Inici", href: "/ca" },
          { name: "Models fiscals", href: "/ca/models" },
          { name: "Model 653", href: "/ca/models/model-653" },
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
          <ModelNavCa active="653" />
          <div style={{ marginTop: "var(--space-8)" }}>
            <div className="eyebrow" style={{ color: "var(--mist)", marginBottom: "var(--space-4)" }}>
              MODEL FISCAL
            </div>
            <h1 className="h1" style={{ color: "var(--white)", marginBottom: "var(--space-6)" }}>
              Model 653: Consolidació de Domini
            </h1>
            <p className="body-lg" style={{ maxWidth: 640, color: "var(--mist)", marginBottom: "var(--space-6)" }}>
              El Model 653 permet liquidar l'ISD quan es consolida el domini després d'extingir-se un usdefruit constituït per herència o donació. La causa d'extinció, el títol original i qui consolida determinen el tractament fiscal.
            </p>
            <div style={{ display: "inline-block", padding: "var(--space-3) var(--space-4)", background: "var(--warning-bg)", borderRadius: "6px", fontSize: "13px", color: "var(--warning)" }}>
              Normativa: Art. 26.c) LISD + Art. 51.2 RISD
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--white)", padding: "var(--space-20) 0" }}>
        <div className="container">
          <div className="eyebrow" style={{ color: "var(--slate)", marginBottom: "var(--space-4)" }}>
            DEFINICIÓ
          </div>
          <h2 className="h2" style={{ color: "var(--ink)", marginBottom: "var(--space-8)" }}>
            Què és el Model 653?
          </h2>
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
            Quan s'extingeix l'usdefruit?
          </h2>
          <div className="mod-obligados-grid">
            <div>
              <h3>Defunció de la persona usufructuària</h3>
              <p>La causa més habitual. L'usdefruit del cònjuge vidu s'extingeix amb la seva defunció i els fills nus propietaris consoliden el ple domini.</p>
            </div>
            <div>
              <h3>Renúncia de la persona usufructuària</h3>
              <p>A Catalunya, la renúncia es tracta fiscalment com una donació: es compara la quota del 651 amb la del 653 i es presenta la més elevada. Si el nu propietari compra l'usdefruit, es compara amb el model 600.</p>
            </div>
            <div>
              <h3>Venciment del termini o compliment de condició</h3>
              <p>Si venç un usdefruit temporal, a Catalunya el termini del 653 és d'un mes des de l'extinció. Cal comprovar el títol constitutiu i la causa concreta.</p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--white)", padding: "var(--space-20) 0" }}>
        <div className="container">
          <div className="eyebrow" style={{ color: "var(--slate)", marginBottom: "var(--space-4)" }}>
            CÀLCUL
          </div>
          <h2 className="h2" style={{ color: "var(--ink)", marginBottom: "var(--space-8)" }}>
            La quota complementària del Model 653
          </h2>
          <p style={{ color: "var(--slate)", fontSize: "16px", lineHeight: 1.7, marginBottom: "var(--space-8)", maxWidth: 720 }}>
            Per al primer nu propietari que consolida per la causa prevista en el títol, la liquidació parteix del valor fiscal de l'usdefruit quan es va constituir, segons la part que consolida. No n'hi ha prou de restar dues quotes.
          </p>
          <div className="mod-calc-steps">
            <div className="mod-calc-step">
              <div className="mod-calc-step-num">Pas 1</div>
              <div className="mod-calc-step-text">
                Identificar el valor original de l'usdefruit corresponent a la participació del nu propietari i minorar-lo en les reduccions pendents aplicables.
              </div>
            </div>
            <div className="mod-calc-step">
              <div className="mod-calc-step-num">Pas 2</div>
              <div className="mod-calc-step-text">
                Aplicar el tipus mitjà efectiu de la liquidació original de la nua propietat i els beneficis que corresponguin. Els casos de transmissió posterior o extinció per una altra causa requereixen una liquidació específica.
              </div>
            </div>
          </div>
          <p style={{ marginTop: "var(--space-6)", color: "var(--slate)", lineHeight: 1.7 }}>
            Consulta les regles de l'<a href="https://atc.gencat.cat/ca/tributs/isd/consolidacio-domini/termini/">ATC sobre terminis</a>, <a href="https://atc.gencat.cat/ca/tributs/isd/consolidacio-domini/tributacio/">tributació i models aplicables</a> i l'<a href="https://www.boe.es/buscar/act.php?id=BOE-A-1991-27678#a51">article 51 del RISD</a>. Si el desmembrament va ser onerós o el nu propietari recupera per la causa prevista un usdefruit que havia transmès, poden correspondre altres models o supòsits de no-subjecció.
          </p>
        </div>
      </section>

      <section style={{ background: "var(--surface)", padding: "var(--space-20) 0" }}>
        <div className="container">
          <h2 className="h2" style={{ color: "var(--ink)", marginBottom: "var(--space-8)" }}>
            Amb Ulpiano
          </h2>
          <p style={{ color: "var(--slate)", fontSize: "16px", lineHeight: 1.7, marginBottom: "var(--space-6)", maxWidth: 640 }}>
            Ulpiano permet simular la consolidació del domini abans que es produeixi l'extinció de l'usdefruit. Calcula la quota complementària prospectivament, permetent al professional planificar la càrrega fiscal total des de la constitució de l'usdefruit i comparar escenaris successoris.
          </p>
          <ul style={{ marginBottom: "var(--space-8)", paddingLeft: "var(--space-6)" }}>
            <li style={{ color: "var(--slate)", fontSize: "15px", lineHeight: 1.7, marginBottom: "var(--space-3)" }}>
              Simulació prospectiva: calcula el Model 653 abans que s'extingeixi l'usdefruit.
            </li>
            <li style={{ color: "var(--slate)", fontSize: "15px", lineHeight: 1.7, marginBottom: "var(--space-3)" }}>
              Comparació d'escenaris successoris per valorar la càrrega fiscal; les extincions anticipades requereixen comprovar-ne el tractament específic.
            </li>
            <li style={{ color: "var(--slate)", fontSize: "15px", lineHeight: 1.7, marginBottom: "var(--space-3)" }}>
              Integració amb el Model 650: connecta la nua propietat original amb la consolidació posterior.
            </li>
          </ul>
          <div style={{ display: "flex", gap: "var(--space-4)", flexWrap: "wrap" }}>
            <a href="/ca/demo" className="btn-primary" style={{ padding: "var(--space-3) var(--space-6)", textDecoration: "none", borderRadius: "6px", background: "var(--ulpiano-green)", color: "var(--white)" }}>
              Veure demo
            </a>
            <a href="/ca/solucions/planificacio-successoria" className="btn-ghost" style={{ padding: "var(--space-3) var(--space-6)", textDecoration: "none", borderRadius: "6px", border: "1px solid var(--mist)", color: "var(--ink)" }}>
              Veure planificació
            </a>
          </div>
        </div>
      </section>

      <Model653InteractiveShellsCa faqs={faqs} />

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
            <a href="/ca/models/model-652" style={{ display: "block" }}>
              <h4>Model 652</h4>
              <p>Autoliquidació d'assegurances de vida en successions.</p>
            </a>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--night)", color: "var(--white)", padding: "var(--space-20) 0" }}>
        <div className="container">
          <h2 className="h2" style={{ color: "var(--white)", marginBottom: "var(--space-6)", maxWidth: 640 }}>
            El cost fiscal de l'usdefruit, calculat abans de constituir-lo.
          </h2>
          <p className="body-lg" style={{ color: "var(--mist)", marginBottom: "var(--space-8)", maxWidth: 640 }}>
            Sol·licita una demo i comprova com Ulpiano simula la consolidació de domini i compara escenaris successoris abans de prendre decisions.
          </p>
          <div style={{ display: "flex", gap: "var(--space-4)", flexWrap: "wrap" }}>
            <a href="/ca/demo" className="btn-primary" style={{ padding: "var(--space-3) var(--space-6)", textDecoration: "none", borderRadius: "6px", background: "var(--ulpiano-green)", color: "var(--white)" }}>
              Sol·licita demo
            </a>
            <a href="/ca/solucions/planificacio-successoria" className="btn-ghost" style={{ padding: "var(--space-3) var(--space-6)", textDecoration: "none", borderRadius: "6px", border: "1px solid var(--mist)", color: "var(--white)" }}>
              Veure planificació
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
