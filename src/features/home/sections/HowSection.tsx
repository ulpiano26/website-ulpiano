"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { HomeContent } from "../content";
import { HowInlineVisualLazy, HowStageLayersLazy } from "../visuals/lazy";

/** Recibe solo su parte del contenido: lo que llega a un componente de cliente viaja también en el payload de la página. */
export default function HowSection({ how, demoHref }: { how: HomeContent["how"]; demoHref: string }) {
  const stepRefs = [useRef<HTMLElement>(null), useRef<HTMLElement>(null), useRef<HTMLElement>(null), useRef<HTMLElement>(null)];
  const [active, setActive] = useState(0);

  useEffect(() => {
    const els = stepRefs.map((r) => r.current).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // Las refs son estables durante la vida del componente.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="hm-section hm-section--surface" id="como-funciona" aria-labelledby="como-funciona-title">
      <div className="container">
        <div className="hm-how__head hm-rv">
          <h2 id="como-funciona-title" className="hm-h2">
            {how.title}
          </h2>
          <p className="hm-lead">{how.lead}</p>
        </div>

        <div className="hm-how__layout">
          <div>
            {how.steps.map((step, i) => (
              <article
                key={step.id}
                ref={stepRefs[i]}
                data-index={i}
                data-active={i === active}
                className="hm-how__step"
              >
                <h3 className="hm-h3">{step.title}</h3>
                <p>{step.body}</p>
                {step.link ? (
                  <Link href={step.link.href} className="hm-textlink">
                    {step.link.label}
                  </Link>
                ) : null}
                <HowInlineVisualLazy index={i} visual={how.visual} />
              </article>
            ))}
            <div className="hm-how__cta">
              <Link href={demoHref} className="btn-primary" data-faro="cta_demo" data-faro-ubicacion="como_funciona">
                {how.cta}
              </Link>
            </div>
          </div>

          <div className="hm-how__sticky" aria-hidden="true">
            <div className="hm-how__stage">
              <HowStageLayersLazy stepRefs={stepRefs} active={active} visual={how.visual} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
