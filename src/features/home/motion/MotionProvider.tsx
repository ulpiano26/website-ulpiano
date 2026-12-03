"use client";

import { LazyMotion, MotionConfig } from "motion/react";

const loadFeatures = () => import("./motionFeatures").then((mod) => mod.default);

/**
 * Animaciones de la home con `motion` en modo ligero: las funciones de animación se
 * descargan después de la primera pintura. `reducedMotion="user"` respeta
 * prefers-reduced-motion en todas las animaciones declarativas.
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
