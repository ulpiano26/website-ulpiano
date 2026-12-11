import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { CrossLink } from "@/components/CrossLink";
import { FiscalitatClientCa } from "./FiscalitatClientCa";

export const metadata: Metadata = {
  title: "Fiscalitat successòria i models ISD",
  description:
    "Càlcul de l’ISD a Catalunya, Madrid, Castella-la Manxa, Andalusia i règim estatal. Consulta quins documents es preparen a cada territori.",
  alternates: {
    canonical: "https://ulpiano.es/ca/solucions/fiscalitat-successoria",
    languages: {
      es: "https://ulpiano.es/soluciones/fiscalidad-sucesoria",
      ca: "https://ulpiano.es/ca/solucions/fiscalitat-successoria",
      "x-default": "https://ulpiano.es/soluciones/fiscalidad-sucesoria",
    },
  },
  openGraph: {
    url: "https://ulpiano.es/ca/solucions/fiscalitat-successoria",
    images: [{ url: "https://ulpiano.es/opengraph-image", width: 1200, height: 630, alt: "Ulpiano" }],
  },

};

export default function FiscalitatSuccessoriaPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Inici", href: "/ca" },
          { name: "Solucions", href: "/ca/solucions" },
          { name: "Fiscalitat successòria", href: "/ca/solucions/fiscalitat-successoria" },
        ]}
      />
      
      <FiscalitatClientCa />

      <CrossLink
        href="/ca/models"
        label="Guia completa de models fiscals successoris"
        description="Vols entendre què és el Model 650, 651, 660 i quan es presenta cadascun?"
      />
    </>
  );
}
