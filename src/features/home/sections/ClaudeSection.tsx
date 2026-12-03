import Link from "next/link";
import { Check } from "lucide-react";
import type { HomeContent } from "../content";
import { ChatDemoLazy as ChatDemo } from "../visuals/lazy";

export default function ClaudeSection({ content }: { content: HomeContent }) {
  const { claude, links } = content;
  return (
    <section className="hm-section hm-section--night" id="claude" aria-labelledby="claude-title">
      <div className="hero__orb" aria-hidden="true" />
      <div className="container relative z-10">
        <div className="hm-claude__grid">
          <div>
            <div className="hm-rv">
              <h2 id="claude-title" className="hm-h2">
                {claude.title}
              </h2>
              <p className="hm-lead">{claude.lead}</p>
            </div>
            <ul className="hm-claude__can hm-rv">
              {claude.can.map((item) => (
                <li key={item}>
                  <Check size={18} strokeWidth={2.5} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="hm-claude__control hm-rv">
              <h3 className="hm-h3">{claude.controlTitle}</h3>
              <p>{claude.control}</p>
              <p className="hm-endpoint">
                <span>{claude.endpointLabel}</span>
                <code>{claude.endpoint}</code>
              </p>
            </div>
            <div className="hm-claude__links">
              <Link href={links.demo} className="btn-primary" data-faro="cta_demo" data-faro-ubicacion="claude">
                {claude.cta}
              </Link>
              <Link href={links.iaClaude} className="hm-textlink" data-faro="ver_ia" data-faro-ubicacion="claude">
                {claude.link}
              </Link>
            </div>
          </div>
          <ChatDemo chat={claude.chat} />
        </div>
      </div>
    </section>
  );
}
