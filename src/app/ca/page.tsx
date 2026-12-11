import type { Metadata } from "next";
import HomePage from "@/features/home/HomePage";

const DESCRIPTION =
  "Per a despatxos, assessories i notaries: arbre, inventari, llegítimes, repartiment i ISD de Catalunya, Madrid, Castella-la Manxa, Andalusia i règim estatal. També des de Claude.";

export const metadata: Metadata = {
  title: "Plataforma Integral de Gestió Successòria",
  description: DESCRIPTION,
  alternates: {
    canonical: "https://ulpiano.es/ca",
    languages: {
      es: "https://ulpiano.es",
      ca: "https://ulpiano.es/ca",
      "x-default": "https://ulpiano.es",
    },
  },
  openGraph: {
    url: "https://ulpiano.es/ca",
    title: "Ulpiano | Plataforma Integral de Gestió Successòria",
    description: DESCRIPTION,
    images: [{ url: "https://ulpiano.es/opengraph-image", width: 1200, height: 630, alt: "Ulpiano" }],
  },
};

export default function HomeCaPage() {
  return (
    <>
      {/* WebSite en català (es manté el que ja hi havia) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            url: "https://ulpiano.es/ca",
            name: "Ulpiano",
            inLanguage: "ca",
          }),
        }}
      />
      <HomePage locale="ca" />
    </>
  );
}
