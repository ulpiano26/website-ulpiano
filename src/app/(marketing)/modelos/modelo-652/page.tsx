import { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { ModelNav } from "@/components/modelos/ModelNav";
import { Modelo652InteractiveShells } from "./Modelo652Client";

export const metadata: Metadata = {
  title: "Modelo 652 en Cataluña: seguros de vida",
  description:
    "Modelo 652 de Cataluña: seguros de vida sujetos a sucesiones, cuándo procede el pago a cuenta, diferencias con el 651 y reducciones aplicables.",
  alternates: {
    canonical: "https://ulpiano.es/modelos/modelo-652",
    languages: {
      es: "https://ulpiano.es/modelos/modelo-652",
      ca: "https://ulpiano.es/ca/models/model-652",
      "x-default": "https://ulpiano.es/modelos/modelo-652",
    },
  },
  openGraph: {
    url: "https://ulpiano.es/modelos/modelo-652",
    images: [{ url: "https://ulpiano.es/opengraph-image", width: 1200, height: 630, alt: "Ulpiano" }],
  },

};

const summaryTable = [
  { field: "Denominación oficial", value: "Autoliquidación del ISD — Seguros de Vida" },
  { field: "Base legal estatal", value: "Art. 9.c) Ley 29/1987 (LISD) + Art. 39 RD 1629/1991 (RISD)" },
  { field: "Base legal autonómica", value: "Código tributario de Cataluña (art. 631-5 para la reducción por seguros de vida)" },
  { field: "Hecho imponible", value: "Percepción de seguros de vida por fallecimiento en los supuestos sujetos a sucesiones" },
  { field: "Sujeto pasivo", value: "El beneficiario del seguro de vida" },
  { field: "Plazo", value: "6 meses desde la fecha de fallecimiento del asegurado" },
  { field: "Administración competente", value: "Agencia Tributaria de Cataluña (ATC), cuando sea la administración competente" },
  { field: "Relación con otros modelos", value: "Si se heredan otros bienes, el 652 es un pago a cuenta cuando se usa para adelantar el cobro" },
];

const faqs = [
  {
    q: "¿Cuándo se presenta el Modelo 652 si también se heredan otros bienes?",
    a: "En Cataluña, si también heredas otros bienes, puedes declarar el seguro de vida sujeto a sucesiones directamente con los modelos 660 y 650. Si quieres adelantar el cobro y aún no has presentado la declaración de la herencia, puedes presentar el 652 como autoliquidación parcial a cuenta. Después debes incluir el seguro y el resto de bienes en la declaración global y descontar la cuota pagada con el 652.",
  },
  {
    q: "¿Cuándo corresponde el Modelo 651 en lugar del 652?",
    a: "Si el seguro individual tiene un tomador distinto de la persona asegurada y de quien cobra, se declara en la modalidad de donaciones en el modelo 651, no en el 652. Los seguros colectivos por fallecimiento se rigen por la modalidad de sucesiones. Consulta la guía de la ATC según tu caso.",
  },
  {
    q: "¿Qué reducción específica existe para seguros de vida en Catalunya?",
    a: "En Cataluña, en el régimen general, la reducción por seguros de vida es del 100 % del importe percibido, hasta 25.000 € en total por contribuyente que cumpla los requisitos de parentesco o asimilación, no por póliza. En seguros colectivos o contratados por la empresa se tiene en cuenta la relación entre la persona asegurada y la beneficiaria. Para pólizas antiguas o sujetas a distintos regímenes, consulta las reglas específicas de la ATC.",
  },
  {
    q: "¿Qué plazo hay para presentar el Modelo 652?",
    a: "El plazo es de 6 meses desde la fecha de fallecimiento del asegurado, el mismo que rige para el Modelo 650. Se puede solicitar una prórroga de 6 meses adicionales dentro de los primeros 5 meses (Art. 68 RISD), que conlleva intereses de demora.",
  },
  {
    q: "¿Cómo se declara el seguro en el 660 y el 650 si ya se presentó el 652?",
    a: "Si presentas el 652 para adelantar el cobro, es una autoliquidación parcial. Al presentar después los modelos 660 y 650, hay que incluir también el seguro e indicar la cuota ya ingresada para descontarla de la liquidación global.",
  },
  {
    q: "¿Puede Ulpiano generar el Modelo 652 automáticamente?",
    a: "No. En los escenarios compatibles, el motor fiscal tiene en cuenta seguros de vida sujetos a sucesiones y sus reducciones. El 652 oficial se tramita por separado en la ATC cuando corresponde.",
  },
];

export default function Modelo652Page() {
  return (
    <main>
      
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", href: "/" },
          { name: "Modelos fiscales", href: "/modelos" },
          { name: "Modelo 652", href: "/modelos/modelo-652" },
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
            <a href="/modelos" style={{ fontSize: "14px", color: "var(--mist)", textDecoration: "none" }}>
              Modelos fiscales
            </a>
          </div>
          <ModelNav active="652" />
          <div style={{ marginTop: "var(--space-8)" }}>
            <div className="eyebrow" style={{ color: "var(--mist)", marginBottom: "var(--space-4)" }}>
              MODELO FISCAL
            </div>
            <h1 className="h1" style={{ color: "var(--white)", marginBottom: "var(--space-6)" }}>
              Modelo 652 en Cataluña: seguros de vida
            </h1>
            <p className="body-lg" style={{ maxWidth: 640, color: "var(--mist)", marginBottom: "var(--space-6)" }}>
              El modelo 652 de la ATC permite declarar determinados seguros de vida por fallecimiento sujetos a sucesiones. No todos los seguros tributan con este modelo: hay que distinguir el tomador, la persona asegurada y el beneficiario.
            </p>
            <div style={{ display: "inline-block", padding: "var(--space-3) var(--space-4)", background: "var(--warning-bg)", borderRadius: "6px", fontSize: "13px", color: "var(--warning)" }}>
              Normativa: Ley 29/1987 (ISD) y Decreto Legislativo 1/2024 (art. 631-5, reducción)
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--white)", padding: "var(--space-20) 0" }}>
        <div className="container">
          <div className="eyebrow" style={{ color: "var(--slate)", marginBottom: "var(--space-4)" }}>
            DEFINICIÓN
          </div>
          <h2 className="h2" style={{ color: "var(--ink)", marginBottom: "var(--space-6)" }}>
            ¿Qué es el Modelo 652?
          </h2>
          <p style={{ color: "var(--slate)", fontSize: "16px", lineHeight: 1.7, marginBottom: "var(--space-6)", maxWidth: 720 }}>
            En Cataluña, si también se heredan bienes y todavía no se ha presentado la declaración de la herencia, el modelo 652 permite adelantar el cobro de un seguro de vida que tribute por sucesiones.
          </p>
          <p style={{ color: "var(--slate)", fontSize: "16px", lineHeight: 1.7, marginBottom: "var(--space-8)", maxWidth: 720 }}>
            Si también se heredan otros bienes, el seguro se puede incluir directamente en los modelos 660 y 650. Si ya se presentó la herencia, corresponde una complementaria de esos modelos; si solo se recibe el seguro, comprueba la administración competente. Si se presenta antes el 652 para adelantar el cobro, es una autoliquidación parcial: en la declaración global se vuelve a incluir el seguro y se descuenta la cuota ya ingresada. Consulta la{" "}
            <a href="https://atc.gencat.cat/es/tributs/isd/assegurances-vida/declarar-asseguranca-vida/">guía de la ATC sobre seguros de vida</a>.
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
            SUPUESTOS
          </div>
          <h2 className="h2" style={{ color: "var(--ink)", marginBottom: "var(--space-8)" }}>
            ¿Cuándo se tributa por el Modelo 652?
          </h2>
          <div className="mod-obligados-grid">
            <div>
              <h3>Tomador, asegurado y beneficiario</h3>
              <p>En un seguro individual, si tomador y asegurado coinciden y cobra otra persona, se aplica la modalidad de sucesiones. También los seguros colectivos por fallecimiento tienen este tratamiento.</p>
            </div>
            <div>
              <h3>Cuándo corresponde el 651</h3>
              <p>Cuando en una póliza individual por fallecimiento el tomador no es el asegurado y tampoco quien cobra, corresponde la modalidad de donaciones (modelo 651).</p>
            </div>
            <div>
              <h3>Persona física beneficiaria</h3>
              <p>El sujeto pasivo es siempre una persona física. Si el beneficiario es una persona jurídica, el tratamiento fiscal es diferente.</p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--white)", padding: "var(--space-20) 0" }}>
        <div className="container">
          <h2 className="h2" style={{ color: "var(--ink)", marginBottom: "var(--space-8)" }}>
            Con Ulpiano
          </h2>
          <p style={{ color: "var(--slate)", fontSize: "16px", lineHeight: 1.7, marginBottom: "var(--space-6)", maxWidth: 640 }}>
            En los escenarios compatibles, Ulpiano permite tener en cuenta los importes de seguros de vida en el cálculo de sucesiones por beneficiario y revisar las reducciones aplicables. No genera ni presenta el Modelo 652 oficial.
          </p>
          <ul style={{ marginBottom: "var(--space-8)", paddingLeft: "var(--space-6)" }}>
            <li style={{ color: "var(--slate)", fontSize: "15px", lineHeight: 1.7, marginBottom: "var(--space-3)" }}>
              Registro de importes de seguros sujetos a sucesiones en las atribuciones compatibles.
            </li>
            <li style={{ color: "var(--slate)", fontSize: "15px", lineHeight: 1.7, marginBottom: "var(--space-3)" }}>
              Cálculo de reducciones catalanas de seguros de vida cuando se cumplen sus requisitos (art. 631-5).
            </li>
            <li style={{ color: "var(--slate)", fontSize: "15px", lineHeight: 1.7, marginBottom: "var(--space-3)" }}>
              Consulta en la ATC el trámite oficial del 652, cuando proceda.
            </li>
          </ul>
          <div style={{ display: "flex", gap: "var(--space-4)", flexWrap: "wrap" }}>
            <a href="/demo" className="btn-primary" style={{ padding: "var(--space-3) var(--space-6)", textDecoration: "none", borderRadius: "6px", background: "var(--ulpiano-green)", color: "var(--white)" }}>
              Ver demo
            </a>
            <a href="/soluciones/fiscalidad-sucesoria" className="btn-ghost" style={{ padding: "var(--space-3) var(--space-6)", textDecoration: "none", borderRadius: "6px", border: "1px solid var(--mist)", color: "var(--ink)" }}>
              Ver motor fiscal completo
            </a>
          </div>
        </div>
      </section>

      <Modelo652InteractiveShells faqs={faqs} />

      <section style={{ background: "var(--surface)", padding: "var(--space-20) 0" }}>
        <div className="container">
          <h2 className="h2" style={{ color: "var(--ink)", marginBottom: "var(--space-8)" }}>
            Otros modelos relacionados
          </h2>
          <div className="mod-related-grid">
            <a href="/modelos/modelo-650" style={{ display: "block" }}>
              <h4>Modelo 650</h4>
              <p>Autoliquidación por herencia de bienes y derechos del caudal relicto.</p>
            </a>
            <a href="/modelos/modelo-660" style={{ display: "block" }}>
              <h4>Modelo 660</h4>
              <p>Inventario de bienes y derechos que integran el caudal hereditario.</p>
            </a>
            <a href="/modelos/modelo-651" style={{ display: "block" }}>
              <h4>Modelo 651</h4>
              <p>Autoliquidación por donación de bienes y derechos entre vivos.</p>
            </a>
            <a href="/modelos/modelo-653" style={{ display: "block" }}>
              <h4>Modelo 653</h4>
              <p>Modelo catalán de consolidación de dominio por extinción del usufructo.</p>
            </a>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--night)", color: "var(--white)", padding: "var(--space-20) 0" }}>
        <div className="container">
          <h2 className="h2" style={{ color: "var(--white)", marginBottom: "var(--space-6)", maxWidth: 640 }}>
            Revisa la fiscalidad de la herencia desde el expediente.
          </h2>
          <p className="body-lg" style={{ color: "var(--mist)", marginBottom: "var(--space-8)", maxWidth: 640 }}>
            Solicita una demo para conocer los cálculos y modelos fiscales disponibles según la normativa aplicable.
          </p>
          <div style={{ display: "flex", gap: "var(--space-4)", flexWrap: "wrap" }}>
            <a href="/demo" className="btn-primary" style={{ padding: "var(--space-3) var(--space-6)", textDecoration: "none", borderRadius: "6px", background: "var(--ulpiano-green)", color: "var(--white)" }}>
              Solicita demo
            </a>
            <a href="/soluciones/fiscalidad-sucesoria" className="btn-ghost" style={{ padding: "var(--space-3) var(--space-6)", textDecoration: "none", borderRadius: "6px", border: "1px solid var(--mist)", color: "var(--white)" }}>
              Ver solución
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
