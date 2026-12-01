/** Slug the server maps to the "IFEMA 2026" origin (see src/lib/leads/origins.ts). */
export const IFEMA_LEAD_ORIGIN_SLUG = "ifema-2026";

export const IFEMA_FIELD_MAX_LENGTH = 255;

export const IFEMA_CONTENT = {
  eyebrow: "IFEMA 2026",
  title: "Encantados de conocerte en IFEMA",
  subtitle: "Ulpiano gestiona herencias de principio a fin: inventario, impuestos y cuaderno particional.",
  fields: {
    fullName: { label: "Nombre", placeholder: "María García" },
    company: { label: "Despacho", placeholder: "Nombre del despacho" },
    email: { label: "Email", placeholder: "maria@despacho.es" },
    phone: { label: "Teléfono (opcional)", placeholder: "600 000 000" },
  },
  submit: "Quiero probar Ulpiano",
  sending: "Enviando…",
  fieldErrors: {
    required: {
      fullName: "Escribe tu nombre.",
      company: "Escribe el nombre de tu despacho.",
      email: "Escribe tu email.",
      phone: "",
    },
    invalidEmail: "Revisa el email, por ejemplo nombre@despacho.es.",
    invalidPhone: "Revisa el teléfono.",
    tooLong: "Máximo 255 caracteres.",
  },
  feedback: {
    invalid: "Algún dato no es válido. Revísalo e inténtalo de nuevo.",
    rateLimited: "Demasiados intentos. Espera unos minutos.",
    failed: "No hemos podido enviarlo. Inténtalo de nuevo en un momento.",
  },
  thanks: {
    title: "¡Gracias!",
    body: "Te escribimos en 24 h.",
    tryLabel: "Probar Ulpiano",
    tryHref: "/demo",
    pricesLabel: "Ver precios",
    pricesHref: "/precios",
  },
} as const;
