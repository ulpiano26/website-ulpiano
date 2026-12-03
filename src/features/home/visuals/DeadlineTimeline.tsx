"use client";

import { useRef } from "react";
import { m, useTransform, type MotionValue } from "motion/react";
import { useScrollProgress } from "../motion/useScrollProgress";

function Point({
  label,
  detail,
  index,
  total,
  progress,
}: {
  label: string;
  detail: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const at = index / (total - 1);
  const t = useTransform(progress, [Math.max(0, at - 0.08), at + 0.02], [0, 1], { clamp: true });
  const scale = useTransform(t, [0, 1], [0.4, 1]);
  const y = useTransform(t, [0, 1], [8, 0]);
  return (
    <div className="hm-timeline__pt">
      <m.span className="hm-timeline__dot" style={{ scale, opacity: t }} />
      <m.span style={{ opacity: t, y }}>
        <span className="hm-timeline__label block">{label}</span>
        <span className="hm-timeline__detail block">{detail}</span>
      </m.span>
    </div>
  );
}

/** Línea del plazo de presentación que se dibuja con el scroll y va encendiendo los avisos. */
export default function DeadlineTimeline({ points }: { points: { label: string; detail: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(ref, ["start 0.9", "center 0.5"]);
  return (
    <div ref={ref} className="hm-timeline" aria-hidden="true">
      <div className="hm-timeline__track">
        <m.span className="hm-timeline__fill" style={{ scaleX: progress }} />
      </div>
      <div className="hm-timeline__points">
        {points.map((p, i) => (
          <Point key={p.label} label={p.label} detail={p.detail} index={i} total={points.length} progress={progress} />
        ))}
      </div>
    </div>
  );
}
