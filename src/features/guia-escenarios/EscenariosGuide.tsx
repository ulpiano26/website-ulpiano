import Link from "next/link";
import { ArrowRight, CheckCircle2, Info, Plus } from "lucide-react";
import "@/features/home/home.css";
import "./guia-escenarios.css";
import type { Locale } from "@/features/home/content";
import AnnotatedShot from "./AnnotatedShot";
import GuideVideoPlayer from "./GuideVideoPlayer";
import { GUIDE_PATH, guideContent } from "./content";

const SITE = "https://ulpiano.es";

function GuideJsonLd({ locale }: { locale: Locale }) {
  const c = guideContent[locale];
  const url = `${SITE}${GUIDE_PATH[locale]}`;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#preguntas`,
    inLanguage: locale,
    mainEntity: c.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: c.title,
    description: c.metaDescription,
    inLanguage: locale,
    image: `${SITE}${c.video.poster}`,
    step: c.steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.title,
      text: `${step.lead} ${step.body}`,
      image: `${SITE}${step.image}`,
      url: `${url}#${step.id}`,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
    </>
  );
}

/** Guía pública «Cómo funcionan los escenarios sucesorios» (es/ca). */
export default function EscenariosGuide({ locale }: { locale: Locale }) {
  const c = guideContent[locale];
  const homeHref = locale === "ca" ? "/ca" : "/";
  const solutionsHref =
    locale === "ca"
      ? "/ca/solucions/planificacio-successoria"
      : "/soluciones/planificacion-sucesoria";

  return (
    <>
      <GuideJsonLd locale={locale} />

      <section className="ge-hero" aria-labelledby="ge-title">
        <div className="container ge-hero__grid">
          <div>
            <nav className="ge-crumbs" aria-label="Breadcrumb">
              <Link href={homeHref}>{c.breadcrumb.home}</Link>
              <span aria-hidden="true">/</span>
              <Link href={solutionsHref}>{c.breadcrumb.solutions}</Link>
            </nav>

            <span className="ge-badge">{c.badge}</span>
            <h1 id="ge-title" className="ge-h1">
              {c.title}
            </h1>
            <p className="ge-hero__lead">{c.lead}</p>

            <dl className="ge-summary">
              {c.summary.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>{row.text}</dd>
                </div>
              ))}
            </dl>

            <div className="ge-hero__actions">
              <a href="#paso-1-panel" className="btn-primary">
                {c.heroCtas.primary}
                <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
              </a>
              <Link href={c.cta.primary.href} className="ge-btn-ghost">
                {c.heroCtas.secondary}
              </Link>
            </div>
          </div>

          <GuideVideoPlayer
            src={c.video.src}
            poster={c.video.poster}
            title={c.video.title}
            caption={c.video.caption}
            duration={c.video.duration}
            playLabel={c.video.playLabel}
            chaptersLabel={c.video.chaptersLabel}
            chapters={c.video.chapters}
          />
        </div>
      </section>

      <div className="container ge-body">
        <nav className="ge-toc" aria-label={locale === "ca" ? "Índex" : "Índice"}>
          <p className="ge-toc__title">{locale === "ca" ? "En aquesta guia" : "En esta guía"}</p>
          <ul>
            {c.toc.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ge-main">
          <section id="que-es" className="ge-section">
            <h2 className="ge-h2">{c.concept.title}</h2>
            <p className="ge-lead">{c.concept.lead}</p>
            <div className="ge-cards">
              {c.concept.cards.map((card) => (
                <article key={card.title} className="ge-card">
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="ge-section ge-steps-intro">
            <h2 className="ge-h2">{c.stepsTitle}</h2>
            <p className="ge-lead">{c.stepsLead}</p>

            <div className="ge-steps">
              {c.steps.map((step) => (
                <article key={step.id} id={step.id} className="ge-step">
                  <header className="ge-step__header">
                    <span className="ge-step__num" aria-hidden="true">
                      {step.number}
                    </span>
                    <div>
                      <p className="ge-step__eyebrow">{step.eyebrow}</p>
                      <h3 className="ge-step__title">{step.title}</h3>
                    </div>
                  </header>

                  <p className="ge-step__lead">{step.lead}</p>
                  <p className="ge-step__body">{step.body}</p>

                  <AnnotatedShot
                    src={step.image}
                    alt={step.imageAlt}
                    callouts={step.callouts}
                    zoomLabel={c.zoomLabel}
                    closeLabel={c.closeLabel}
                  />

                  <aside className="ge-tip">
                    <Info size={18} strokeWidth={2.1} aria-hidden="true" className="ge-tip__icon" />
                    <div>
                      <strong>{step.tipTitle}</strong>
                      <p>{step.tipBody}</p>
                    </div>
                  </aside>
                </article>
              ))}
            </div>
          </section>

          <section id="comparativa" className="ge-section">
            <h2 className="ge-h2">{c.comparison.title}</h2>
            <p className="ge-lead">{c.comparison.lead}</p>
            <div className="ge-table-wrap">
              <table className="ge-table">
                <thead>
                  <tr>
                    <th scope="col">{c.comparison.colCriterion}</th>
                    <th scope="col" className="ge-table__def">
                      {c.comparison.colDefinitive}
                    </th>
                    <th scope="col">{c.comparison.colAlternative}</th>
                  </tr>
                </thead>
                <tbody>
                  {c.comparison.rows.map((row) => (
                    <tr key={row.criterion}>
                      <th scope="row">{row.criterion}</th>
                      <td className="ge-table__def">{row.definitive}</td>
                      <td>{row.alternative}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="buenas-practicas" className="ge-section">
            <h2 className="ge-h2">{c.practices.title}</h2>
            <p className="ge-lead">{c.practices.lead}</p>
            <div className="ge-practices">
              {c.practices.items.map((item) => (
                <article key={item.title} className="ge-practice">
                  <CheckCircle2 size={20} strokeWidth={2.1} aria-hidden="true" className="ge-practice__icon" />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="preguntas" className="ge-section">
            <h2 className="ge-h2">{c.faq.title}</h2>
            <div className="hm-faq__list">
              {c.faq.items.map((item) => (
                <details key={item.q} className="hm-faq__item">
                  <summary>
                    <h3 className="hm-faq__q">{item.q}</h3>
                    <span className="hm-faq__icon" aria-hidden="true">
                      <Plus size={16} strokeWidth={2.25} />
                    </span>
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="ge-section ge-cta">
            <div className="ge-cta__box">
              <h2 className="ge-h2">{c.cta.title}</h2>
              <p className="ge-lead">{c.cta.body}</p>
              <div className="ge-cta__actions">
                <Link
                  href={c.cta.primary.href}
                  className="btn-primary"
                  data-faro="cta_demo"
                  data-faro-ubicacion="guia_escenarios"
                >
                  {c.cta.primary.label}
                  <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
                </Link>
                <Link href={c.cta.secondary.href} className="ge-btn-secondary">
                  {c.cta.secondary.label}
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
