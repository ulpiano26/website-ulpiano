/**
 * Known lead origins (events, campaigns). The server decides the label and campaign values,
 * the browser only sends the slug, so nobody can inject arbitrary origins into HubSpot.
 */
export type LeadOrigin = {
  slug: string;
  label: string;
  pagePath: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
};

export const LEAD_ORIGINS: Record<string, LeadOrigin> = {
  "ifema-2026": {
    slug: "ifema-2026",
    label: "IFEMA 2026",
    pagePath: "/ifema",
    utmSource: "ifema",
    utmMedium: "qr",
    utmCampaign: "ifema-2026",
  },
};

export function findLeadOrigin(slug: unknown): LeadOrigin | undefined {
  return typeof slug === "string" ? LEAD_ORIGINS[slug] : undefined;
}

/** Adds the campaign parameters to a page URL when the visitor arrived without them. */
export function withOriginCampaign(sourceUrl: string, origin: LeadOrigin): string {
  try {
    const url = new URL(sourceUrl);
    if (!url.searchParams.get("utm_source")) url.searchParams.set("utm_source", origin.utmSource);
    if (!url.searchParams.get("utm_medium")) url.searchParams.set("utm_medium", origin.utmMedium);
    if (!url.searchParams.get("utm_campaign")) url.searchParams.set("utm_campaign", origin.utmCampaign);
    return url.toString();
  } catch {
    return `https://ulpiano.es${origin.pagePath}?utm_source=${origin.utmSource}&utm_medium=${origin.utmMedium}&utm_campaign=${origin.utmCampaign}`;
  }
}
