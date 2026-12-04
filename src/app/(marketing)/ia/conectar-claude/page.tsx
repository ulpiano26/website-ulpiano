import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import ConectarClaudeGuide from "@/features/conectar-claude/ConectarClaudeGuide";
import { GUIDE_PATH, guideContent } from "@/features/conectar-claude/content";

const c = guideContent.es;
const URL_ES = `https://ulpiano.es${GUIDE_PATH.es}`;
const URL_CA = `https://ulpiano.es${GUIDE_PATH.ca}`;

export const metadata: Metadata = {
  title: c.metaTitle,
  description: c.metaDescription,
  alternates: {
    canonical: URL_ES,
    languages: { es: URL_ES, ca: URL_CA, "x-default": URL_ES },
  },
  openGraph: {
    images: [{ url: "https://ulpiano.es/opengraph-image", width: 1200, height: 630, alt: "Ulpiano" }],
    title: c.metaTitle,
    description: c.metaDescription,
    url: URL_ES,
    siteName: "Ulpiano",
    locale: "es_ES",
    type: "article",
  },
};

export default function ConectarClaudePage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: c.breadcrumb.home, href: "/" },
          { name: c.breadcrumb.ia, href: "/ia" },
          { name: c.breadcrumb.page, href: GUIDE_PATH.es },
        ]}
      />
      <ConectarClaudeGuide locale="es" />
    </>
  );
}
