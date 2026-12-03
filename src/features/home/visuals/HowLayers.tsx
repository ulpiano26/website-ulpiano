"use client";

import { useRef, type RefObject } from "react";
import { m } from "motion/react";
import type { HomeContent } from "../content";
import { useScrollProgress } from "../motion/useScrollProgress";
import { HOW_VISUALS } from "./HowVisuals";

type Visual = HomeContent["how"]["visual"];

/** Capa de la columna fija (escritorio): su progreso lo marca el texto del paso. */
function StageLayer({
  index,
  active,
  stepRef,
  visual,
}: {
  index: number;
  active: boolean;
  stepRef: RefObject<HTMLElement | null>;
  visual: Visual;
}) {
  const progress = useScrollProgress(stepRef, ["start 0.9", "center 0.5"]);
  const Visual = HOW_VISUALS[index];
  return (
    <m.div
      className="hm-stage-layer"
      initial={false}
      animate={{ opacity: active ? 1 : 0, y: active ? 0 : 24, scale: active ? 1 : 0.98 }}
      transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
      style={{ pointerEvents: active ? "auto" : "none" }}
    >
      <Visual visual={visual} progress={progress} />
    </m.div>
  );
}

/** Las cuatro capas de la columna fija. */
export function HowStageLayers({
  stepRefs,
  active,
  visual,
}: {
  stepRefs: RefObject<HTMLElement | null>[];
  active: number;
  visual: Visual;
}) {
  return (
    <>
      {stepRefs.map((stepRef, i) => (
        <StageLayer key={i} index={i} active={i === active} stepRef={stepRef} visual={visual} />
      ))}
    </>
  );
}

/** Ilustración bajo cada paso (móvil y tableta). */
export function HowInlineVisual({ index, visual }: { index: number; visual: Visual }) {
  const ref = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(ref, ["start 0.95", "center 0.55"]);
  const Visual = HOW_VISUALS[index];
  return (
    <div ref={ref}>
      <Visual visual={visual} progress={progress} />
    </div>
  );
}
