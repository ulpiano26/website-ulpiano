/**
 * Faro · analítica propia de Ulpiano (sin cookies; ver ulpiano-analitica/docs).
 *
 * Eventos personalizados desde el código:
 *   faroEvent("solicitar_demo", { idioma: "es" })
 * Clics marcados sin código: <a data-faro="cta_demo" data-faro-ubicacion="cabecera">…</a>
 *
 * Solo se activa con NEXT_PUBLIC_FARO=1 (desarrollo y previsualización; en producción
 * no está definida hasta que Pau dé el paso). Nunca envíes datos personales en las
 * propiedades: nombres, emails, teléfonos o textos que escriba el usuario.
 */
type FaroProps = Record<string, string | number | boolean>;
type FaroFn = ((name: string, props?: FaroProps) => void) & { q?: unknown[] };

export const FARO_ENABLED = process.env.NEXT_PUBLIC_FARO === "1";

export function faroEvent(name: string, props?: FaroProps): void {
  if (!FARO_ENABLED || typeof window === "undefined") return;
  const w = window as Window & { faro?: FaroFn };
  // Si el script aún no ha cargado, se encola y lo envía al arrancar.
  if (!w.faro) {
    const stub: FaroFn = (...args: unknown[]) => { (stub.q = stub.q || []).push(args); };
    w.faro = stub;
  }
  w.faro(name, props);
}
