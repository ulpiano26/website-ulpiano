import type { Metadata } from "next";
import IaClient from "./IaClient";
import IaClaudeSection from "@/features/ia-mcp/IaClaudeSection";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: "Ulpiano IA: documentos, Claude y ChatGPT en herencias",
  description:
    "Lectura de documentos con IA europea u OpenAI y conector MCP para usar Ulpiano desde Claude y ChatGPT. El ISD y las legítimas, con motores auditables.",
  alternates: {
    canonical: "https://ulpiano.es/ia",
    languages: {
      es: "https://ulpiano.es/ia",
      ca: "https://ulpiano.es/ca/ia",
      "x-default": "https://ulpiano.es/ia",
    },
  },
  openGraph: {
    images: [{ url: "https://ulpiano.es/opengraph-image", width: 1200, height: 630, alt: "Ulpiano" }],
    title: "Ulpiano IA | Documentos, Claude y ChatGPT en el expediente sucesorio",
    description:
      "Lectura de documentos con IA y conector MCP para consultar Ulpiano desde Claude y ChatGPT. Los cálculos, con los motores de Ulpiano.",
    url: "https://ulpiano.es/ia",
    siteName: "Ulpiano",
    locale: "es_ES",
    type: "website",
  },
};

export default function IaPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", href: "/" },
          { name: "Ulpiano IA", href: "/ia" },
        ]}
      />
      <IaClient claudeSection={<IaClaudeSection locale="es" />} />
    </>
  );
}
