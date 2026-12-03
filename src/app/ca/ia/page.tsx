import type { Metadata } from "next";
import IaClientCa from "./IaClientCa";
import IaClaudeSection from "@/features/ia-mcp/IaClaudeSection";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: "Ulpiano IA: documents, Claude i ChatGPT en herències",
  description:
    "Lectura de documents amb IA europea o OpenAI i connector MCP per fer servir Ulpiano des de Claude i ChatGPT. L'ISD i les llegítimes, amb motors auditables.",
  alternates: {
    canonical: "https://ulpiano.es/ca/ia",
    languages: {
      es: "https://ulpiano.es/ia",
      ca: "https://ulpiano.es/ca/ia",
      "x-default": "https://ulpiano.es/ia",
    },
  },
  openGraph: {
    images: [{ url: "https://ulpiano.es/opengraph-image", width: 1200, height: 630, alt: "Ulpiano" }],
    title: "Ulpiano IA | Documents, Claude i ChatGPT a l'expedient successori",
    description:
      "Lectura de documents amb IA i connector MCP per consultar Ulpiano des de Claude i ChatGPT. Els càlculs, amb els motors d'Ulpiano.",
    url: "https://ulpiano.es/ca/ia",
    siteName: "Ulpiano",
    locale: "ca_ES",
    type: "website",
  },
};

export default function IaPageCa() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Inici", href: "/ca" },
          { name: "Ulpiano IA", href: "/ca/ia" },
        ]}
      />
      <IaClientCa claudeSection={<IaClaudeSection locale="ca" />} />
    </>
  );
}
