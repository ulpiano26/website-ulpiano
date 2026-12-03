import Link from "next/link";
import type { HomeContent } from "../content";

export default function FinalCta({ content }: { content: HomeContent }) {
  const { final, links } = content;
  return (
    <section className="hm-section hm-section--night hm-final" id="cta-final" aria-labelledby="cta-final-title">
      <div className="hm-final__orb" aria-hidden="true" />
      <div className="container relative z-10">
        <div className="hm-rv">
          <h2 id="cta-final-title" className="hm-h2">
            {final.title}
          </h2>
          <p className="hm-lead">{final.lead}</p>
          <div className="hm-final__ctas">
            <Link
              href={links.demo}
              className="btn-primary btn-primary--large"
              data-faro="cta_demo"
              data-faro-ubicacion="cta_final"
            >
              {final.cta}
            </Link>
            <Link href={links.pricing} className="hm-btn-outline" data-faro="ver_precios" data-faro-ubicacion="cta_final">
              {final.secondary}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
