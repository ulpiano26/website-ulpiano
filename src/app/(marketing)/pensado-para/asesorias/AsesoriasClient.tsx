"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  Calculator,
  BellRing,
  FileSearch,
  ShieldCheck,
  RefreshCw,
  Landmark,
  Scale
} from "lucide-react";

/* =============================================
   SCROLL REVEAL HOOK
   ============================================= */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up");
            entry.target.classList.remove("opacity-0");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    const children = node.querySelectorAll(".reveal");
    children.forEach((child) => {
      child.classList.add("opacity-0");
      observer.observe(child);
    });

    return () => observer.disconnect();
  }, []);

  return ref;
}

/* =============================================
   DATA
   ============================================= */
const featureBlocks = [
  {
    icon: <RefreshCw size={28} strokeWidth={1.5} />,
    title: "Recálculo Automático por Normativa",
    subtitle: "¿Cambios en la ley autonómica? Ulpiano recalcula todos los casos afectados.",
    features: [
      {
        title: "Actualización Normativa en Tiempo Real",
        desc: "Las bases de datos fiscales de Ulpiano se actualizan con cada cambio legislativo autonómico o estatal.",
      },
      {
        title: "Impacto Inmediato Visible",
        desc: "Visualiza al instante cómo afectan las nuevas reducciones o bonificaciones a la cuota de cada heredero.",
      },
    ],
  },
  {
    icon: <BellRing size={28} strokeWidth={1.5} />,
    title: "Control de Plazos y Vencimientos",
    subtitle: "Consulta los vencimientos y recibe avisos para preparar la presentación con antelación.",
    features: [
      {
        title: "Alertas Proactivas",
        desc: "Avisos automáticos a los 90, 30 y 15 días antes del vencimiento del plazo de seis meses.",
      },
      {
        title: "Gestión de Prórrogas",
        desc: "Tramitación y seguimiento integrado de las solicitudes de prórroga del Impuesto de Sucesiones.",
      },
    ],
  },
  {
    icon: <FileSearch size={28} strokeWidth={1.5} />,
    title: "Trazabilidad Auditable",
    subtitle: "Consulta el origen de los datos y la normativa aplicada al cálculo.",
    features: [
      {
        title: "Justificación Normativa",
        desc: "Cada cálculo generado incluye la cita exacta del artículo y ley aplicados para justificar la reducción.",
      },
      {
        title: "Memoria de Cálculo",
        desc: "Exportación de un documento detallado paso a paso con el origen de cada valor del Modelo 650.",
      },
    ],
  },
];

const claims = [
  "Cálculos fiscales adaptados a cada CCAA",
  "Generación de Modelo 650 y anexos",
  "Avisos automáticos de vencimientos",
  "Justificación legal de cada bonificación",
];

const steps = [
  {
    title: "Datos Centralizados",
    desc: "Recibe los datos del expediente desde el despacho o notaría, ya estructurados en Ulpiano.",
  },
  {
    title: "Configuración Fiscal",
    desc: "Aplica las reducciones por parentesco, vivienda habitual o empresa familiar correspondientes.",
  },
  {
    title: "Cálculo Inteligente",
    desc: "Revisa la base imponible, la base liquidable y la cuota íntegra de cada heredero.",
  },
  {
    title: "Preparación del Modelo 650",
    desc: "Prepara el Modelo 650 para su revisión. La presentación se realiza por el canal oficial que corresponda.",
  },
];


/* =============================================
   MAIN COMPONENT
   ============================================= */
export function AsesoriasClient() {
  const revealRef = useReveal();

  return (
    <div ref={revealRef}>
      {/* ═══ HERO ═══ */}
      <section className="bg-night pt-[calc(64px+4rem)] pb-24 relative overflow-hidden">
        {/* Decorative Grid & Glow */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        <div className="absolute left-1/2 top-0 -z-10 -translate-x-1/2 h-[400px] w-[600px] rounded-full bg-emerald-500 opacity-[0.12] blur-[120px]" />
        
        <div className="container relative z-10 text-center max-w-[850px]">
          <div className="flex items-center justify-center gap-3 mb-8 reveal">
            <div className="h-[1px] w-8 bg-emerald-500/50" />
            <span className="text-emerald-400/90 text-xs font-bold tracking-[0.2em] uppercase">
              Pensado para Asesorías
            </span>
            <div className="h-[1px] w-8 bg-emerald-500/50" />
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-bold text-white leading-[1.15] mb-8 reveal tracking-tight text-balance" style={{ animationDelay: '100ms' }}>
            El ISD, <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-600">automatizado</span>. El Modelo 650, <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-600">auditable</span>.
          </h1>
          
          <p className="text-lg md:text-xl leading-relaxed text-white/60 mb-12 reveal text-balance mx-auto max-w-[680px]" style={{ animationDelay: '200ms' }}>
            Recálculo automático ante cambios normativos, control de plazos riguroso y trazabilidad absoluta para inspecciones de Hacienda.
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-4 reveal" style={{ animationDelay: '300ms' }}>
            <Link href="/demo" className="btn-primary shadow-[0_0_20px_rgba(45,106,79,0.4)] hover:shadow-[0_0_30px_rgba(45,106,79,0.6)] px-8 py-3.5 text-base">
              Reserva tu Demo
            </Link>
            <Link href="#propuesta" className="btn-ghost group text-white/80 hover:text-white px-6">
              Descubrir ventajas
              <ArrowRight size={18} className="transition-transform group-hover:translate-y-1 ml-2 rotate-90 group-hover:rotate-90" />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ PROPUESTA DE VALOR ═══ */}
      <section id="propuesta" className="py-24 bg-white border-b border-slate-200">
        <div className="container">
          <div className="reveal text-center max-w-[700px] mx-auto mb-20">
            <span className="text-emerald-600 font-bold tracking-wider text-xs uppercase mb-3 block">
              Para tu asesoría fiscal
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-ink leading-tight mb-4">
              Cálculo del impuesto de sucesiones para asesorías
            </h2>
            <p className="text-[17px] text-slate-500">
              Reúne los datos del expediente, revisa las reducciones aplicadas y consulta el desglose de cada liquidación.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featureBlocks.map((block, i) => (
              <div key={block.title} className="reveal bg-slate-50 rounded-3xl p-8 border border-slate-200 transition-all hover:shadow-md hover:bg-white" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6 border border-emerald-100/50">
                  {block.icon}
                </div>
                <h3 className="text-xl font-bold text-ink mb-2">
                  {block.title}
                </h3>
                <p className="text-[15px] font-medium text-emerald-600 mb-6">
                  {block.subtitle}
                </p>
                <div className="space-y-5">
                  {block.features.map((feat, j) => (
                    <div key={j} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="text-emerald-500 mt-0.5 shrink-0" />
                      <div>
                        <div className="font-semibold text-[15px] text-ink mb-1">{feat.title}</div>
                        <p className="text-sm text-slate-600 leading-relaxed m-0">{feat.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CLAIMS RÁPIDOS ═══ */}
      <section className="py-12 bg-slate-900 border-b border-slate-800">
        <div className="container">
          <div className="flex flex-wrap justify-center gap-4 lg:gap-8">
            {claims.map((claim, i) => (
              <div key={i} className="reveal flex items-center gap-3 bg-slate-800/50 border border-slate-700 px-5 py-3 rounded-xl" style={{ animationDelay: `${i * 100}ms` }}>
                <CheckCircle2 size={18} className="text-emerald-400" />
                <span className="text-sm font-medium text-white/90">{claim}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CÓMO FUNCIONA ═══ */}
      <section className="py-24 bg-white overflow-hidden relative">
        <div className="container relative z-10">
          <div className="reveal text-center max-w-[700px] mx-auto mb-16">
            <span className="text-emerald-600 font-bold tracking-wider text-xs uppercase mb-3 block">
              Flujo de Trabajo
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-ink leading-tight">
              Cómo se integra en tu día a día
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div key={i} className="reveal relative group" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 h-full transition-all duration-300 group-hover:bg-white group-hover:shadow-lg group-hover:-translate-y-1 group-hover:border-emerald-500/30">
                  <div className="text-[64px] font-black text-slate-100 leading-none mb-4 tracking-tighter group-hover:text-emerald-50 transition-colors">
                    {i + 1}
                  </div>
                  <h3 className="text-lg font-bold text-ink mb-3">{step.title}</h3>
                  <p className="text-[14px] text-slate-600 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ═══ CROSS-LINKS ═══ */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="container">
          <div className="text-center mb-10">
            <span className="text-slate-400 font-bold tracking-widest text-xs uppercase block">
              Explora nuestras soluciones
            </span>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                href: "/soluciones/procesamiento-documental",
                label: "Procesamiento con IA",
                desc: "Extracción automática de datos registrales",
              },
              {
                href: "/soluciones/fiscalidad-sucesoria",
                label: "Fiscalidad Sucesoria",
                desc: "Cálculo preciso del impuesto (ISD)",
              },
              {
                href: "/pensado-para/despachos",
                label: "Para Despachos",
                desc: "Plataforma integral para abogados",
              },
            ].map((link, i) => (
              <Link key={i} href={link.href} className="reveal group block p-6 rounded-2xl border border-slate-200 hover:border-emerald-500/30 hover:bg-emerald-50/30 transition-all text-center" style={{ animationDelay: `${i * 100}ms` }}>
                <h3 className="text-lg font-bold text-ink mb-1 group-hover:text-emerald-700 transition-colors">{link.label}</h3>
                <p className="text-sm text-slate-500 m-0">{link.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA FINAL ═══ */}
      <section className="bg-night py-24 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(45,106,79,0.15)_0%,transparent_70%)] pointer-events-none" />
        <div className="container relative z-10 text-center max-w-[700px]">
          <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight mb-6">
            Seguridad fiscal para tu asesoría
          </h2>
          <p className="text-lg text-white/60 mb-10">
            Minimiza riesgos, evita cálculos manuales y ofrece a tus clientes liquidaciones impecables y respaldadas por la ley.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/demo" className="btn-primary px-8 py-3.5 shadow-[0_0_20px_rgba(45,106,79,0.4)]">
              Solicita tu demo gratis
            </Link>
            <Link href="https://backoffice.ulpiano.es/register" className="btn-ghost text-white/80 hover:text-white px-6 border border-white/20">
              Crear cuenta ahora <ArrowRight size={18} className="ml-2 inline" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
