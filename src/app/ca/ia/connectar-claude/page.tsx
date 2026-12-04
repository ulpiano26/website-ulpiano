import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import ConectarClaudeGuide from "@/features/conectar-claude/ConectarClaudeGuide";
import { GUIDE_PATH, guideContent } from "@/features/conectar-claude/content";

const c = guideContent.ca;
const URL_ES = `https://ulpiano.es${GUIDE_PATH.es}`;
const URL_CA = `https://ulpiano.es${GUIDE_PATH.ca}`;

export const metadata: Metadata = {
  title: c.metaTitle,
  description: c.metaDescription,
  alternates: {
    canonical: URL_CA,
    languages: { es: URL_ES, ca: URL_CA, "x-default": URL_ES },
  },
  openGraph: {
    images: [{ url: "https://ulpiano.es/opengraph-image", width: 1200, height: 630, alt: "Ulpiano" }],
    title: c.metaTitle,
    description: c.metaDescription,
    url: URL_CA,
    siteName: "Ulpiano",
    locale: "ca_ES",
    type: "article",
  },
};

export default function ConnectarClaudePageCa() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: c.breadcrumb.home, href: "/ca" },
          { name: c.breadcrumb.ia, href: "/ca/ia" },
          { name: c.breadcrumb.page, href: GUIDE_PATH.ca },
        ]}
      />
      <ConectarClaudeGuide locale="ca" />
    </>
  );
}
