import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: "Models 650, 651, 652, 653 i 660",
  description:
    "Guia dels models de l'ISD: 650, 651, 652, 653 i 660. Quan es presenten i quins documents prepara Ulpiano segons el territori.",
  alternates: {
    canonical: "https://ulpiano.es/ca/models",
    languages: {
      es: "https://ulpiano.es/modelos",
      ca: "https://ulpiano.es/ca/models",
      "x-default": "https://ulpiano.es/modelos",
    },
  },
  openGraph: {
    url: "https://ulpiano.es/ca/models",
    images: [{ url: "https://ulpiano.es/opengraph-image", width: 1200, height: 630, alt: "Ulpiano" }],
  },

};

export default function ModelsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Inici", href: "/ca" },
          { name: "Models fiscals", href: "/ca/models" },
        ]}
      />

      <article>
        {/* Hero Section */}
        <section
          style={{
            backgroundColor: "var(--night)",
            color: "var(--white)",
            paddingTop: "var(--space-xl)",
            paddingBottom: "var(--space-xl)",
          }}
        >
          <div className="container">
            <div style={{ maxWidth: "680px" }}>
              <h1 className="h1">
                Models de l'Impost sobre Successions i Donacions
              </h1>
              <p className="body-lg">
                Guia de cinc models (650, 651, 652, 653 i 660) per a
                presentar l'ISD: la numeració i l'ús varien segons l'administració; els models 652 i 653 d'aquesta guia són els de Catalunya. Consulta quins documents prepara Ulpiano segons el territori.
              </p>
            </div>
          </div>
        </section>

        {/* Models Grid Section */}
        <section
          style={{
            backgroundColor: "var(--white)",
            paddingTop: "var(--space-xl)",
            paddingBottom: "var(--space-xl)",
          }}
        >
          <div className="container">
            <h2 className="h2" style={{ marginBottom: "var(--space-lg)" }}>
              Els cinc models de l'ISD
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(300px, 1fr))",
                gap: "var(--space-lg)",
                marginBottom: "var(--space-xl)",
              }}
            >
              {/* Model 650 */}
              <div
                style={{
                  padding: "var(--space-lg)",
                  backgroundColor: "var(--surface)",
                  borderRadius: "8px",
                  borderTop: "4px solid var(--ulpiano-green)",
                }}
              >
                <h3 className="h3">Model 650</h3>
                <p style={{ color: "var(--slate)", marginBottom: "var(--space-md)" }}>
                  Autoliquidació de l'ISD en successions per mort de persona
                  física.
                </p>
                <Link
                  href="/ca/models/model-650"
                  style={{
                    color: "var(--ulpiano-green)",
                    textDecoration: "none",
                    fontWeight: "600",
                    fontSize: "14px",
                  }}
                >
                  Més informació →
                </Link>
              </div>

              {/* Model 651 */}
              <div
                style={{
                  padding: "var(--space-lg)",
                  backgroundColor: "var(--surface)",
                  borderRadius: "8px",
                  borderTop: "4px solid var(--ulpiano-green)",
                }}
              >
                <h3 className="h3">Model 651</h3>
                <p style={{ color: "var(--slate)", marginBottom: "var(--space-md)" }}>
                  Autoliquidació de l'ISD en donacions de béns i drets.
                </p>
                <Link
                  href="/ca/models/model-651"
                  style={{
                    color: "var(--ulpiano-green)",
                    textDecoration: "none",
                    fontWeight: "600",
                    fontSize: "14px",
                  }}
                >
                  Més informació →
                </Link>
              </div>

              {/* Model 652 */}
              <div
                style={{
                  padding: "var(--space-lg)",
                  backgroundColor: "var(--surface)",
                  borderRadius: "8px",
                  borderTop: "4px solid var(--ulpiano-green)",
                }}
              >
                <h3 className="h3">Model 652 (Catalunya)</h3>
                <p style={{ color: "var(--slate)", marginBottom: "var(--space-md)" }}>
                  Autoliquidació parcial d'assegurances subjectes a successions quan escaigui.
                </p>
                <Link
                  href="/ca/models/model-652"
                  style={{
                    color: "var(--ulpiano-green)",
                    textDecoration: "none",
                    fontWeight: "600",
                    fontSize: "14px",
                  }}
                >
                  Més informació →
                </Link>
              </div>

              {/* Model 653 */}
              <div
                style={{
                  padding: "var(--space-lg)",
                  backgroundColor: "var(--surface)",
                  borderRadius: "8px",
                  borderTop: "4px solid var(--ulpiano-green)",
                }}
              >
                <h3 className="h3">Model 653 (Catalunya)</h3>
                <p style={{ color: "var(--slate)", marginBottom: "var(--space-md)" }}>
                  Autoliquidació per consolidació del domini quan s'extingeix l'usdefruit en els supòsits subjectes a l'ISD.
                </p>
                <Link
                  href="/ca/models/model-653"
                  style={{
                    color: "var(--ulpiano-green)",
                    textDecoration: "none",
                    fontWeight: "600",
                    fontSize: "14px",
                  }}
                >
                  Més informació →
                </Link>
              </div>

              {/* Model 660 */}
              <div
                style={{
                  padding: "var(--space-lg)",
                  backgroundColor: "var(--surface)",
                  borderRadius: "8px",
                  borderTop: "4px solid var(--ulpiano-green)",
                }}
              >
                <h3 className="h3">Model 660</h3>
                <p style={{ color: "var(--slate)", marginBottom: "var(--space-md)" }}>
                  Declaració de la successió amb l'inventari de béns, drets i deutes que acompanya el model 650.
                </p>
                <Link
                  href="/ca/models/model-660"
                  style={{
                    color: "var(--ulpiano-green)",
                    textDecoration: "none",
                    fontWeight: "600",
                    fontSize: "14px",
                  }}
                >
                  Més informació →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Usage Guide Section */}
        <section
          style={{
            backgroundColor: "var(--surface)",
            paddingTop: "var(--space-xl)",
            paddingBottom: "var(--space-xl)",
          }}
        >
          <div className="container" style={{ maxWidth: "680px" }}>
            <h2 className="h2" style={{ marginBottom: "var(--space-lg)" }}>
              Quan es presenta cada model
            </h2>
            <div
              style={{
                padding: "var(--space-lg)",
                backgroundColor: "var(--white)",
                borderRadius: "8px",
              }}
            >
              <p style={{ marginBottom: "var(--space-md)" }}>
                <strong>Model 650:</strong> Autoliquidació individual de l’herència. A
                Catalunya, el termini general és de sis mesos des de la defunció.
              </p>
              <p style={{ marginBottom: "var(--space-md)" }}>
                <strong>Model 651:</strong> Autoliquidació de la donació. A Catalunya,
                el termini general és d’un mes des de l’acte o contracte de donació.
              </p>
              <p style={{ marginBottom: "var(--space-md)" }}>
                <strong>Model 652 (Catalunya):</strong> Autoliquidació parcial d’una assegurança de vida subjecta a successions quan es vol avançar el cobrament. El termini general és de sis mesos.
              </p>
              <p style={{ marginBottom: "var(--space-md)" }}>
                <strong>Model 653 (Catalunya):</strong> Autoliquidació per consolidació del domini
                quan s’extingeix l’usdefruit en els supòsits subjectes a l’ISD.
              </p>
              <p>
                <strong>Model 660:</strong> Declaració de la successió amb l’inventari
                de béns, drets i deutes; acompanya les autoliquidacions del model 650.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section
          style={{
            backgroundColor: "var(--white)",
            paddingTop: "var(--space-xl)",
            paddingBottom: "var(--space-xl)",
          }}
        >
          <div className="container" style={{ maxWidth: "680px" }}>
            <div
              style={{
                padding: "var(--space-lg)",
                backgroundColor: "var(--night)",
                color: "var(--white)",
                borderRadius: "8px",
                textAlign: "center",
              }}
            >
              <h3 className="h3" style={{ color: "var(--white)", marginBottom: "var(--space-md)" }}>
                Prepara la documentació fiscal amb Ulpiano
              </h3>
              <p style={{ marginBottom: "var(--space-md)" }}>
                Ulpiano prepara els models disponibles segons la normativa aplicable a partir de les dades de l'expedient. Els models catalans 652 i 653 no estan disponibles per a la generació oficial a Ulpiano.
              </p>
              <Link
                href="/ca/solucions/fiscalitat-successoria"
                style={{
                  display: "inline-block",
                  backgroundColor: "var(--ulpiano-green)",
                  color: "var(--night)",
                  padding: "var(--space-sm) var(--space-md)",
                  borderRadius: "4px",
                  textDecoration: "none",
                  fontWeight: "600",
                  fontSize: "14px",
                }}
              >
                Explora la solució de fiscalitat
              </Link>
            </div>
          </div>
        </section>

        {/* Footer CTA */}
        <section
          style={{
            backgroundColor: "var(--surface)",
            paddingTop: "var(--space-lg)",
            paddingBottom: "var(--space-lg)",
          }}
        >
          <div className="container" style={{ maxWidth: "680px", textAlign: "center" }}>
            <Link
              href="/ca"
              style={{
                color: "var(--ulpiano-green)",
                textDecoration: "none",
                fontWeight: "600",
                fontSize: "14px",
              }}
            >
              ← Torna a l'inici
            </Link>
          </div>
        </section>
      </article>
    </>
  );
}
