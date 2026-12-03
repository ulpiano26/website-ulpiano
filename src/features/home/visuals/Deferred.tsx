"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Monta su contenido solo cuando se acerca a la pantalla. Mientras tanto deja un hueco
 * del mismo tamaño (lo da `className`), así no hay saltos de maquetación (CLS) y la
 * primera carga no descarga ni hidrata las ilustraciones animadas.
 */
export default function Deferred({
  className,
  rootMargin = "600px 0px",
  decorative = true,
  children,
}: {
  className?: string;
  rootMargin?: string;
  /** false si dentro hay controles (p. ej. las preguntas del chat): no se oculta a los lectores de pantalla. */
  decorative?: boolean;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return (
    <div ref={ref} className={className} aria-hidden={decorative || undefined}>
      {show ? children : null}
    </div>
  );
}
