import IfemaLeadForm from "./components/IfemaLeadForm";
import { IFEMA_CONTENT } from "./content";

export default function IfemaLanding() {
  const content = IFEMA_CONTENT;

  return (
    <section
      className="relative flex-1 overflow-hidden bg-night px-5 pt-28 pb-12 sm:pt-32"
      style={{
        backgroundImage: `
          linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
        `,
        backgroundSize: "40px 40px",
        backgroundPosition: "center top",
      }}
    >
      <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_center,var(--ulpiano-green)_0%,transparent_55%)] opacity-20 blur-[90px] pointer-events-none" />

      <div className="relative z-10 mx-auto w-full max-w-[480px]">
        <div className="text-center">
          <span className="text-emerald-400/90 text-xs font-bold tracking-[0.2em] uppercase">
            {content.eyebrow}
          </span>
          <h1 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-balance text-white leading-tight">
            {content.title}
          </h1>
          <p className="mt-4 text-base text-white/65 leading-relaxed text-balance">{content.subtitle}</p>
        </div>

        <div className="relative mt-8 bg-white rounded-3xl p-6 sm:p-8 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.4)] overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[var(--ulpiano-green)] to-emerald-400" />
          <IfemaLeadForm />
        </div>
      </div>
    </section>
  );
}
