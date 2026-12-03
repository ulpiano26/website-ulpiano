import Link from "next/link";
import type { HomeContent } from "../content";
import CountUp from "../visuals/CountUp";
import { LiquidationCardLazy as LiquidationCard } from "../visuals/lazy";

export default function TaxSection({ content }: { content: HomeContent }) {
  const { tax, locale } = content;
  return (
    <section className="hm-section hm-section--surface" id="fiscalidad" aria-labelledby="fiscalidad-title">
      <div className="container">
        <div className="hm-rv">
          <h2 id="fiscalidad-title" className="hm-h2">
            {tax.title}
          </h2>
          <p className="hm-lead">{tax.lead}</p>
        </div>

        <div className="hm-tax__grid">
          <div>
            <div className="hm-regimes">
              {tax.regimes.map((r) => (
                <article key={r.name} className="hm-regime hm-rv">
                  <h3>{r.name}</h3>
                  <p>{r.body}</p>
                </article>
              ))}
            </div>
            <ul className="hm-concepts hm-rv">
              {tax.concepts.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <div className="hm-counters">
              {tax.counters.map((c) => (
                <div key={c.label}>
                  <p className="hm-counter__value">
                    <CountUp value={c.value} locale={locale} duration={1} />
                  </p>
                  <p className="hm-counter__label">{c.label}</p>
                </div>
              ))}
            </div>
            <div className="hm-tax__links">
              <Link href={tax.link.href} className="hm-textlink">
                {tax.link.label}
              </Link>
              <Link href={tax.modelsLink.href} className="hm-textlink">
                {tax.modelsLink.label}
              </Link>
            </div>
          </div>

          <LiquidationCard calc={tax.calc} locale={locale} />
        </div>
      </div>
    </section>
  );
}
