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
    title: "Recàlcul Automàtic per Normativa",
    subtitle: "Canvis a la llei autonòmica? Ulpiano recalcula tots els casos afectats.",
    features: [
      {
        title: "Actualització Normativa en Temps Real",
        desc: "Les bases de dades fiscals d'Ulpiano s'actualitzen amb cada canvi legislatiu autonòmic o estatal.",
      },
      {
        title: "Impacte Immediat Visible",
        desc: "Visualitza a l'instant com afecten les noves reduccions o bonificacions a la quota de cada hereu.",
      },
    ],
  },
  {
    icon: <BellRing size={28} strokeWidth={1.5} />,
    title: "Control de Terminis i Venciments",
    subtitle: "Consulta els venciments i rep avisos per preparar la presentació amb antelació.",
    features: [
      {
        title: "Alertes Proactives",
        desc: "Avisos automàtics als 90, 30 i 15 dies abans del venciment del termini de sis mesos.",
      },
      {
        title: "Gestió de Pròrrogues",
        desc: "Tramitació i seguiment integrat de les sol·licituds de pròrroga de l'Impost de Successions.",
      },
    ],
  },
  {
    icon: <FileSearch size={28} strokeWidth={1.5} />,
    title: "Traçabilitat Auditable",
    subtitle: "Consulta l’origen de les dades i la normativa aplicada al càlcul.",
    features: [
      {
        title: "Justificació Normativa",
        desc: "Cada càlcul generat inclou la cita exacta de l'article i llei aplicats per justificar la reducció.",
      },
      {
        title: "Memòria de Càlcul",
        desc: "Exportació d'un document detallat pas a pas amb l'origen de cada valor del Model 650.",
      },
    ],
  },
];

const claims = [
  "Càlculs fiscals adaptats a cada CCAA",
  "Generació de Model 650 i annexos",
  "Avisos automàtics de venciments",
  "Justificació legal de cada bonificació",
];

const steps = [
  {
    title: "Dades Centralitzades",
    desc: "Rep les dades de l'expedient des del despatx o notaria, ja estructurades a Ulpiano.",
  },
  {
    title: "Configuració Fiscal",
    desc: "Aplica les reduccions per parentiu, habitatge habitual o empresa familiar corresponents.",
  },
  {
    title: "Càlcul Intel·ligent",
    desc: "Revisa la base imposable, la base liquidable i la quota íntegra de cada hereu.",
  },
  {
    title: "Preparació del model 650",
    desc: "Prepara el model 650 per revisar-lo. La presentació es fa pel canal oficial que correspongui.",
  },
];


/* =============================================
   MAIN COMPONENT
   ============================================= */
export function AssessoriesClientCa() {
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
              Pensat per a Assessories
            </span>
            <div className="h-[1px] w-8 bg-emerald-500/50" />
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-bold text-white leading-[1.15] mb-8 reveal tracking-tight text-balance" style={{ animationDelay: '100ms' }}>
            L'ISD, <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-600">automatitzat</span>. El Model 650, <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-600">auditable</span>.
          </h1>
          
          <p className="text-lg md:text-xl leading-relaxed text-white/60 mb-12 reveal text-balance mx-auto max-w-[680px]" style={{ animationDelay: '200ms' }}>
            Recàlcul automàtic davant canvis normatius, control de terminis rigorós i traçabilitat absoluta per a inspeccions d'Hisenda.
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-4 reveal" style={{ animationDelay: '300ms' }}>
            <Link href="/ca/demo" className="btn-primary shadow-[0_0_20px_rgba(45,106,79,0.4)] hover:shadow-[0_0_30px_rgba(45,106,79,0.6)] px-8 py-3.5 text-base">
              Reserva la teva Demo
            </Link>
            <Link href="#propuesta" className="btn-ghost group text-white/80 hover:text-white px-6">
              Descobrir avantatges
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
              Per a la teva assessoria fiscal
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-ink leading-tight mb-4">
              Càlcul de l’impost sobre successions per a assessories
            </h2>
            <p className="text-[17px] text-slate-500">
              Reuneix les dades de l’expedient, revisa les reduccions aplicades i consulta el desglossament de cada liquidació.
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
              Flux de Treball
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-ink leading-tight">
              Com s'integra en el teu dia a dia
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
              Explora les nostres solucions
            </span>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                href: "/ca/solucions/processament-documental",
                label: "Processament amb IA",
                desc: "Extracció automàtica de dades registrals",
              },
              {
                href: "/ca/solucions/fiscalitat-successoria",
                label: "Fiscalitat Successòria",
                desc: "Càlcul precís de l'impost (ISD)",
              },
              {
                href: "/ca/pensat-per/despatxos",
                label: "Per a Despatxos",
                desc: "Plataforma integral per a advocats",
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
            Seguretat fiscal per a la teva assessoria
          </h2>
          <p className="text-lg text-white/60 mb-10">
            Minimitza riscos, evita càlculs manuals i ofereix als teus clients liquidacions impecables i recolzades per la llei.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/ca/demo" className="btn-primary px-8 py-3.5 shadow-[0_0_20px_rgba(45,106,79,0.4)]">
              Sol·licita la teva demo gratis
            </Link>
            <Link href="https://backoffice.ulpiano.es/register" className="btn-ghost text-white/80 hover:text-white px-6 border border-white/20">
              Crear compte ara <ArrowRight size={18} className="ml-2 inline" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
