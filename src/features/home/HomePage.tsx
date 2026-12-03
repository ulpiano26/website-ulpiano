import "./home.css";
import { homeContent, type Locale } from "./content";
import MotionProvider from "./motion/MotionProvider";
import HeroSection from "./sections/HeroSection";
import ProblemSection from "./sections/ProblemSection";
import HowSection from "./sections/HowSection";
import VideoSection from "./sections/VideoSection";
import TaxSection from "./sections/TaxSection";
import FilingSection from "./sections/FilingSection";
import ClaudeSection from "./sections/ClaudeSection";
import SecuritySection from "./sections/SecuritySection";
import SegmentsSection from "./sections/SegmentsSection";
import FaqSection from "./sections/FaqSection";
import FinalCta from "./sections/FinalCta";

const SITE = "https://ulpiano.es";

/** Datos estructurados de la home: la aplicación y sus preguntas frecuentes (Organization y WebSite van en el layout). */
function HomeJsonLd({ locale }: { locale: Locale }) {
  const c = homeContent[locale];
  const url = locale === "ca" ? `${SITE}/ca` : SITE;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE}/#software`,
        name: "Ulpiano",
        url,
        applicationCategory: "BusinessApplication",
        applicationSubCategory: locale === "ca" ? "Gestió successòria" : "Gestión sucesoria",
        operatingSystem: "Web",
        inLanguage: locale,
        description: c.schema.appDescription,
        featureList: c.schema.featureList,
        audience: {
          "@type": "BusinessAudience",
          audienceType:
            locale === "ca"
              ? "Despatxos d'advocats, assessories fiscals i notaries"
              : "Despachos de abogados, asesorías fiscales y notarías",
        },
        publisher: { "@id": `${SITE}/#organization` },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#preguntas`,
        inLanguage: locale,
        mainEntity: c.faq.items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

/** Home de Ulpiano (ES y CA comparten estructura y contenido). */
export default function HomePage({ locale }: { locale: Locale }) {
  const content = homeContent[locale];
  return (
    <MotionProvider>
      <HomeJsonLd locale={locale} />
      <HeroSection content={content} />
      <ProblemSection content={content} />
      <HowSection how={content.how} demoHref={content.links.demo} />
      <VideoSection content={content} />
      <TaxSection content={content} />
      <FilingSection content={content} />
      <ClaudeSection content={content} />
      <SecuritySection content={content} />
      <SegmentsSection segments={content.segments} />
      <FaqSection content={content} />
      <FinalCta content={content} />
    </MotionProvider>
  );
}
