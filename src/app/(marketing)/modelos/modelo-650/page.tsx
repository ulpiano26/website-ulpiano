import { ModelTerritory } from "@/features/fiscalidad/andalusia";
import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { ModelNav } from "@/components/modelos/ModelNav";
import { Modelo650InteractiveShells } from "./Modelo650Client";

export const metadata: Metadata = {
  title: "Modelo 650 en Cataluña: cómo presentar una herencia",
  description:
    "Quién presenta el modelo 650 en Cataluña, qué documentación requiere la ATC y cómo tramitar la autoliquidación. Consulta el plazo y la diferencia con el 660.",
  alternates: {
    canonical: "https://ulpiano.es/modelos/modelo-650",
    languages: {
      es: "https://ulpiano.es/modelos/modelo-650",
      ca: "https://ulpiano.es/ca/models/model-650",
      "x-default": "https://ulpiano.es/modelos/modelo-650",
    },
  },
  openGraph: {
    title: "Modelo 650 en Cataluña: cómo presentar una herencia | Ulpiano",
    description:
      "Quién presenta el modelo 650 en Cataluña, qué documentación requiere la ATC y cómo tramitar la autoliquidación. Consulta el plazo y la diferencia con el 660.",
    url: "https://ulpiano.es/modelos/modelo-650",
    images: [{ url: "https://ulpiano.es/opengraph-image", width: 1200, height: 630, alt: "Ulpiano" }],
  },

};

/* ─── Static data ─── */

const summaryTable = [
  { field: "Denominación oficial",    value: "Autoliquidación del ISD — Sucesiones" },
  { field: "Base legal estatal",      value: "Ley 29/1987 (LISD) + RD 1629/1991 (RISD)" },
  { field: "Base legal autonómica",   value: "Decreto Legislativo 1/2024" },
  { field: "Hecho imponible",         value: "Adquisición de bienes y derechos por herencia, legado o cualquier título sucesorio" },
  { field: "Sujeto pasivo",           value: "Cada heredero, legatario o beneficiario individualmente" },
  { field: "Plazo",                   value: "6 meses desde el fallecimiento (prorrogable 6 meses más)" },
  { field: "Administración competente", value: "CA de residencia habitual del causante (ATC en Catalunya)" },
  { field: "Acompaña a",              value: "Modelo 660 (Inventario de bienes)" },
];

const reductions = [
  { concept: "Grupo I (desc. < 21 años)",              law: "Art. 631-2", amount: "100.000€ + 12.000€/año < 21, máx. 196.000€" },
  { concept: "Grupo II (cónyuge, descendientes ≥ 21, ascendientes)",  law: "Art. 631-2", amount: "Cónyuge/pareja estable e hijos: 100.000€; otros descendientes: 50.000€; ascendientes: 30.000€" },
  { concept: "Grupo III (col. 2.º y 3.er grado)",      law: "Art. 631-2", amount: "8.000€" },
  { concept: "Grupo IV (col. 4.º y extraños)",         law: "Art. 631-2", amount: "Sin reducción" },
  { concept: "Vivienda habitual",                       law: "Art. 631-17",   amount: "95%; límite conjunto 500.000€, prorrateado con mínimo individual 180.000€" },
  { concept: "Empresa familiar",                        law: "Arts. 631-6 y 631-10",   amount: "95% del valor que cumple los requisitos" },
  { concept: "Patrimonio cultural",                     law: "Art. 631-25",   amount: "95% del valor" },
  { concept: "Discapacidad ≥33% y <65%",                      law: "Art. 631-3",   amount: "275.000€" },
  { concept: "Discapacidad ≥ 65%",                      law: "Art. 631-3",   amount: "650.000€" },
  { concept: "Persona de 75 años o más (Grupo II)",                law: "Art. 631-4",   amount: "275.000€" },
];

const funnelRows = [
  { label: "Base imponible",          value: "€ 385.000,00",  note: "Base del ejemplo",                        indent: false },
  { label: "Reducción parentesco",    value: "−€ 100.000,00", note: "Art. 631-2 (cónyuge)",                indent: true  },
  { label: "Reducción vivienda",      value: "−€ 95.000,00",  note: "Art. 631-17 (95% de 100.000€)",                   indent: true  },
  { label: "Base liquidable",         value: "€ 190.000,00",  note: "",                                              indent: false },
  { label: "Tarifa progresiva",       value: "€ 21.300,00",   note: "Art. 633-1",                             indent: false },
  { label: "Coeficiente multiplicador", value: "× 1,0000",    note: "Grupo II, patrimonio previo ≤ 500.000€",               indent: false },
  { label: "Cuota tributaria",           value: "€ 21.300,00",   note: "",                                              indent: false },
  { label: "Bonificación cónyuge",   value: "−€ 21.087,00",  note: "Art. 633-4 (99%)",                  indent: true  },
];

const faqs = [
  {
    q: "¿Cuál es la diferencia entre el Modelo 650 y el Modelo 660?",
    a: "El Modelo 650 es la autoliquidación individual — contiene el cálculo de la cuota tributaria de cada heredero. El Modelo 660 es la declaración del inventario de bienes, derechos y deudas del causante. Ambos se presentan conjuntamente: el 660 como soporte documental y el 650 como liquidación por beneficiario.",
  },
  {
    q: "¿Se presenta un Modelo 650 por cada heredero?",
    a: "Sí. Cada heredero, legatario o beneficiario de seguro de vida presenta su propio Modelo 650 con su liquidación individual. Si hay 3 herederos, se presentan 3 Modelos 650 (y un único Modelo 660).",
  },
  {
    q: "¿Qué plazo hay para presentar el Modelo 650?",
    a: "6 meses desde la fecha de fallecimiento del causante. Existe la posibilidad de solicitar una prórroga de 6 meses adicionales dentro de los primeros 5 meses (Art. 68 RISD). La prórroga conlleva intereses de demora.",
  },
  {
    q: "¿Qué ocurre si presento el Modelo 650 fuera de plazo?",
    a: "Si presentas el modelo fuera de plazo sin requerimiento previo, el recargo es del 1 % más un punto porcentual por cada mes completo de retraso. Una vez transcurridos 12 meses, el recargo es del 15 % y se añaden intereses de demora solo desde el día siguiente a esos 12 meses hasta la presentación.",
  },
  {
    q: "¿Qué reducciones se aplican en Catalunya?",
    a: "El Código tributario de Cataluña (Decreto Legislativo 1/2024) prevé reducciones según parentesco: 100.000€ para cónyuge, pareja estable e hijos adultos, 50.000€ para otros descendientes adultos, 30.000€ para ascendientes y 8.000€ para el Grupo III. También hay reducciones por vivienda habitual, empresa familiar, discapacidad y edad, sujetas a requisitos. La reducción por edad (Grupo II, desde los 75 años) es incompatible con la de discapacidad. La bonificación general es del 99% para cónyuges y parejas estables; para los demás grupos I y II se aplican tablas ponderadas y excepciones legales.",
  },
  {
    q: "¿Puede Ulpiano generar el Modelo 650 automáticamente?",
    a: "Sí. Ulpiano toma los datos del expediente sucesorio — inventario patrimonial, escenario hereditario y configuración fiscal — y genera el Modelo 650 de cada heredero con la cuota calculada, las reducciones aplicadas y la normativa citada. El profesional revisa y valida antes de presentar.",
  },
];

export default function Modelo650Page() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio",          href: "/" },
          { name: "Modelos fiscales", href: "/modelos" },
          { name: "Modelo 650",      href: "/modelos/modelo-650" },
        ]}
      />

      {/* FAQPage schema — SSR, visible a Google */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />

      {/* ── HERO (SSR) ── */}
      <section
        style={{
          background: "var(--night)",
          paddingTop: "calc(64px + var(--space-12))",
          paddingBottom: "var(--space-16)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div aria-hidden="true" className="mono" style={{ position:"absolute", top:40, right:40, fontSize:160, fontWeight:700, color:"rgba(255,255,255,0.04)", lineHeight:1, userSelect:"none", pointerEvents:"none" }}>
          650
        </div>
        <div className="container">
          <nav aria-label="Breadcrumb" style={{ marginBottom:"var(--space-3)" }}>
            <ol style={{ listStyle:"none", display:"flex", gap:8, padding:0, margin:0, fontSize:13, color:"rgba(255,255,255,0.5)" }}>
              <li><Link href="/" style={{ color:"inherit", textDecoration:"none" }}>Inicio</Link></li>
              <li aria-hidden="true">›</li>
              <li><Link href="/modelos" style={{ color:"inherit", textDecoration:"none" }}>Modelos</Link></li>
              <li aria-hidden="true">›</li>
              <li style={{ color:"rgba(255,255,255,0.8)" }}>Modelo 650</li>
            </ol>
          </nav>

          <ModelNav active="650" />

          <div className="eyebrow" style={{ color:"rgba(255,255,255,0.5)", marginTop:"var(--space-8)" }}>MODELO FISCAL</div>
          <h1 className="h1" style={{ color:"var(--white)", maxWidth:720, marginTop:"var(--space-4)" }}>
            Modelo 650 en Cataluña: autoliquidación de una herencia
          </h1>
          <p className="body-lg" style={{ color:"rgba(255,255,255,0.75)", maxWidth:620, marginTop:"var(--space-6)" }}>
            El Modelo 650 es el formulario de autoliquidación que cada heredero
            o legatario debe presentar ante la administración tributaria
            autonómica para liquidar el Impuesto sobre Sucesiones y Donaciones
            (ISD) en su modalidad de sucesiones mortis causa.
          </p>
          <p style={{ marginTop: "var(--space-4)" }}>
            <a href="https://atc.gencat.cat/es/tributs/isd/herencies/declarar-herencia/" style={{ color: "var(--white)", textDecoration: "underline" }}>
              Trámite oficial y documentación del modelo 650 (ATC)
            </a>
          </p>
          <div style={{ marginTop:"var(--space-4)" }}>
            <span style={{ display:"inline-block", background:"rgba(45,106,79,0.15)", color:"var(--green-light)", fontSize:13, fontWeight:500, padding:"6px 14px", borderRadius:6 }}>
              Normativa aplicable en Catalunya: Decreto Legislativo 1/2024
            </span>
          </div>
        </div>
      </section>

      <ModelTerritory locale="es" />

      {/* ── QUÉ ES (SSR) ── */}
      <section style={{ background:"var(--white)", padding:"var(--space-20) 0" }}>
        <div className="container">
          <div className="eyebrow" style={{ color:"var(--slate)", marginBottom:"var(--space-4)" }}>DEFINICIÓN</div>
          <h2 className="h2" style={{ color:"var(--ink)", maxWidth:560 }}>¿Qué es el Modelo 650?</h2>
          <div style={{ maxWidth:720, marginTop:"var(--space-8)", fontSize:16, color:"var(--slate)", lineHeight:1.7 }}>
            <p style={{ marginBottom:"var(--space-4)" }}>
              El Modelo 650 es el documento de autoliquidación del Impuesto sobre Sucesiones
              y Donaciones (ISD) en su modalidad de adquisiciones mortis causa. Cada heredero,
              legatario o beneficiario de un seguro de vida vinculado a una sucesión debe
              presentar su propio Modelo 650 ante la administración tributaria de la comunidad
              autónoma donde el causante tenía su residencia habitual.
            </p>
            <p style={{ marginBottom:"var(--space-4)" }}>
              En Catalunya, la gestión del impuesto corresponde a la Agència Tributària de
              Catalunya (ATC) y se rige por el Decreto Legislativo 1/2024, que establece
              reducciones y bonificaciones propias diferenciadas de la normativa estatal.
            </p>
            <p>
              El Modelo 650 recoge el cálculo completo de la cuota tributaria: desde la base
              imponible hasta la cuota a ingresar, pasando por reducciones, tarifa progresiva,
              coeficiente multiplicador y bonificaciones autonómicas.
            </p>
          </div>

          {/* Summary table — SSR */}
          <div style={{ marginTop:"var(--space-10)" }}>
            <div style={{ background:"var(--surface)", borderRadius:12, overflow:"hidden", border:"1px solid var(--mist)" }}>
              {summaryTable.map((row, i) => (
                <div key={row.field} className="mod-summary-row" style={{ borderTop: i > 0 ? "1px solid var(--mist)" : "none" }}>
                  <div className="mod-summary-field">{row.field}</div>
                  <div className="mod-summary-value">{row.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── OBLIGADOS (SSR) ── */}
      <section style={{ background:"var(--surface)", padding:"var(--space-20) 0" }}>
        <div className="container">
          <div className="eyebrow" style={{ color:"var(--slate)", marginBottom:"var(--space-4)" }}>OBLIGADOS TRIBUTARIOS</div>
          <h2 className="h2" style={{ color:"var(--ink)", maxWidth:520 }}>¿Quién debe presentar el Modelo 650?</h2>
          <p className="body-lg" style={{ color:"var(--slate)", maxWidth:720, marginTop:"var(--space-6)" }}>
            Está obligado a presentar el Modelo 650 toda persona física que adquiera bienes
            o derechos por causa de muerte. La obligación es individual: cada heredero o
            legatario presenta su propio modelo con su propia liquidación.
          </p>
          <div className="mod-obligados-grid" style={{ marginTop:"var(--space-10)" }}>
            {[
              { title:"Herederos universales o en cuota",      desc:"Quienes suceden al causante en la totalidad o una parte alícuota de sus bienes y derechos. Incluye herederos testamentarios e intestados." },
              { title:"Legatarios",                             desc:"Quienes reciben bienes concretos por disposición testamentaria del causante: un inmueble específico, una cantidad de dinero, una joya." },
              { title:"Beneficiarios de seguros de vida",       desc:"Quienes perciben el capital de un seguro de vida por fallecimiento del asegurado, cuando el beneficiario no es el tomador. Puede requerirse también el Modelo 652." },
            ].map((item) => (
              <div key={item.title} className="card">
                <h3 style={{ marginBottom:"var(--space-3)" }}>{item.title}</h3>
                <p style={{ fontSize:15, color:"var(--slate)", lineHeight:1.7 }}>{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Alerta extemporaneidad — SSR */}
          <div style={{ marginTop:"var(--space-10)", background:"var(--warning-bg)", border:"1px solid rgba(180,83,9,0.2)", borderRadius:12, padding:"var(--space-6)" }}>
            <div style={{ display:"flex", gap:"var(--space-3)", alignItems:"flex-start" }}>
              <span style={{ flexShrink:0, marginTop:2, color:"var(--warning)", fontWeight:700, fontSize:18 }}>⚠</span>
              <div>
                <div style={{ fontWeight:600, fontSize:15, color:"var(--warning)", marginBottom:"var(--space-2)" }}>PLAZO Y EXTEMPORANEIDAD</div>
                <p style={{ fontSize:14, color:"var(--ink)", lineHeight:1.7, marginBottom:"var(--space-3)" }}>
                  El plazo de presentación es de 6 meses desde la fecha de fallecimiento.
                  Si el Modelo 650 se presenta fuera de plazo sin requerimiento previo, se aplican los recargos del{" "}
                  <Link href="https://www.boe.es/buscar/act.php?id=BOE-A-2003-23186#a27">artículo 27 de la Ley General Tributaria</Link>:
                </p>
                <ul style={{ fontSize:14, color:"var(--ink)", lineHeight:1.8, paddingLeft:20 }}>
                  <li>Antes de que transcurran 12 meses: 1 % más un punto porcentual por cada mes completo de retraso, sin intereses de demora.</li>
                  <li>Una vez transcurridos 12 meses: 15 % más intereses de demora, calculados desde el día siguiente a esos 12 meses hasta la presentación.</li>
                </ul>
                <p style={{ fontSize:14, color:"var(--slate)", lineHeight:1.6, marginTop:"var(--space-3)" }}>
                  Ulpiano calcula automáticamente el recargo por extemporaneidad y alerta antes de que el plazo venza.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CÁLCULO (SSR) ── */}
      <section style={{ background:"var(--white)", padding:"var(--space-20) 0" }}>
        <div className="container">
          <div className="eyebrow" style={{ color:"var(--slate)", marginBottom:"var(--space-4)" }}>CÁLCULO</div>
          <h2 className="h2" style={{ color:"var(--ink)", maxWidth:560 }}>Cómo se calcula la cuota del Modelo 650</h2>
          <p className="body-lg" style={{ color:"var(--slate)", maxWidth:640, marginTop:"var(--space-6)" }}>
            Ejemplo ilustrativo de una herencia devengada en 2026 para un cónyuge de 60 años, patrimonio previo inferior a 500.000€, base imponible ya determinada de 385.000€ (incluye la adquisición íntegra de la vivienda habitual de 100.000€), sin otras reducciones ni ajustes. Se presupone el cumplimiento de los requisitos de la reducción por vivienda. Consulta las tablas de la <Link href="https://atc.gencat.cat/es/tributs/isd/herencies/tarifa-coeficients-multiplicadors/">ATC</Link>.
          </p>

          <div style={{ marginTop:"var(--space-10)", background:"var(--surface)", borderRadius:12, border:"1px solid var(--mist)", padding:"var(--space-6)", maxWidth:720, overflowX:"auto" }}>
            {funnelRows.map((row, i) => (
              <div key={row.label} style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", padding:"10px 0", borderTop: i > 0 ? "1px dashed var(--mist)" : "none", paddingLeft: row.indent ? "var(--space-4)" : 0 }}>
                <span style={{ fontSize:14, color: row.indent ? "var(--slate)" : "var(--ink)", fontWeight: row.indent ? 400 : 500 }}>
                  {row.indent ? "−" : ""} {row.label}
                </span>
                <div style={{ display:"flex", alignItems:"baseline", gap:"var(--space-4)", flexShrink:0 }}>
                  <span className="mono" style={{ fontSize:15, color:"var(--ink)", fontWeight:500 }}>{row.value}</span>
                  {row.note && <span style={{ fontSize:12, color:"var(--fog)", whiteSpace:"nowrap" }}>{row.note}</span>}
                </div>
              </div>
            ))}
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", padding:"14px 0 4px", borderTop:"2px solid var(--mist)", marginTop:4 }}>
              <span style={{ fontSize:15, fontWeight:600, color:"var(--ink)" }}>CUOTA A INGRESAR</span>
              <span className="mono" style={{ fontSize:20, fontWeight:700, color:"var(--ulpiano-green)" }}>€ 213,00</span>
            </div>
          </div>

          {/* Tabla reducciones — SSR */}
          <div style={{ marginTop:"var(--space-12)" }}>
            <h3 style={{ marginBottom:"var(--space-6)" }}>Reducciones en Catalunya (Código tributario de Cataluña)</h3>
            <div style={{ overflowX:"auto" }}>
              <table className="mod-table">
                <thead>
                  <tr><th>Concepto</th><th>Base legal</th><th>Importe / Porcentaje</th></tr>
                </thead>
                <tbody>
                  {reductions.map((r) => (
                    <tr key={r.concept}>
                      <td>{r.concept}</td>
                      <td className="mono" style={{ fontSize:13 }}>{r.law}</td>
                      <td>{r.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ── ULPIANO (SSR) ── */}
      <section style={{ background:"var(--surface)", padding:"var(--space-20) 0" }}>
        <div className="container">
          <div className="eyebrow" style={{ color:"var(--slate)", marginBottom:"var(--space-4)" }}>CON ULPIANO</div>
          <h2 className="h2" style={{ color:"var(--ink)", maxWidth:600 }}>El Modelo 650, generado desde el expediente</h2>
          <p className="body-lg" style={{ color:"var(--slate)", maxWidth:640, marginTop:"var(--space-6)" }}>
            Introduces los datos del expediente una vez. Ulpiano calcula la cuota
            de cada heredero y genera el Modelo 650 con todos los campos completados.
          </p>
          <div style={{ marginTop:"var(--space-10)" }}>
            {[
              { title:"Un 650 por heredero, coherente con el inventario", desc:"El motor fiscal toma los datos del inventario patrimonial (Modelo 660) y calcula la cuota individual de cada heredero aplicando la normativa catalana vigente." },
              { title:"Reducciones y bonificaciones según los datos del expediente", desc:"Parentesco, vivienda habitual, empresa familiar, discapacidad — el motor calcula las reducciones según la normativa aplicable; el profesional revisa sus requisitos." },
              { title:"Alerta de extemporaneidad antes del vencimiento", desc:"Ulpiano monitoriza la fecha de fallecimiento y calcula el recargo por extemporaneidad del Art. 27 LGT si el expediente se acerca al vencimiento del período voluntario." },
            ].map((item) => (
              <div key={item.title} style={{ marginBottom:"var(--space-8)" }}>
                <div style={{ display:"flex", gap:"var(--space-3)", alignItems:"flex-start" }}>
                  <span style={{ flexShrink:0, marginTop:2, color:"var(--ulpiano-green)", fontSize:18 }}>✓</span>
                  <div>
                    <div style={{ fontWeight:600, fontSize:16, color:"var(--ink)", marginBottom:"var(--space-2)" }}>{item.title}</div>
                    <p style={{ fontSize:15, color:"var(--slate)", lineHeight:1.7 }}>{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
            <div style={{ display:"flex", gap:"var(--space-4)", flexWrap:"wrap", marginTop:"var(--space-6)" }}>
              <Link href="/demo" className="btn-primary">Solicita tu demo</Link>
              <Link href="/soluciones/fiscalidad-sucesoria" className="btn-ghost btn-ghost--dark">Ver motor fiscal completo →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ (interactive islands via Client Component) ── */}
      <Modelo650InteractiveShells faqs={faqs} />

      {/* ── MODELOS RELACIONADOS (SSR) ── */}
      <section style={{ background:"var(--surface)", padding:"var(--space-20) 0" }}>
        <div className="container">
          <div className="eyebrow" style={{ color:"var(--slate)", marginBottom:"var(--space-4)" }}>MODELOS RELACIONADOS</div>
          <h2 className="h2" style={{ color:"var(--ink)", maxWidth:560 }}>Otros modelos del Impuesto sobre Sucesiones y Donaciones</h2>
          <div className="mod-related-grid" style={{ marginTop:"var(--space-10)" }}>
            {[
              { number:"660", name:"Declaración / Inventario", relation:"Acompaña siempre al Modelo 650",                         href:"/modelos/modelo-660" },
              { number:"651", name:"Donaciones",               relation:"Si la transmisión es inter vivos, no mortis causa",       href:"/modelos/modelo-651" },
              { number:"652", name:"Seguros de Vida",          relation:"Si el beneficiario del seguro tributa aparte",            href:"/modelos/modelo-652" },
              { number:"653", name:"Consolidación de Dominio", relation:"Cuando se extingue el usufructo constituido",             href:"/modelos/modelo-653" },
            ].map((m) => (
              <Link key={m.number} href={m.href} className="card" style={{ textDecoration:"none", display:"block" }}>
                <span className="mono" style={{ fontSize:36, fontWeight:700, color:"var(--ulpiano-green)", lineHeight:1 }}>{m.number}</span>
                <h3 style={{ marginTop:"var(--space-3)", marginBottom:"var(--space-2)" }}>{m.name}</h3>
                <p style={{ fontSize:14, color:"var(--slate)", lineHeight:1.6 }}>{m.relation}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL (SSR) ── */}
      <section style={{ background:"linear-gradient(180deg, #0F1F3D 0%, #142647 100%)", padding:"var(--space-20) 0" }}>
        <div className="container" style={{ textAlign:"center" }}>
          <h2 className="h2" style={{ color:"var(--white)", maxWidth:640, margin:"0 auto" }}>
            El Modelo 650 de cada heredero. Calculado, generado y listo para presentar.
          </h2>
          <p className="body-lg" style={{ color:"rgba(255,255,255,0.75)", maxWidth:560, margin:"var(--space-6) auto 0" }}>
            Solicita una demo y comprueba cómo Ulpiano genera la autoliquidación
            de cada beneficiario desde los datos del expediente sucesorio.
          </p>
          <div style={{ display:"flex", gap:"var(--space-4)", justifyContent:"center", marginTop:"var(--space-10)", flexWrap:"wrap" }}>
            <Link href="/demo" className="btn-primary">Solicita tu demo</Link>
            <Link href="/soluciones/fiscalidad-sucesoria" className="btn-ghost">Ver motor fiscal →</Link>
          </div>
        </div>
      </section>

      {/* ── Shared scoped styles ── */}
    </>
  );
}
