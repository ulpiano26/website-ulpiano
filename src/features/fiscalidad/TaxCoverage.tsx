import Link from "next/link";
import { homeContent, type Locale } from "@/features/home/content";

export default function TaxCoverage({ locale }: { locale: Locale }) {
  const { tax, filing } = homeContent[locale];
  const es = locale === "es";
  return (
    <section className="border-b border-slate-200 bg-white py-16">
      <div className="container space-y-5">
        <h2 className="h2">{es ? "Cobertura fiscal por territorio" : "Cobertura fiscal per territori"}</h2>
        <p>{filing.lead}</p>
        <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tax.regimes.map(({ name, body }) => {
            const region = filing.regions.find((item) => item.name === name);
            return (
              <div key={name} className="card space-y-2">
                <dt className="font-semibold">{name}</dt>
                <dd><strong>{es ? "Cálculo" : "Càlcul"}</strong> · {body}</dd>
                {region && <dd><strong>{es ? "Documentos" : "Documents"}</strong> · {region.body} {region.status && <span>({region.status})</span>}</dd>}
                {region?.href && <dd><Link className="underline" href={region.href}>{es ? "Guía fiscal de Andalucía" : "Guia fiscal d’Andalusia"}</Link></dd>}
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
