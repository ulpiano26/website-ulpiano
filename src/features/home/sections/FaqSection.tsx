import { Plus } from "lucide-react";
import type { HomeContent } from "../content";

/** Preguntas frecuentes con <details>: el texto está en el HTML (indexable) y no necesita JavaScript. */
export default function FaqSection({ content }: { content: HomeContent }) {
  const { faq } = content;
  return (
    <section className="hm-section bg-white" id="preguntas" aria-labelledby="preguntas-title">
      <div className="container">
        <div className="hm-faq__grid">
          <h2 id="preguntas-title" className="hm-h2 hm-rv">
            {faq.title}
          </h2>
          <div className="hm-faq__list">
            {faq.items.map((item) => (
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
  );
}
