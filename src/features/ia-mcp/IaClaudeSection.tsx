import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import "@/features/home/home.css";
import "./ia-mcp.css";
import { homeContent, type Locale } from "@/features/home/content";
import MotionProvider from "@/features/home/motion/MotionProvider";
import { ChatDemoLazy as ChatDemo } from "@/features/home/visuals/lazy";
import { iaMcpContent } from "./content";

const SITE = "https://ulpiano.es";

/** FAQPage del conector (va con la sección; /ia no tenía datos estructurados de preguntas). */
export function IaClaudeJsonLd({ locale }: { locale: Locale }) {
  const c = iaMcpContent[locale];
  const url = locale === "ca" ? `${SITE}/ca/ia` : `${SITE}/ia`;
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#claude-preguntas`,
    inLanguage: locale,
    mainEntity: c.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

/**
 * «Ulpiano en Claude y ChatGPT (MCP)» en /ia. La home resume y enlaza aquí (#claude);
 * esta sección explica cómo se conecta, qué se puede pedir, qué no hace y las preguntas habituales.
 * Reutiliza la conversación animada de la home.
 */
export default function IaClaudeSection({ locale }: { locale: Locale }) {
  const c = iaMcpContent[locale];
  const chat = homeContent[locale].claude.chat;
  return (
    <MotionProvider>
      <IaClaudeJsonLd locale={locale} />
      <section className="hm-section hm-section--night" id="claude" aria-labelledby="ia-claude-title">
        <div className="hero__orb" aria-hidden="true" />
        <div className="container relative z-10">
          <div className="hm-claude__grid">
            <div>
              <div className="hm-rv">
                <h2 id="ia-claude-title" className="hm-h2">
                  {c.title}
                </h2>
                <p className="hm-lead">{c.lead}</p>
              </div>
              <div className="hm-claude__control hm-rv">
                <h3 className="hm-h3">{c.stepsTitle}</h3>
                <ol className="hm-mcp__steps">
                  {c.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                <p className="hm-endpoint">
                  <span>{c.endpointLabel}</span>
                  <code>{c.endpoint}</code>
                </p>
              </div>
              <div className="hm-claude__links">
                <Link href={c.guideHref} className="btn-primary" data-faro="guia_conectar_claude" data-faro-ubicacion="ia_claude">
                  {c.guideCta}
                </Link>
                <Link href={c.demoHref} className="hm-btn-outline" data-faro="cta_demo" data-faro-ubicacion="ia_claude">
                  {c.cta}
                </Link>
              </div>
            </div>
            <ChatDemo chat={chat} />
          </div>

          <h3 className="hm-h3 hm-mcp__subtitle hm-rv">{c.toolsTitle}</h3>
          <div className="hm-mcp__tools hm-rv">
            {c.tools.map((tool) => (
              <article key={tool.name} className="hm-mcp__tool">
                <h4>{tool.name}</h4>
                <p>{tool.body}</p>
              </article>
            ))}
          </div>

          <h3 className="hm-h3 hm-mcp__subtitle hm-rv">{c.limitsTitle}</h3>
          <ul className="hm-claude__can hm-mcp__limits hm-rv">
            {c.limits.map((item) => (
              <li key={item}>
                <Minus size={18} strokeWidth={2.5} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="hm-section bg-white" id="claude-preguntas" aria-labelledby="ia-claude-faq-title">
        <div className="container">
          <div className="hm-faq__grid">
            <h2 id="ia-claude-faq-title" className="hm-h2 hm-rv">
              {c.faqTitle}
            </h2>
            <div className="hm-faq__list">
              {c.faq.map((item) => (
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
          </div>
        </div>
      </section>
    </MotionProvider>
  );
}
