import Link from "next/link";
import { Check } from "lucide-react";
import type { HomeContent } from "../content";

/**
 * Hero de la home. Componente de servidor: el H1 y el texto se pintan sin esperar a
 * ninguna animación (LCP). El panel solo anima pequeños detalles con CSS y se desplaza
 * con un parallax suave ligado al scroll (CSS scroll-driven, sin JavaScript).
 */
export default function HeroSection({ content }: { content: HomeContent }) {
  const { hero, links } = content;
  const { panel } = hero;

  return (
    <section className="hm-hero" id="hero" aria-labelledby="hero-title">
      <div className="hero__orb" aria-hidden="true" />
      <div className="container relative z-10">
        <div className="hm-hero__grid">
          <div>
            <h1 id="hero-title" className="hm-hero__title">
              {hero.title}
            </h1>
            <p className="hm-hero__lead">{hero.lead}</p>

            <div className="hm-hero__ctas">
              <Link
                href={links.demo}
                className="btn-primary shadow-[0_0_20px_rgba(45,106,79,0.4)] hover:shadow-[0_0_30px_rgba(45,106,79,0.6)]"
                data-faro="cta_demo"
                data-faro-ubicacion="hero"
              >
                {hero.ctaPrimary}
              </Link>
              <Link
                href="#como-funciona"
                className="hm-btn-outline"
                data-faro="cta_como_funciona"
                data-faro-ubicacion="hero"
              >
                {hero.ctaSecondary}
              </Link>
            </div>
            <p className="hm-hero__claude">
              <Link
                href="#claude"
                className="hm-textlink"
                style={{ color: "#95D5B2" }}
                data-faro="cta_claude"
                data-faro-ubicacion="hero"
              >
                {hero.claudeLink}
              </Link>
            </p>

            <ul className="hm-hero__facts">
              {hero.facts.map((fact) => (
                <li key={fact}>
                  <Check size={16} strokeWidth={2.5} aria-hidden="true" />
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hm-panel-wrap" aria-hidden="true">
            <div className="hm-panel">
              <div className="hm-panel__head">
                <div className="min-w-0">
                  <p className="hm-panel__title">{panel.title}</p>
                  <p className="hm-panel__meta">{panel.meta}</p>
                </div>
                <span className="hm-tag">{panel.exampleTag}</span>
              </div>
              <ul className="hm-panel__steps">
                {panel.steps.map((step, i) => (
                  <li key={step.label} className="hm-panel__step">
                    <span className="hm-panel__check" style={{ "--i": i } as React.CSSProperties}>
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <span className="hm-panel__step-label">{step.label}</span>
                    <span className="hm-panel__step-detail">{step.detail}</span>
                  </li>
                ))}
              </ul>
              <div className="hm-panel__foot">
                <div className="hm-panel__deadline">
                  {panel.deadlineLabel}
                  <strong>{panel.deadlineValue}</strong>
                </div>
                <div className="hm-panel__bar">
                  <span />
                </div>
              </div>
            </div>
            <div className="hm-chip-wrap">
              <div className="hm-chip">
                <span className="hm-chip__dot" />
                <span>
                  <span className="hm-chip__tool">{panel.chip}</span>
                  <br />
                  <span className="hm-chip__q">{panel.chipDetail}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
