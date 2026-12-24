import { ModelTerritory } from "@/features/fiscalidad/andalusia";
import { Metadata } from "next";
import Link from "next/link";
import { Modelo651InteractiveShells } from "./Modelo651Client";
import { ModelNav } from "@/components/modelos/ModelNav";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: "Modelo 651 en Cataluña: cómo declarar una donación",
  description:
    "Cómo presentar el modelo 651 en Cataluña: quién declara la donación, plazo general de un mes y documentación que solicita la Agencia Tributaria de Cataluña.",
  alternates: {
    canonical: "https://ulpiano.es/modelos/modelo-651",
    languages: {
      es: "https://ulpiano.es/modelos/modelo-651",
      ca: "https://ulpiano.es/ca/models/model-651",
      "x-default": "https://ulpiano.es/modelos/modelo-651",
    },
  },
  openGraph: {
    title: "Modelo 651 en Cataluña: cómo declarar una donación | Ulpiano",
    description:
      "Cómo presentar el modelo 651 en Cataluña: quién declara la donación, plazo general de un mes y documentación que solicita la Agencia Tributaria de Cataluña.",
    url: "https://ulpiano.es/modelos/modelo-651",
    images: [{ url: "https://ulpiano.es/opengraph-image", width: 1200, height: 630, alt: "Ulpiano" }],
  },

};

const summaryTable = [
  {
    field: "Denominación oficial",
    value: "Autoliquidación del ISD — Donaciones",
  },
  {
    field: "Base legal estatal",
    value: "Ley 29/1987 (LISD) + RD 1629/1991 (RISD)",
  },
  {
    field: "Base legal autonómica",
    value: "Decreto legislativo 1/2024, arts. 632-1 y ss. y 633-1 a 633-3",
  },
  {
    field: "Hecho imponible",
    value:
      "Adquisición de bienes y derechos por donación o cualquier negocio jurídico gratuito inter vivos",
  },
  { field: "Sujeto pasivo", value: "El donatario (quien recibe la donación)" },
  {
    field: "Plazo",
    value: "Un mes desde el acto o contrato de donación",
  },
  {
    field: "Administración competente",
    value:
      "Inmuebles en España: comunidad donde radican; demás bienes: residencia habitual del donatario, con reglas especiales para no residentes",
  },
  {
    field: "IRPF del donante",
    value: "Puede existir ganancia patrimonial sujeta a IRPF, salvo excepciones",
  },
];

const faqs = [
  {
    q: "¿Cuál es la diferencia entre el Modelo 651 y el Modelo 650?",
    a: "El Modelo 651 corresponde a donaciones en vida y el 650 a adquisiciones por causa de muerte. El coste depende del bien, el parentesco, las reducciones, el patrimonio previo y, en su caso, del IRPF del donante. En Cataluña no existe una reducción general por parentesco en donaciones; las herencias tienen reducciones y bonificaciones propias.",
  },
  {
    q: "¿Tiene la donación implicaciones en el IRPF del donante?",
    a: "Puede generar una ganancia patrimonial para el donante si el bien se ha revalorizado; no ocurre necesariamente en todas las donaciones. Existen supuestos de exención, como la transmisión de la vivienda habitual por mayores de 65 años si se cumplen los requisitos. Las pérdidas por transmisiones lucrativas inter vivos no se computan. En las transmisiones por fallecimiento no se genera ganancia ni pérdida para el causante (art. 33 LIRPF).",
  },
  {
    q: "¿Cuál es el plazo para presentar el Modelo 651?",
    a: "En Cataluña, el plazo general para presentar y pagar es de un mes de fecha a fecha desde la donación. Si no existe día equivalente en el mes de vencimiento, vence el último día de ese mes; si es inhábil, se traslada al siguiente hábil.",
  },
  {
    q: "¿Qué reducciones se aplican a las donaciones en Catalunya?",
    a: "El Decreto legislativo 1/2024 prevé reducciones condicionadas, entre ellas la primera vivienda habitual de descendientes (95%, con reducción máxima de 60.000 €, o 120.000 € si la discapacidad es de al menos el 65%), empresa familiar y determinadas aportaciones a patrimonios protegidos. No existe una reducción general de 60.000 € por parentesco ni una bonificación general del 60% en donaciones. La tarifa reducida de los grupos I y II es progresiva (5%, 7% y 9%), sujeta a formalización en escritura pública o resolución judicial y demás requisitos legales. Si inicialmente no se formaliza en escritura pública, debe elevarse a pública en un mes desde la entrega o celebración del negocio.",
  },
  {
    q: "¿Puede Ulpiano calcular y comparar donación vs herencia?",
    a: "Sí. Ulpiano genera el Modelo 651 automáticamente y además permite comparar escenarios: qué coste fiscal tendría transmitir un bien en vida (donación) frente a transmitirlo por herencia. El comparador incluye el impacto en IRPF del donante y la diferencia de reducciones y bonificaciones entre ambas vías.",
  },
];

export default function Modelo651Page() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", href: "/" },
          { name: "Modelos fiscales", href: "/modelos" },
          { name: "Modelo 651", href: "/modelos/modelo-651" },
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
                  href="/"
                  style={{
                    color: "rgba(255,255,255,0.5)",
                    textDecoration: "none",
                    transition: "color 200ms ease",
                  }}
                >
                  Inicio
                </Link>
              </li>
              <li style={{ color: "rgba(255,255,255,0.3)" }}>›</li>
              <li>
                <Link
                  href="/modelos"
                  style={{
                    color: "rgba(255,255,255,0.5)",
                    textDecoration: "none",
                    transition: "color 200ms ease",
                  }}
                >
                  Modelos
                </Link>
              </li>
              <li style={{ color: "rgba(255,255,255,0.3)" }}>›</li>
              <li style={{ color: "rgba(255,255,255,0.9)" }}>Modelo 651</li>
            </ol>
          </nav>

          <ModelNav active="651" />

          <div
            className="eyebrow"
            style={{
              color: "rgba(255,255,255,0.7)",
              marginBottom: "var(--space-4)",
              marginTop: "var(--space-6)",
            }}
          >
            MODELO FISCAL
          </div>

          <h1 className="h1" style={{ color: "white", marginBottom: "var(--space-6)" }}>
            Modelo 651 en Cataluña: autoliquidación de una donación
          </h1>

          <p className="body-lg" style={{ color: "rgba(255,255,255,0.9)", maxWidth: 720 }}>
            El Modelo 651 es el formulario de autoliquidación que el donatario
            debe presentar para liquidar el Impuesto sobre Sucesiones y
            Donaciones (ISD) en su modalidad de adquisiciones inter vivos
            gratuitas — donaciones.
          </p>
          <p style={{ marginTop: "var(--space-4)" }}>
            <a href="https://atc.gencat.cat/es/tributs/isd/donacions/declarar-donacio/" style={{ color: "var(--white)", textDecoration: "underline" }}>
              Trámite oficial y documentación del modelo 651 (ATC)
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
            Normativa aplicable en Cataluña: Decreto legislativo 1/2024,
            arts. 632-1 y ss. y 633-1 a 633-3
          </div>
        </div>
      </section>

      <ModelTerritory locale="es" />

      {/* ¿Qué es el Modelo 651? */}
      <section style={{ background: "var(--white)", padding: "var(--space-20) 0" }}>
        <div className="container">
          <div className="eyebrow" style={{ color: "var(--slate)" }}>
            DEFINICIÓN
          </div>
          <h2 className="h2" style={{ color: "var(--ink)", marginBottom: "var(--space-8)" }}>
            ¿Qué es el Modelo 651?
          </h2>

          <div style={{ maxWidth: 720, marginBottom: "var(--space-8)" }}>
            <p style={{ fontSize: "16px", color: "var(--slate)", lineHeight: 1.6 }}>
              El Modelo 651 es el documento de autoliquidación del Impuesto sobre
              Sucesiones y Donaciones (ISD) en su modalidad de transmisiones inter
              vivos gratuitas. Se utiliza cuando una persona realiza una donación
              —es decir, transmite bienes o derechos a título gratuito en vida—.
            </p>
            <p
              style={{
                fontSize: "16px",
                color: "var(--slate)",
                lineHeight: 1.6,
                marginTop: "var(--space-4)",
              }}
            >
              A diferencia de las sucesiones mortis causa (Modelo 650), donde los
              bienes se transmiten por fallecimiento del donante, en la donación
              ambas partes están vivas. En Catalunya, la regulación específica se
              encuentra en el Decreto legislativo 1/2024, que establece
              reducciones específicas, tarifas y coeficientes.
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

      {/* ¿Quién debe presentar? */}
      <section style={{ background: "var(--surface)", padding: "var(--space-20) 0" }}>
        <div className="container">
          <div className="eyebrow" style={{ color: "var(--slate)" }}>
            OBLIGADOS TRIBUTARIOS
          </div>
          <h2 className="h2" style={{ color: "var(--ink)", marginBottom: "var(--space-8)" }}>
            ¿Quién debe presentar el Modelo 651?
          </h2>

          <div style={{ maxWidth: 720, marginBottom: "var(--space-10)" }}>
            <p style={{ fontSize: "16px", color: "var(--slate)", lineHeight: 1.6 }}>
              El sujeto pasivo del Modelo 651 es el donatario, es decir, la
              persona que recibe la donación. Es el donatario quien debe
              presentar la autoliquidación ante la administración competente.
              Para residentes en España, las donaciones de inmuebles situados
              en España corresponden a la comunidad donde se ubican; para otros
              bienes, se atiende a la residencia habitual del donatario según
              el cómputo de los últimos cinco años. En supuestos internacionales
              debe comprobarse la competencia de la AEAT. Si corresponde a la
              ATC, el plazo general es de un mes de fecha a fecha.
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
                  IMPLICACIÓN EN EL IRPF DEL DONANTE
                </div>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--slate)",
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  Aunque el donatario liquida el ISD, el donante puede tener una
                  ganancia patrimonial en IRPF si el bien se ha revalorizado.
                  Hay excepciones, como la vivienda habitual de mayores de 65
                  años cuando se cumplen las condiciones legales. No se computan
                  las pérdidas derivadas de donaciones. En caso de fallecimiento
                  no se genera ganancia ni pérdida para el causante (art. 33 LIRPF).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Donación vs Herencia */}
      <section style={{ background: "var(--white)", padding: "var(--space-20) 0" }}>
        <div className="container">
          <div className="eyebrow" style={{ color: "var(--slate)" }}>
            COMPARATIVA
          </div>
          <h2 className="h2" style={{ color: "var(--ink)", marginBottom: "var(--space-10)" }}>
            ¿Donación o herencia? Diferencias fiscales clave
          </h2>

          <div style={{ overflowX: "auto" }}>
            <table className="mod-table">
              <thead>
                <tr>
                  <th>Criterio</th>
                  <th>Modelo 651 (Donación)</th>
                  <th>Modelo 650 (Herencia)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Plazo presentación</td>
                  <td>Un mes en Cataluña</td>
                  <td>6 meses</td>
                </tr>
                <tr>
                  <td>Beneficio fiscal por parentesco</td>
                  <td>Tarifa reducida 5%, 7% y 9% para grupos I-II si procede</td>
                  <td>99% de bonificación para cónyuge; otros según grupo y base</td>
                </tr>
                <tr>
                  <td>IRPF del transmitente</td>
                  <td>Posible ganancia; existen excepciones</td>
                  <td>No se genera ganancia ni pérdida (art. 33.3.b LIRPF)</td>
                </tr>
                <tr>
                  <td>Reducción general por parentesco (Grupo II)</td>
                  <td>No existe en donaciones</td>
                  <td>100.000 € cónyuge, pareja estable e hijos de 21 años o más; 50.000 € otros descendientes de 21 años o más; 30.000 € ascendientes</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: "var(--space-6)", color: "var(--slate)" }}>
            Consulta las fuentes oficiales de la ATC:{" "}
            <a href="https://atc.gencat.cat/es/tributs/isd/donacions/competencies/">administración competente</a>,{" "}
            <a href="https://atc.gencat.cat/es/tributs/isd/donacions/reduccions/">reducciones</a>{" "}y{" "}
            <a href="https://atc.gencat.cat/es/tributs/isd/donacions/tarifa-coeficients-multiplicadors/">tarifas y coeficientes</a>.
          </p>
        </div>
      </section>

      {/* Con Ulpiano */}
      <section style={{ background: "var(--surface)", padding: "var(--space-20) 0" }}>
        <div className="container">
          <div className="eyebrow" style={{ color: "var(--slate)" }}>
            CON ULPIANO
          </div>
          <h2
            className="h2"
            style={{
              color: "var(--ink)",
              marginBottom: "var(--space-8)",
              maxWidth: 500,
            }}
          >
            Donación vs herencia: la respuesta está en los números
          </h2>

          <div style={{ maxWidth: 720, marginBottom: "var(--space-10)" }}>
            <ul style={{ fontSize: "16px", color: "var(--slate)", lineHeight: 1.8 }}>
              <li>
                Cálculo automático de la cuota del ISD en Catalunya con
                reducciones, tarifas y coeficientes aplicables.
              </li>
              <li>
                Comparador de escenarios: qué coste fiscal tendría la donación
                frente a transmitir por herencia.
              </li>
              <li>
                Impacto completo en IRPF del donante, incluida la ganancia
                patrimonial.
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
              href="/demo"
              className="btn-primary"
              style={{ textDecoration: "none" }}
            >
              Solicita una demo
            </Link>
            <Link
              href="/soluciones/fiscalidad-sucesoria"
              className="btn-ghost btn-ghost--dark"
              style={{ textDecoration: "none" }}
            >
              Ver motor fiscal completo →
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <Modelo651InteractiveShells faqs={faqs} />

      {/* Modelos relacionados */}
      <section style={{ background: "var(--surface)", padding: "var(--space-20) 0" }}>
        <div className="container">
          <h2 className="h2" style={{ color: "var(--ink)", marginBottom: "var(--space-10)" }}>
            Modelos relacionados
          </h2>

          <div className="mod-related-grid">
            <Link
              href="/modelos/modelo-650"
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
                MODELO 650
              </div>
              <div
                style={{
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "var(--ink)",
                }}
              >
                Sucesiones mortis causa
              </div>
            </Link>

            <Link
              href="/modelos/modelo-652"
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
                MODELO 652
              </div>
              <div
                style={{
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "var(--ink)",
                }}
              >
                Seguros de Vida
              </div>
            </Link>

            <Link
              href="/modelos/modelo-653"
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
                MODELO 653
              </div>
              <div
                style={{
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "var(--ink)",
                }}
              >
                Consolidación de Dominio
              </div>
            </Link>

            <Link
              href="/modelos/modelo-660"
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
                MODELO 660
              </div>
              <div
                style={{
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "var(--ink)",
                }}
              >
                Inventario de Bienes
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
            ¿Donación o herencia? La respuesta está en los números.
          </h2>
          <p
            className="body-lg"
            style={{
              color: "rgba(255,255,255,0.85)",
              marginBottom: "var(--space-8)",
              maxWidth: 500,
            }}
          >
            Solicita una demo y comprueba cómo Ulpiano calcula, compara y
            genera la autoliquidación de donaciones con el impacto fiscal
            completo.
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
              href="/demo"
              className="btn-primary"
              style={{ textDecoration: "none" }}
            >
              Solicita una demo
            </Link>
            <Link
              href="/soluciones/fiscalidad-sucesoria"
              className="btn-ghost btn-ghost--dark"
              style={{ textDecoration: "none" }}
            >
              Ver motor fiscal completo →
            </Link>
          </div>
        </div>
      </section>

    </>
  );
}
