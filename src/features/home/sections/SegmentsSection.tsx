"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Briefcase, Percent, Stamp } from "lucide-react";
import type { HomeContent } from "../content";

const ICONS = [Briefcase, Percent, Stamp];

const CheckIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <polyline points="3 8 7 12 13 4" />
  </svg>
);

/**
 * Segmentos con sus vídeos (antes «Para quién»). Reutiliza los estilos .segment-* de
 * globals.css. El vídeo solo se descarga cuando la sección se acerca a la pantalla.
 */
export default function SegmentsSection({ segments }: { segments: HomeContent["segments"] }) {
  const [active, setActive] = useState(0);
  const [isNearViewport, setIsNearViewport] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tab = segments.tabs[active];
  const Icon = ICONS[active % ICONS.length];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const select = (index: number) => {
    setActive(index);
    tabRefs.current[index]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const n = segments.tabs.length;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      select((index + 1) % n);
    }
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      select((index - 1 + n) % n);
    }
  };

  return (
    <section className="hm-section bg-white" id="para-quien" ref={sectionRef} aria-labelledby="para-quien-title">
      <div className="container">
        <div className="hm-rv" style={{ marginBottom: 40 }}>
          <h2 id="para-quien-title" className="hm-h2">
            {segments.title}
          </h2>
          <p className="hm-lead">{segments.lead}</p>
        </div>

        <div className="para-quien__layout">
          <div className="segment-list" role="tablist" aria-label={segments.tabsLabel} aria-orientation="vertical">
            {segments.tabs.map((t, i) => {
              const TabIcon = ICONS[i % ICONS.length];
              return (
                <button
                  key={t.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  role="tab"
                  id={`tab-${t.id}`}
                  aria-selected={i === active}
                  aria-controls="segment-stage-panel"
                  tabIndex={i === active ? 0 : -1}
                  className={`segment-item${i === active ? " active" : ""}`}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  data-faro="segmento"
                  data-faro-ubicacion={t.id}
                >
                  <span className="segment-item__icon">
                    <TabIcon size={18} strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="segment-item__text">
                    <span className="segment-item__label">{t.label}</span>
                    <span className="segment-item__desc">{t.shortDesc}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div
            key={tab.id}
            role="tabpanel"
            id="segment-stage-panel"
            aria-labelledby={`tab-${tab.id}`}
            className="segment-stage"
          >
            <p className="segment-stage__claim">{tab.claim}</p>
            <ul className="segment-stage__bullets">
              {tab.bullets.map((bullet, i) => (
                <li key={bullet} className="segment-stage__bullet" style={{ "--i": i } as React.CSSProperties}>
                  <CheckIcon />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="segment-stage__frame">
              <div className="segment-stage__framebar">
                <span />
                <span />
                <span />
                <span className="segment-stage__framelabel">{tab.mockupLabel}</span>
              </div>
              <div className="segment-stage__frameview">
                {isNearViewport ? (
                  <video
                    src={tab.video}
                    poster={tab.poster}
                    aria-label={tab.mockupLabel}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                  />
                ) : (
                  <div className="segment-stage__placeholder">
                    <span className="segment-stage__placeholder-icon">
                      <Icon size={28} strokeWidth={2} aria-hidden="true" />
                    </span>
                    <span>{tab.mockupLabel}</span>
                  </div>
                )}
              </div>
            </div>
            <p className="hm-seg__link">
              <Link href={tab.link.href} className="hm-textlink">
                {tab.link.label}
              </Link>
            </p>
          </div>
        </div>

        <p className="hm-seg__others">
          <span>{segments.othersLabel}</span>
          {segments.others.map((o) => (
            <Link key={o.href} href={o.href} className="hm-textlink">
              {o.label}
            </Link>
          ))}
        </p>
      </div>
    </section>
  );
}
