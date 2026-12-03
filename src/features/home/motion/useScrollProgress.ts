"use client";

import { useMotionValue, useReducedMotion, useScroll, type MotionValue } from "motion/react";
import type { RefObject } from "react";

type Offset = NonNullable<Parameters<typeof useScroll>[0]>["offset"];

/**
 * Progreso de scroll (0 a 1) de un elemento. Con movimiento reducido devuelve siempre 1:
 * la ilustración se pinta en su estado final, sin animar.
 */
export function useScrollProgress(
  target: RefObject<HTMLElement | null>,
  offset: Offset = ["start end", "center center"]
): MotionValue<number> {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset });
  const done = useMotionValue(1);
  return reduce ? done : scrollYProgress;
}
