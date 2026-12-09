import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import EscenariosGuide from "@/features/guia-escenarios/EscenariosGuide";
import { GUIDE_PATH, guideContent } from "@/features/guia-escenarios/content";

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
    images: [
      {
        url: `https://ulpiano.es${c.video.poster}`,
        width: 1280,
        height: 720,
        alt: c.title,
      },
    ],
    title: c.metaTitle,
    description: c.metaDescription,
    url: URL_CA,
    siteName: "Ulpiano",
    locale: "ca_ES",
    type: "article",
  },
};

export default function GuiaEscenarisSuccessorisPageCa() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: c.breadcrumb.home, href: "/ca" },
          { name: c.breadcrumb.solutions, href: "/ca/solucions/planificacio-successoria" },
          { name: c.breadcrumb.page, href: GUIDE_PATH.ca },
        ]}
      />
      <EscenariosGuide locale="ca" />
    </>
  );
}
