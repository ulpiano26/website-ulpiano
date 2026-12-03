"use client";

import { useRef } from "react";
import { m, useInView } from "motion/react";
import { Calculator } from "lucide-react";
import type { HomeContent } from "../content";
import CountUp from "./CountUp";

type Calc = HomeContent["tax"]["calc"];

/**
 * Una liquidación que se calcula línea a línea al entrar en pantalla:
 * cada fila aparece y su importe cuenta hasta el valor final.
 */
export default function LiquidationCard({ calc, locale }: { calc: Calc; locale: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.45 });
  const STEP = 0.42;

  return (
    <div ref={ref} className="hm-card hm-px" style={{ maxWidth: "none" }} aria-hidden="true">
      <div className="hm-card__head">
        <span className="inline-flex items-center gap-2">
          <Calculator size={16} strokeWidth={2} className="text-ulpiano-green" />
          {calc.title}
        </span>
        <span className="hm-tag">{calc.meta}</span>
      </div>
      <div className="hm-card__body">
        {calc.rows.map((row, i) => {
          const sign = row.value < 0 ? "−" : "";
          return (
            <m.div
              key={row.label}
              className={`hm-calc__row${row.kind ? ` hm-calc__row--${row.kind}` : ""}`}
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ delay: i * STEP, duration: 0.35 }}
            >
              <span>{row.label}</span>
              <span className="hm-calc__num">
                {sign}
                <CountUp
                  value={Math.abs(row.value)}
                  locale={locale}
                  decimals={2}
                  start={inView}
                  delay={i * STEP}
                  duration={0.7}
                />{" "}
                {calc.currency}
              </span>
            </m.div>
          );
        })}
        <p className="hm-calc__note">{calc.note}</p>
      </div>
    </div>
  );
}
