import { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { ModelNav } from "@/components/modelos/ModelNav";
import { Modelo653InteractiveShells } from "./Modelo653Client";

export const metadata: Metadata = {
  title: "Modelo 653: consolidación de dominio",
  description:
    "Modelo 653: extinción de usufructo y cuota complementaria (art. 26.c LISD). Simula la consolidación antes de constituir el usufructo.",
  alternates: {
    canonical: "https://ulpiano.es/modelos/modelo-653",
    languages: {
      es: "https://ulpiano.es/modelos/modelo-653",
      ca: "https://ulpiano.es/ca/models/model-653",
      "x-default": "https://ulpiano.es/modelos/modelo-653",
    },
  },
  openGraph: {
    url: "https://ulpiano.es/modelos/modelo-653",
    images: [{ url: "https://ulpiano.es/opengraph-image", width: 1200, height: 630, alt: "Ulpiano" }],
  },

};

const summaryTable = [
  { field: "Denominación oficial", value: "Autoliquidación del ISD — Consolidación de dominio" },
  { field: "Base legal estatal", value: "Art. 26.c) Ley 29/1987 (LISD) + Art. 51.2 RD 1629/1991 (RISD)" },
  { field: "Hecho imponible", value: "Extinción del usufructo y consolidación del pleno dominio en el nudo propietario" },
  { field: "Sujeto pasivo", value: "Nudo propietario que consolida el pleno dominio" },
  { field: "Plazo", value: "En Cataluña: 6 meses por fallecimiento del usufructuario vitalicio; 1 mes por vencimiento del temporal o extinción por otra causa" },
  { field: "Administración competente", value: "Administración competente en el desmembramiento original" },
  { field: "Modelo previo", value: "Modelo 650 (herencia) o 651 (donación), según el origen" },
];

const faqs = [
  {
    q: "¿Cuándo nace la obligación de presentar el Modelo 653?",
    a: "En Cataluña, el impuesto se devenga al extinguirse el usufructo. El plazo es de seis meses si fallece el titular del usufructo vitalicio y de un mes si vence un usufructo temporal o se extingue por una causa distinta de la prevista. El cómputo es de fecha a fecha, con ajuste al siguiente día hábil si corresponde. En otras comunidades, consulta la Administración competente.",
  },
  {
    q: "¿Cómo se calcula la cuota del Modelo 653?",
    a: "Para el primer nudo propietario que consolida por la causa prevista, se parte del valor fiscal original del usufructo según su participación, se descuentan las reducciones pendientes aplicables y se aplica el tipo medio efectivo de la liquidación original de la nuda propiedad. Después se aplican los beneficios fiscales que correspondan.",
  },
  {
    q: "¿Se aplican las normas del momento de la consolidación o del momento del fallecimiento original?",
    a: "Para el primer nudo propietario que consolida por la causa prevista, no se recalcula el usufructo usando la edad al extinguirse. Se utiliza el valor fiscal y el tipo medio originales. La transmisión posterior de la nuda propiedad y la extinción anticipada tienen reglas específicas.",
  },
  {
    q: "¿Qué ocurre si no se presentó correctamente el Modelo 650 en su momento?",
    a: "Conviene revisar la autoliquidación original y las correcciones notificadas por la Administración, pues pueden afectar a la liquidación de la consolidación. Una posible regularización está sujeta a las reglas y plazos aplicables.",
  },
  {
    q: "¿Puede Ulpiano simular la consolidación antes de que se extinga el usufructo?",
    a: "Sí. Ulpiano permite ejecutar una simulación prospectiva: calcula la cuota complementaria que deberá pagar el nudo propietario cuando se produzca la consolidación, antes de que ocurra. Esto permite al profesional planificar la carga fiscal total de la operación sucesoria desde el inicio.",
  },
];

export default function Modelo653Page() {
  return (
    <main>
      
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", href: "/" },
          { name: "Modelos fiscales", href: "/modelos" },
          { name: "Modelo 653", href: "/modelos/modelo-653" },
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
          <ModelNav active="653" />
          <div style={{ marginTop: "var(--space-8)" }}>
            <div className="eyebrow" style={{ color: "var(--mist)", marginBottom: "var(--space-4)" }}>
              MODELO FISCAL
            </div>
            <h1 className="h1" style={{ color: "var(--white)", marginBottom: "var(--space-6)" }}>
              Modelo 653: Consolidación de Dominio
            </h1>
            <p className="body-lg" style={{ maxWidth: 640, color: "var(--mist)", marginBottom: "var(--space-6)" }}>
              El Modelo 653 permite liquidar el ISD cuando se consolida el dominio tras extinguirse un usufructo constituido por herencia o donación. La causa de extinción, el título original y quién consolida determinan el tratamiento fiscal.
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
            DEFINICIÓN
          </div>
          <h2 className="h2" style={{ color: "var(--ink)", marginBottom: "var(--space-8)" }}>
            ¿Qué es el Modelo 653?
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
            SUPUESTOS
          </div>
          <h2 className="h2" style={{ color: "var(--ink)", marginBottom: "var(--space-8)" }}>
            ¿Cuándo se extingue el usufructo?
          </h2>
          <div className="mod-obligados-grid">
            <div>
              <h3>Fallecimiento del usufructuario</h3>
              <p>La causa más habitual. El usufructo del cónyuge viudo se extingue con su fallecimiento y los hijos nudos propietarios consolidan el pleno dominio.</p>
            </div>
            <div>
              <h3>Renuncia del usufructuario</h3>
              <p>En Cataluña, la renuncia se trata fiscalmente como donación: se compara la cuota del 651 con la del 653 y se presenta la mayor. Si el nudo propietario compra el usufructo, se compara con el modelo 600.</p>
            </div>
            <div>
              <h3>Vencimiento del plazo o cumplimiento de condición</h3>
              <p>Si vence un usufructo temporal, en Cataluña el plazo del 653 es un mes desde la extinción. Comprueba el título constitutivo y la causa concreta.</p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--white)", padding: "var(--space-20) 0" }}>
        <div className="container">
          <div className="eyebrow" style={{ color: "var(--slate)", marginBottom: "var(--space-4)" }}>
            CÁLCULO
          </div>
          <h2 className="h2" style={{ color: "var(--ink)", marginBottom: "var(--space-8)" }}>
            La cuota complementaria del Modelo 653
          </h2>
          <p style={{ color: "var(--slate)", fontSize: "16px", lineHeight: 1.7, marginBottom: "var(--space-8)", maxWidth: 720 }}>
            Para el primer nudo propietario que consolida por la causa prevista en el título, la liquidación parte del valor fiscal del usufructo al constituirse, según la parte que consolida. No basta con restar dos cuotas.
          </p>
          <div className="mod-calc-steps">
            <div className="mod-calc-step">
              <div className="mod-calc-step-num">Paso 1</div>
              <div className="mod-calc-step-text">
                Identificar el valor original del usufructo correspondiente a la participación del nudo propietario y minorarlo en las reducciones pendientes aplicables.
              </div>
            </div>
            <div className="mod-calc-step">
              <div className="mod-calc-step-num">Paso 2</div>
              <div className="mod-calc-step-text">
                Aplicar el tipo medio efectivo de la liquidación original de la nuda propiedad y los beneficios que correspondan. Los casos de transmisión posterior o extinción por otra causa requieren una liquidación específica.
              </div>
            </div>
          </div>
          <p style={{ marginTop: "var(--space-6)", color: "var(--slate)", lineHeight: 1.7 }}>
            Consulta las reglas de la <a href="https://atc.gencat.cat/es/tributs/isd/consolidacio-domini/termini/">ATC sobre plazos</a>, <a href="https://atc.gencat.cat/es/tributs/isd/consolidacio-domini/tributacio/">tributación y modelos aplicables</a> y el <a href="https://www.boe.es/buscar/act.php?id=BOE-A-1991-27678#a51">artículo 51 del RISD</a>. Cuando el desmembramiento fue oneroso o el nudo propietario recupera por la causa prevista un usufructo que había transmitido, pueden corresponder otros modelos o supuestos de no sujeción.
          </p>
        </div>
      </section>

      <section style={{ background: "var(--surface)", padding: "var(--space-20) 0" }}>
        <div className="container">
          <h2 className="h2" style={{ color: "var(--ink)", marginBottom: "var(--space-8)" }}>
            Con Ulpiano
          </h2>
          <p style={{ color: "var(--slate)", fontSize: "16px", lineHeight: 1.7, marginBottom: "var(--space-6)", maxWidth: 640 }}>
            Ulpiano permite simular la consolidación del dominio antes de que se produzca la extinción del usufructo. Calcula la cuota complementaria
            prospectivamente, permitiendo al profesional planificar la carga fiscal total desde la constitución del usufructo y comparar escenarios
            sucesorios.
          </p>
          <ul style={{ marginBottom: "var(--space-8)", paddingLeft: "var(--space-6)" }}>
            <li style={{ color: "var(--slate)", fontSize: "15px", lineHeight: 1.7, marginBottom: "var(--space-3)" }}>
              Simulación prospectiva: calcula el Modelo 653 antes de que se extinga el usufructo.
            </li>
            <li style={{ color: "var(--slate)", fontSize: "15px", lineHeight: 1.7, marginBottom: "var(--space-3)" }}>
              Comparación de escenarios sucesorios para valorar la carga fiscal; las extinciones anticipadas requieren comprobar su tratamiento específico.
            </li>
            <li style={{ color: "var(--slate)", fontSize: "15px", lineHeight: 1.7, marginBottom: "var(--space-3)" }}>
              Integración con el Modelo 650: conecta la nuda propiedad original con la consolidación posterior.
            </li>
          </ul>
          <div style={{ display: "flex", gap: "var(--space-4)", flexWrap: "wrap" }}>
            <a href="/demo" className="btn-primary" style={{ padding: "var(--space-3) var(--space-6)", textDecoration: "none", borderRadius: "6px", background: "var(--ulpiano-green)", color: "var(--white)" }}>
              Ver demo
            </a>
            <a href="/soluciones/planificacion-sucesoria" className="btn-ghost" style={{ padding: "var(--space-3) var(--space-6)", textDecoration: "none", borderRadius: "6px", border: "1px solid var(--mist)", color: "var(--ink)" }}>
              Ver planificación
            </a>
          </div>
        </div>
      </section>

      <Modelo653InteractiveShells faqs={faqs} />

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
            <a href="/modelos/modelo-652" style={{ display: "block" }}>
              <h4>Modelo 652</h4>
              <p>Autoliquidación de seguros de vida en sucesiones.</p>
            </a>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--night)", color: "var(--white)", padding: "var(--space-20) 0" }}>
        <div className="container">
          <h2 className="h2" style={{ color: "var(--white)", marginBottom: "var(--space-6)", maxWidth: 640 }}>
            El coste fiscal del usufructo, calculado antes de constituirlo.
          </h2>
          <p className="body-lg" style={{ color: "var(--mist)", marginBottom: "var(--space-8)", maxWidth: 640 }}>
            Solicita una demo y comprueba cómo Ulpiano simula la consolidación de dominio y compara escenarios sucesorios antes de tomar decisiones.
          </p>
          <div style={{ display: "flex", gap: "var(--space-4)", flexWrap: "wrap" }}>
            <a href="/demo" className="btn-primary" style={{ padding: "var(--space-3) var(--space-6)", textDecoration: "none", borderRadius: "6px", background: "var(--ulpiano-green)", color: "var(--white)" }}>
              Solicita demo
            </a>
            <a href="/soluciones/planificacion-sucesoria" className="btn-ghost" style={{ padding: "var(--space-3) var(--space-6)", textDecoration: "none", borderRadius: "6px", border: "1px solid var(--mist)", color: "var(--white)" }}>
              Ver planificación
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
