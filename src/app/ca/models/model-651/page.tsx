import { ModelTerritory } from "@/features/fiscalidad/andalusia";
import { Metadata } from "next";
import Link from "next/link";
import { Model651InteractiveShellsCa } from "./Model651Client";
import { ModelNavCa } from "@/components/modelos/ModelNavCa";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: "Model 651 a Catalunya: com declarar una donació",
  description:
    "Com presentar el model 651 a Catalunya: qui declara la donació, termini general d’un mes i documentació que demana l’Agència Tributària de Catalunya.",
  alternates: {
    canonical: "https://ulpiano.es/ca/models/model-651",
    languages: {
      es: "https://ulpiano.es/modelos/modelo-651",
      ca: "https://ulpiano.es/ca/models/model-651",
      "x-default": "https://ulpiano.es/modelos/modelo-651",
    },
  },
  openGraph: {
    title: "Model 651 a Catalunya: com declarar una donació | Ulpiano",
    description:
      "Com presentar el model 651 a Catalunya: qui declara la donació, termini general d’un mes i documentació que demana l’Agència Tributària de Catalunya.",
    url: "https://ulpiano.es/ca/models/model-651",
    images: [{ url: "https://ulpiano.es/opengraph-image", width: 1200, height: 630, alt: "Ulpiano" }],
  },

};

const summaryTable = [
  {
    field: "Denominació oficial",
    value: "Autoliquidació de l'ISD — Donacions",
  },
  {
    field: "Base legal estatal",
    value: "Llei 29/1987 (LISD) + RD 1629/1991 (RISD)",
  },
  {
    field: "Base legal autonòmica",
    value: "Decret legislatiu 1/2024, arts. 632-1 i seg. i 633-1 a 633-3",
  },
  {
    field: "Fet imposable",
    value:
      "Adquisició de béns i drets per donació o qualsevol negoci jurídic gratuït inter vivos",
  },
  {
    field: "Subjecte passiu",
    value: "El donatari (qui rep la donació)",
  },
  {
    field: "Termini",
    value: "Un mes des de l’acte o contracte de donació",
  },
  {
    field: "Administració competent",
    value: "Immobles a Espanya: comunitat on estan situats; altres béns: residència habitual del donatari, amb regles especials per a no residents",
  },
  {
    field: "IRPF del donant",
    value: "Pot haver-hi un guany patrimonial subjecte a l’IRPF, llevat d’excepcions",
  },
];

const faqs = [
  {
    q: "Quina és la diferència entre el Model 651 i el Model 650?",
    a: "El Model 651 correspon a donacions en vida i el 650 a adquisicions per causa de mort. El cost depèn del bé, el parentiu, les reduccions, el patrimoni preexistent i, si escau, de l’IRPF del donant. A Catalunya no hi ha una reducció general per parentiu en donacions; les herències tenen reduccions i bonificacions pròpies.",
  },
  {
    q: "Té la donació implicacions en l'IRPF del donant?",
    a: "Pot generar un guany patrimonial per al donant si el bé s’ha revaloritzat; no passa necessàriament en totes les donacions. Hi ha supòsits d’exempció, com la transmissió de l’habitatge habitual per majors de 65 anys si es compleixen els requisits. Les pèrdues per transmissions lucratives entre vius no es computen. En les transmissions per defunció no es genera cap guany ni pèrdua per al causant (art. 33 LIRPF).",
  },
  {
    q: "Quin és el termini per presentar el Model 651?",
    a: "A Catalunya, el termini general per presentar i ingressar és d’un mes de data a data des de la donació. Si no hi ha dia equivalent en el mes de venciment, venç el darrer dia del mes; si és inhàbil, es trasllada al primer hàbil següent.",
  },
  {
    q: "Quines reduccions s'apliquen a les donacions a Catalunya?",
    a: "El Decret legislatiu 1/2024 preveu reduccions condicionades, entre elles el primer habitatge habitual dels descendents (95%, amb reducció màxima de 60.000 €, o 120.000 € si la discapacitat és com a mínim del 65%), empresa familiar i determinades aportacions a patrimonis protegits. No hi ha una reducció general de 60.000 € per parentiu ni una bonificació general del 60% en donacions. La tarifa reduïda dels grups I i II és progressiva (5%, 7% i 9%), subjecta a formalització en escriptura pública o resolució judicial i als altres requisits legals. Si inicialment no es formalitza en escriptura pública, s’ha d’elevar a pública en un mes des del lliurament o la celebració del negoci.",
  },
  {
    q: "Pot Ulpiano calcular i comparar donació vs herència?",
    a: "Sí. Ulpiano genera el Model 651 automàticament i permet comparar escenaris: quin seria el cost fiscal si transmetéssiu un bé en vida (donació) enfront de transmeteu-lo per herència. El comparador inclou l'impacte en IRPF del donant i la diferència de reduccions i bonificacions entre ambdues vies.",
  },
];

export default function Model651CaPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Inici", href: "/ca" },
          { name: "Models fiscals", href: "/ca/models" },
          { name: "Model 651", href: "/ca/models/model-651" },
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

      {/* Hero Section */}
      <section
        style={{
          background: "var(--night)",
          paddingTop: "calc(64px + var(--space-12))",
          paddingBottom: "var(--space-16)",
          color: "white",
        }}
      >
        <div className="container">
          {/* Breadcrumb */}
          <nav style={{ marginBottom: "var(--space-8)" }}>
            <ol
              style={{
                display: "flex",
                gap: "8px",
                fontSize: "14px",
                listStyle: "none",
                padding: 0,
                margin: 0,
              }}
            >
              <li>
                <Link
                  href="/ca"
                  style={{
                    color: "rgba(255,255,255,0.5)",
                    textDecoration: "none",
                    transition: "color 200ms ease",
                  }}
                >
                  Inici
                </Link>
              </li>
              <li style={{ color: "rgba(255,255,255,0.3)" }}>›</li>
              <li>
                <Link
                  href="/ca/models"
                  style={{
                    color: "rgba(255,255,255,0.5)",
                    textDecoration: "none",
                    transition: "color 200ms ease",
                  }}
                >
                  Models
                </Link>
              </li>
              <li style={{ color: "rgba(255,255,255,0.3)" }}>›</li>
              <li style={{ color: "rgba(255,255,255,0.9)" }}>Model 651</li>
            </ol>
          </nav>

          <ModelNavCa active="651" />

          <div
            className="eyebrow"
            style={{
              color: "rgba(255,255,255,0.7)",
              marginBottom: "var(--space-4)",
              marginTop: "var(--space-6)",
            }}
          >
            MODEL FISCAL
          </div>

          <h1
            className="h1"
            style={{ color: "white", marginBottom: "var(--space-6)" }}
          >
            Model 651 a Catalunya: autoliquidació d’una donació
          </h1>

          <p
            className="body-lg"
            style={{ color: "rgba(255,255,255,0.9)", maxWidth: 720 }}
          >
            El Model 651 és el formulari d'autoliquidació que el donatari ha de
            presentar per liquidar l'Impost sobre Successions i Donacions (ISD)
            en la seva modalitat d'adquisicions inter vivos gratuïtes —
            donacions.
          </p>
          <p style={{ marginTop: "var(--space-4)" }}>
            <a href="https://atc.gencat.cat/ca/tributs/isd/donacions/declarar-donacio/" style={{ color: "var(--white)", textDecoration: "underline" }}>
              Tràmit oficial i documentació del model 651 (ATC)
            </a>
          </p>

          <div
            style={{
              display: "inline-block",
              marginTop: "var(--space-6)",
              padding: "12px 16px",
              background: "rgba(255,255,255,0.1)",
              borderRadius: "6px",
              fontSize: "14px",
              color: "rgba(255,255,255,0.85)",
              borderLeft: "3px solid var(--ulpiano-green)",
            }}
          >
            Normativa a Catalunya: Decret legislatiu 1/2024, arts. 632-1 i seg. i 633-1 a 633-3
          </div>
        </div>
      </section>

      <ModelTerritory locale="ca" />

      {/* Què és el Model 651? */}
      <section style={{ background: "var(--white)", padding: "var(--space-20) 0" }}>
        <div className="container">
          <div className="eyebrow" style={{ color: "var(--slate)" }}>
            DEFINICIÓ
          </div>
          <h2
            className="h2"
            style={{ color: "var(--ink)", marginBottom: "var(--space-8)" }}
          >
            Què és el Model 651?
          </h2>

          <div style={{ maxWidth: 720, marginBottom: "var(--space-8)" }}>
            <p style={{ fontSize: "16px", color: "var(--slate)", lineHeight: 1.6 }}>
              El Model 651 és el document d'autoliquidació de l'Impost sobre
              Successions i Donacions (ISD) en la seva modalitat de transmissions
              inter vivos gratuïtes. S'utilitza quan una persona realitza una
              donació — és a dir, transmet béns o drets a títol gratuït en vida
              —.
            </p>
            <p
              style={{
                fontSize: "16px",
                color: "var(--slate)",
                lineHeight: 1.6,
                marginTop: "var(--space-4)",
              }}
            >
              A diferència de les successions mortis causa (Model 650), on els
              béns es transmeten per falleciment del donant, en la donació ambdues
              parts estan vives. A Catalunya, la regulació específica es troba en
              el Decret legislatiu 1/2024, que estableix reduccions específiques,
              tarifes i coeficients.
            </p>
          </div>

          {/* Summary Table */}
          <div style={{ marginTop: "var(--space-12)" }}>
            {summaryTable.map((row, idx) => (
              <div key={idx} className="mod-summary-row">
                <div className="mod-summary-field">{row.field}</div>
                <div className="mod-summary-value">{row.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Qui ha de presentar? */}
      <section style={{ background: "var(--surface)", padding: "var(--space-20) 0" }}>
        <div className="container">
          <div className="eyebrow" style={{ color: "var(--slate)" }}>
            OBLIGATS TRIBUTARIS
          </div>
          <h2
            className="h2"
            style={{ color: "var(--ink)", marginBottom: "var(--space-8)" }}
          >
            Qui ha de presentar el Model 651?
          </h2>

          <div style={{ maxWidth: 720, marginBottom: "var(--space-10)" }}>
            <p style={{ fontSize: "16px", color: "var(--slate)", lineHeight: 1.6 }}>
              El subjecte passiu del Model 651 és el donatari, és a dir, la
              persona que rep la donació. És el donatari qui ha de presentar
              l’autoliquidació davant de l’administració competent. Per a
              residents a Espanya, les donacions d’immobles situats a Espanya
              corresponen a la comunitat on radiquen; per als altres béns, es
              té en compte la residència habitual del donatari segons el còmput
              dels darrers cinc anys. En supòsits internacionals cal comprovar
              la competència de l’AEAT. Si correspon a l’ATC, el termini general
              és d’un mes de data a data.
            </p>
          </div>

          {/* Warning Box */}
          <div
            style={{
              background: "rgba(251, 191, 36, 0.08)",
              border: "1px solid rgba(251, 191, 36, 0.3)",
              borderRadius: "8px",
              padding: "var(--space-6)",
              marginTop: "var(--space-10)",
              maxWidth: 720,
            }}
          >
            <div
              style={{
                display: "flex",
                gap: "var(--space-4)",
                alignItems: "flex-start",
              }}
            >
              <div style={{ fontSize: "20px", lineHeight: 1 }}>⚠</div>
              <div>
                <div
                  style={{
                    fontWeight: 600,
                    color: "var(--ink)",
                    marginBottom: "var(--space-2)",
                    fontSize: "15px",
                  }}
                >
                  IMPLICACIÓ EN L'IRPF DEL DONANT
                </div>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--slate)",
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  Encara que el donatari liquida l’ISD, el donant pot tenir un
                  guany patrimonial en l’IRPF si el bé s’ha revaloritzat. Hi ha
                  excepcions, com l’habitatge habitual de majors de 65 anys si
                  es compleixen les condicions legals. No es computen les pèrdues
                  derivades de donacions. En cas de defunció no es genera cap
                  guany ni pèrdua per al causant (art. 33 LIRPF).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Donació vs Herència */}
      <section style={{ background: "var(--white)", padding: "var(--space-20) 0" }}>
        <div className="container">
          <div className="eyebrow" style={{ color: "var(--slate)" }}>
            COMPARATIVA
          </div>
          <h2
            className="h2"
            style={{ color: "var(--ink)", marginBottom: "var(--space-10)" }}
          >
            Donació o herència? Diferències fiscals clau
          </h2>

          <div style={{ overflowX: "auto" }}>
            <table className="mod-table">
              <thead>
                <tr>
                  <th>Criteri</th>
                  <th>Model 651 (Donació)</th>
                  <th>Model 650 (Herència)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Termini presentació</td>
                  <td>Un mes a Catalunya</td>
                  <td>6 mesos</td>
                </tr>
                <tr>
                  <td>Benefici fiscal per parentiu</td>
                  <td>Tarifa reduïda 5%, 7% i 9% per a grups I-II si escau</td>
                  <td>99% de bonificació per al cònjuge; altres segons grup i base</td>
                </tr>
                <tr>
                  <td>IRPF del transmitent</td>
                  <td>Possible guany; hi ha excepcions</td>
                  <td>No es genera guany ni pèrdua (art. 33.3.b LIRPF)</td>
                </tr>
                <tr>
                  <td>Reducció general per parentiu (grup II)</td>
                  <td>No existeix en donacions</td>
                  <td>100.000 € cònjuge, parella estable i fills de 21 anys o més; 50.000 € altres descendents de 21 anys o més; 30.000 € ascendents</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: "var(--space-6)", color: "var(--slate)" }}>
            Consulta les fonts oficials de l’ATC:{" "}
            <a href="https://atc.gencat.cat/ca/tributs/isd/donacions/competencies/">administració competent</a>,{" "}
            <a href="https://atc.gencat.cat/ca/tributs/isd/donacions/reduccions/">reduccions</a>{" "}i{" "}
            <a href="https://atc.gencat.cat/ca/tributs/isd/donacions/tarifa-coeficients-multiplicadors/">tarifes i coeficients</a>.
          </p>
        </div>
      </section>

      {/* Amb Ulpiano */}
      <section style={{ background: "var(--surface)", padding: "var(--space-20) 0" }}>
        <div className="container">
          <div className="eyebrow" style={{ color: "var(--slate)" }}>
            AMB ULPIANO
          </div>
          <h2
            className="h2"
            style={{
              color: "var(--ink)",
              marginBottom: "var(--space-8)",
              maxWidth: 500,
            }}
          >
            Donació o herència? La resposta està en els números.
          </h2>

          <div style={{ maxWidth: 720, marginBottom: "var(--space-10)" }}>
            <ul style={{ fontSize: "16px", color: "var(--slate)", lineHeight: 1.8 }}>
              <li>
                Càlcul automàtic de la quota de l'ISD a Catalunya amb reduccions,
                tarifes i coeficients aplicables.
              </li>
              <li>
                Comparador d'escenaris: quin seria el cost fiscal de la donació
                enfront de transmetre per herència.
              </li>
              <li>
                Impacte complet en IRPF del donant, inclòs el guany patrimonial.
              </li>
            </ul>
          </div>

          <div
            style={{
              display: "flex",
              gap: "var(--space-4)",
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            <Link
              href="/ca/demo"
              className="btn-primary"
              style={{ textDecoration: "none" }}
            >
              Sol·licita una demo
            </Link>
            <Link
              href="/ca/solucions/fiscalitat-successoria"
              className="btn-ghost btn-ghost--dark"
              style={{ textDecoration: "none" }}
            >
              Veure motor fiscal complet →
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <Model651InteractiveShellsCa faqs={faqs} />

      {/* Models relacionats */}
      <section style={{ background: "var(--surface)", padding: "var(--space-20) 0" }}>
        <div className="container">
          <h2
            className="h2"
            style={{ color: "var(--ink)", marginBottom: "var(--space-10)" }}
          >
            Models relacionats
          </h2>

          <div className="mod-related-grid">
            <Link
              href="/ca/models/model-650"
              style={{
                textDecoration: "none",
                padding: "var(--space-6)",
                background: "var(--white)",
                borderRadius: "8px",
                border: "1px solid var(--mist)",
                transition: "all 200ms ease",
              }}
            >
              <div
                style={{
                  fontSize: "13px",
                  fontWeight: 500,
                  color: "var(--ulpiano-green)",
                  marginBottom: "var(--space-2)",
                }}
              >
                MODEL 650
              </div>
              <div
                style={{
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "var(--ink)",
                }}
              >
                Successions mortis causa
              </div>
            </Link>

            <Link
              href="/ca/models/model-652"
              style={{
                textDecoration: "none",
                padding: "var(--space-6)",
                background: "var(--white)",
                borderRadius: "8px",
                border: "1px solid var(--mist)",
                transition: "all 200ms ease",
              }}
            >
              <div
                style={{
                  fontSize: "13px",
                  fontWeight: 500,
                  color: "var(--ulpiano-green)",
                  marginBottom: "var(--space-2)",
                }}
              >
                MODEL 652
              </div>
              <div
                style={{
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "var(--ink)",
                }}
              >
                Assegurances de Vida
              </div>
            </Link>

            <Link
              href="/ca/models/model-653"
              style={{
                textDecoration: "none",
                padding: "var(--space-6)",
                background: "var(--white)",
                borderRadius: "8px",
                border: "1px solid var(--mist)",
                transition: "all 200ms ease",
              }}
            >
              <div
                style={{
                  fontSize: "13px",
                  fontWeight: 500,
                  color: "var(--ulpiano-green)",
                  marginBottom: "var(--space-2)",
                }}
              >
                MODEL 653
              </div>
              <div
                style={{
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "var(--ink)",
                }}
              >
                Consolidació de Domini
              </div>
            </Link>

            <Link
              href="/ca/models/model-660"
              style={{
                textDecoration: "none",
                padding: "var(--space-6)",
                background: "var(--white)",
                borderRadius: "8px",
                border: "1px solid var(--mist)",
                transition: "all 200ms ease",
              }}
            >
              <div
                style={{
                  fontSize: "13px",
                  fontWeight: 500,
                  color: "var(--ulpiano-green)",
                  marginBottom: "var(--space-2)",
                }}
              >
                MODEL 660
              </div>
              <div
                style={{
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "var(--ink)",
                }}
              >
                Inventari de Béns
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section
        style={{
          background: "var(--night)",
          padding: "var(--space-20) 0",
          color: "white",
        }}
      >
        <div className="container">
          <h2
            className="h2"
            style={{
              color: "white",
              marginBottom: "var(--space-6)",
              maxWidth: 500,
            }}
          >
            Donació o herència? La resposta està en els números.
          </h2>
          <p
            className="body-lg"
            style={{
              color: "rgba(255,255,255,0.85)",
              marginBottom: "var(--space-8)",
              maxWidth: 500,
            }}
          >
            Sol·licita una demo i comprova com Ulpiano calcula, compara i
            genera l'autoliquidació de donacions amb l'impacte fiscal complet.
          </p>
          <div
            style={{
              display: "flex",
              gap: "var(--space-4)",
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            <Link
              href="/ca/demo"
              className="btn-primary"
              style={{ textDecoration: "none" }}
            >
              Sol·licita una demo
            </Link>
            <Link
              href="/ca/solucions/fiscalitat-successoria"
              className="btn-ghost btn-ghost--dark"
              style={{ textDecoration: "none" }}
            >
              Veure motor fiscal complet →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
