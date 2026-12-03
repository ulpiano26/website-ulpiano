import { Calculator, Globe, History, KeyRound, ToggleRight, UserCog, type LucideIcon } from "lucide-react";
import type { HomeContent } from "../content";

const ICONS: LucideIcon[] = [UserCog, KeyRound, History, Globe, Calculator, ToggleRight];

export default function SecuritySection({ content }: { content: HomeContent }) {
  const { security } = content;
  return (
    <section className="hm-section hm-section--surface" id="seguridad" aria-labelledby="seguridad-title">
      <div className="container">
        <div className="hm-rv">
          <h2 id="seguridad-title" className="hm-h2">
            {security.title}
          </h2>
          <p className="hm-lead">{security.lead}</p>
        </div>
        <div className="hm-sec__grid hm-rv">
          {security.items.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <article key={item.title} className="hm-sec__item">
                <span className="hm-sec__icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={2} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
