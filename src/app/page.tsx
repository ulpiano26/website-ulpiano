import type { Metadata } from "next";
import HomePage from "@/features/home/HomePage";

const DESCRIPTION =
  "Para despachos, asesorías y notarías: árbol, inventario, legítimas, reparto e ISD de Cataluña, Madrid, Castilla-La Mancha, Andalucía y régimen estatal. También desde Claude.";

export const metadata: Metadata = {
  // absolute: en la raíz la plantilla «%s | Ulpiano» del layout no se aplica (el título salía sin marca).
  title: { absolute: "Plataforma Integral de Gestión Sucesoria | Ulpiano" },
  description: DESCRIPTION,
  alternates: {
    canonical: "https://ulpiano.es",
    languages: {
      es: "https://ulpiano.es",
      ca: "https://ulpiano.es/ca",
      "x-default": "https://ulpiano.es",
    },
  },
  openGraph: {
    url: "https://ulpiano.es",
    title: "Ulpiano | Plataforma Integral de Gestión Sucesoria",
    description: DESCRIPTION,
    images: [{ url: "https://ulpiano.es/opengraph-image", width: 1200, height: 630, alt: "Ulpiano" }],
  },
};

export default function Page() {
  return <HomePage locale="es" />;
}
