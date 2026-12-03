"use client";

import { useEffect, useRef, useState } from "react";

const ease = (t: number) => 1 - Math.pow(1 - t, 3);

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Número que cuenta desde 0 al entrar en pantalla. El HTML del servidor ya lleva el valor
 * final (indexable y correcto sin JavaScript); el contador escribe directamente en el
 * nodo de texto, sin re-renderizar React en cada fotograma. Sin dependencias: no arrastra
 * `motion` a la primera carga.
 */
export default function CountUp({
  value,
  locale,
  decimals = 0,
  delay = 0,
  duration = 1.2,
  className,
  start,
}: {
  value: number;
  locale: string;
  decimals?: number;
  delay?: number;
  duration?: number;
  className?: string;
  /** Si se pasa, la animación espera a que valga true en lugar de usar su propia visibilidad. */
  start?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(false);
  const go = start ?? inView;
  const fmt = new Intl.NumberFormat(locale === "ca" ? "ca-ES" : "es-ES", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: "always",
  });

  // Antes de verse, el contador se queda a cero (fuera de pantalla: no hay salto visible).
  useEffect(() => {
    const node = ref.current;
    if (!node || prefersReducedMotion()) return;
    node.textContent = fmt.format(0);
    if (start !== undefined) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.6) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: [0, 0.6, 1] }
    );
    observer.observe(node);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!go || !node) return;
    if (prefersReducedMotion()) {
      node.textContent = fmt.format(value);
      return;
    }
    let raf = 0;
    let t0 = 0;
    const tick = (now: number) => {
      if (!t0) t0 = now + delay * 1000;
      const t = Math.min(1, Math.max(0, (now - t0) / (duration * 1000)));
      node.textContent = fmt.format(value * ease(t));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [go, value, delay, duration]);

  return (
    <span ref={ref} className={className}>
      {fmt.format(value)}
    </span>
  );
}
