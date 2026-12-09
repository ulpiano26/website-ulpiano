import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import EscenariosGuide from "@/features/guia-escenarios/EscenariosGuide";
import { GUIDE_PATH, guideContent } from "@/features/guia-escenarios/content";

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
    url: URL_ES,
    siteName: "Ulpiano",
    locale: "es_ES",
    type: "article",
  },
};

export default function GuiaEscenariosSucesoriosPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: c.breadcrumb.home, href: "/" },
          { name: c.breadcrumb.solutions, href: "/soluciones/planificacion-sucesoria" },
          { name: c.breadcrumb.page, href: GUIDE_PATH.es },
        ]}
      />
      <EscenariosGuide locale="es" />
    </>
  );
}
