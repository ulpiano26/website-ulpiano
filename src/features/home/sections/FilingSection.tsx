import Link from "next/link";
import type { HomeContent } from "../content";
import { DeadlineTimelineLazy as DeadlineTimeline } from "../visuals/lazy";

export default function FilingSection({ content }: { content: HomeContent }) {
  const { filing } = content;
  return (
    <section className="hm-section bg-white" id="presentacion" aria-labelledby="presentacion-title">
      <div className="container">
        <div className="hm-rv">
          <h2 id="presentacion-title" className="hm-h2">
            {filing.title}
          </h2>
          <p className="hm-lead">{filing.lead}</p>
        </div>

        <div className="hm-regions">
          {filing.regions.map((r) => (
            <article key={r.name} className="hm-region hm-rv">
              <div className="hm-region__top">
                <h3>{r.name}</h3>
                {r.status ? <span className="hm-status">{r.status}</span> : null}
              </div>
              <p>{r.body}</p>
              {r.href && <Link href={r.href} className="underline">{r.name === "Andalucía" ? "Guía fiscal de Andalucía" : "Guia fiscal d’Andalusia"}</Link>}
            </article>
          ))}
        </div>

        <div className="hm-alerts">
          <div className="hm-rv">
            <h3 className="hm-h3">{filing.alertsTitle}</h3>
            <p>{filing.alertsBody}</p>
          </div>
          <DeadlineTimeline points={filing.timeline} />
        </div>

        <div className="hm-around hm-rv">
          <h3>{filing.aroundTitle}</h3>
          <ul className="hm-around__list">
            {filing.around.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
