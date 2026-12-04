import Link from "next/link";
import { Plus } from "lucide-react";
import "@/features/home/home.css";
import "./conectar-claude.css";
import type { Locale } from "@/features/home/content";
import CopyUrl from "./CopyUrl";
import GuideShot from "./GuideShot";
import { GUIDE_PATH, MCP_URL, guideContent, type Doc, type Step } from "./content";

const SITE = "https://ulpiano.es";
const PENDING: Record<Locale, string> = { es: "Captura pendiente", ca: "Captura pendent" };

function FaqJsonLd({ locale }: { locale: Locale }) {
  const c = guideContent[locale];
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE}${GUIDE_PATH[locale]}#problemas`,
    inLanguage: locale,
    mainEntity: c.problems.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

function Source({ doc, label }: { doc: Doc; label: string }) {
  return (
    <p className="cc-source">
      {label}:{" "}
      <a href={doc.href} target="_blank" rel="noopener noreferrer">
        {doc.label} ↗
      </a>
    </p>
  );
}

function Steps({ steps, locale, start = 1 }: { steps: Step[]; locale: Locale; start?: number }) {
  return (
    <ol className="cc-steps" start={start}>
      {steps.map((step, i) => (
        <li key={step.title} className={`cc-step${step.shot ? "" : " cc-step--text"}`}>
          <div className="cc-step__text">
            <span className="cc-step__num" aria-hidden="true">
              {start + i}
            </span>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
            {step.code ? <code className="cc-code">{step.code}</code> : null}
          </div>
          {step.shot ? <GuideShot shot={step.shot} pendingLabel={PENDING[locale]} /> : null}
        </li>
      ))}
    </ol>
  );
}

/** Guía pública «Conecta Ulpiano con Claude» (es/ca). Todo el texto vive en content.ts. */
export default function ConectarClaudeGuide({ locale }: { locale: Locale }) {
  const c = guideContent[locale];
  return (
    <>
      <FaqJsonLd locale={locale} />

      <section className="cc-hero" aria-labelledby="cc-title">
        <div className="container cc-hero__grid">
          <div>
            <nav className="cc-crumbs" aria-label="Breadcrumb">
              <Link href={locale === "ca" ? "/ca" : "/"}>{c.breadcrumb.home}</Link>
              <span aria-hidden="true">/</span>
              <Link href={locale === "ca" ? "/ca/ia" : "/ia"}>{c.breadcrumb.ia}</Link>
            </nav>
            <h1 id="cc-title" className="cc-h1">
              {c.title}
            </h1>
            <dl className="cc-summary">
              {c.summary.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>{row.text}</dd>
                </div>
              ))}
            </dl>
            <p className="cc-url-label">{c.urlLabel}</p>
            <CopyUrl url={MCP_URL} copy={c.copy} copied={c.copied} label={c.urlLabel} />
            <p className="cc-pdf">
              <a href={c.pdf.href} download data-faro="descargar_guia_mcp">
                {c.pdf.label}
              </a>
            </p>
          </div>
          <div className="cc-video">
            {c.video.ready ? (
              <video
                src={c.video.src}
                poster={c.video.poster ?? undefined}
                controls
                muted
                playsInline
                preload="metadata"
                aria-label={c.video.title}
              />
            ) : (
              <div className="cc-video__pending" role="img" aria-label={c.video.pending}>
                <strong>{c.video.title}</strong>
                <span>{c.video.pending}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="container cc-body">
        <nav className="cc-toc" aria-label={locale === "ca" ? "Índex" : "Índice"}>
          <ul>
            {c.toc.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="cc-main">
          <section id="administrador" className="cc-section">
            <h2 className="cc-h2">{c.admin.title}</h2>
            <p className="cc-lead">{c.admin.body}</p>
            <Steps steps={c.admin.steps} locale={locale} />
          </section>

          <section id="claude" className="cc-section">
            <h2 className="cc-h2">{c.claude.title}</h2>
            <p className="cc-lead">{c.claude.intro}</p>
            <Steps steps={c.claude.steps} locale={locale} />
            <div className="cc-note">
              <h3>{c.claude.teamTitle}</h3>
              <p>{c.claude.team}</p>
            </div>
            <Source doc={c.claude.source} label={c.sourcesTitle} />
          </section>

          <section id="desktop-movil" className="cc-section">
            <h2 className="cc-h2">{c.desktop.title}</h2>
            <div className="cc-cards">
              {c.desktop.items.map((item) => (
                <article key={item.title} className="cc-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
            <Source doc={c.desktop.source} label={c.sourcesTitle} />
          </section>

          <section id="chatgpt" className="cc-section">
            <h2 className="cc-h2">{c.chatgpt.title}</h2>
            <p className="cc-lead">{c.chatgpt.plans}</p>
            <Steps steps={c.chatgpt.steps} locale={locale} />
            <p className="cc-p">{c.chatgpt.use}</p>
            {c.chatgpt.notes.map((note) => (
              <p key={note} className="cc-p">
                {note}
              </p>
            ))}
            <Source doc={c.chatgpt.source} label={c.sourcesTitle} />
          </section>

          <section id="copilot" className="cc-section">
            <h2 className="cc-h2">{c.copilot.title}</h2>
            <p className="cc-lead">{c.copilot.body}</p>
            <ol className="cc-list">
              {c.copilot.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p className="cc-p">{c.copilot.note}</p>
            <Source doc={c.copilot.source} label={c.sourcesTitle} />
          </section>

          <section id="ejemplos" className="cc-section">
            <h2 className="cc-h2">{c.examples.title}</h2>
            <p className="cc-lead">{c.examples.intro}</p>
            {c.examples.groups.map((group) => (
              <div key={group.title} className="cc-group">
                <h3 className="cc-h3">{group.title}</h3>
                <ul className="cc-examples">
                  {group.items.map((ex) => (
                    <li key={ex.q} className="cc-example">
                      <p className="cc-example__q">«{ex.q}»</p>
                      <p className="cc-example__a">
                        <span className="cc-sr">{c.examples.answerLabel}: </span>
                        {ex.a}
                      </p>
                      <span className={`cc-tag${ex.changes ? " cc-tag--change" : ""}`}>
                        {ex.changes ? c.examples.changeLabel : c.examples.readLabel}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="cc-note cc-note--plain">{c.examples.undo}</p>
          </section>

          <section id="seguridad" className="cc-section">
            <h2 className="cc-h2">{c.security.title}</h2>
            <ul className="cc-checks">
              {c.security.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="cc-shots">
              {c.security.shots.map((shot) => (
                <GuideShot key={shot.alt} shot={shot} pendingLabel={PENDING[locale]} />
              ))}
            </div>
          </section>

          <section id="problemas" className="cc-section">
            <h2 className="cc-h2">{c.problems.title}</h2>
            <div className="hm-faq__list">
              {c.problems.items.map((item) => (
                <details key={item.q} className="hm-faq__item">
                  <summary>
                    <h3 className="hm-faq__q">{item.q}</h3>
                    <span className="hm-faq__icon" aria-hidden="true">
                      <Plus size={16} strokeWidth={2.25} />
                    </span>
                  </summary>
                  <p>{item.a}</p>
                  {item.shot ? (
                    <div className="cc-faq-shot">
                      <GuideShot shot={item.shot} pendingLabel={PENDING[locale]} />
                    </div>
                  ) : null}
                </details>
              ))}
            </div>
          </section>

          <section className="cc-section cc-help">
            <h2 className="cc-h2">{c.help.title}</h2>
            <p className="cc-lead">{c.help.body}</p>
            <Link href={c.help.href} className="btn-primary" data-faro="cta_contacto" data-faro-ubicacion="guia_mcp">
              {c.help.cta}
            </Link>
          </section>
        </div>
      </div>
    </>
  );
}
