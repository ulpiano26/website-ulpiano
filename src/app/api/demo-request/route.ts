import { NextRequest, NextResponse } from "next/server";
import { validateEmail } from "@/lib/leads";
import { DEMO_MESSAGE_MAX_LENGTH, isValidDemoPhone } from "@/lib/demo-request";
import { buildEvidenceRecord, rejectIfNoConsent } from "@/lib/legal/evidence";
import { deliverLead, undeliveredResponse } from "@/lib/leads/deliver";
import { findLeadOrigin, withOriginCampaign } from "@/lib/leads/origins";

export const runtime = "nodejs";
export const preferredRegion = "fra1";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const consent = rejectIfNoConsent(body);
    if (consent instanceof NextResponse) return consent;
    if (consent.formId !== "demo") {
      return NextResponse.json(
        { error: "formId no válido para este endpoint", code: "INVALID_FORM_ID" },
        { status: 400 },
      );
    }

    const { name, email, company } = body;

    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json(
        { error: "Nombre requerido (mínimo 2 caracteres)" },
        { status: 400 },
      );
    }

    if (!email || !validateEmail(email)) {
      return NextResponse.json(
        { error: "Email profesional válido requerido" },
        { status: 400 },
      );
    }

    if (!company || typeof company !== "string" || company.trim().length < 2) {
      return NextResponse.json(
        { error: "Nombre del despacho requerido" },
        { status: 400 },
      );
    }

    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    if (phone && !isValidDemoPhone(phone)) {
      return NextResponse.json({ error: "Teléfono no válido" }, { status: 400 });
    }

    const message = typeof body.message === "string" ? body.message.trim() : "";
    if (message.length > DEMO_MESSAGE_MAX_LENGTH) {
      return NextResponse.json({ error: "El comentario es demasiado largo" }, { status: 400 });
    }

    const leadOrigin = findLeadOrigin(body.origin);
    if (body.origin !== undefined && !leadOrigin) {
      return NextResponse.json({ error: "Origen no válido" }, { status: 400 });
    }

    const payload: Record<string, string> = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      company: company.trim(),
      source: leadOrigin ? leadOrigin.slug : "demo-request",
    };
    if (phone) payload.phone = phone;
    if (message) payload.message = message;

    if (leadOrigin) {
      // The origin always travels in the core fields too (message, page URL and page name),
      // so the lead can be filtered even if the HubSpot form lacks the optional properties.
      consent.sourceUrl = withOriginCampaign(
        consent.sourceUrl || `https://ulpiano.es${leadOrigin.pagePath}`,
        leadOrigin,
      );
      consent.campaign = {
        utm_source: consent.campaign.utm_source || leadOrigin.utmSource,
        utm_medium: consent.campaign.utm_medium || leadOrigin.utmMedium,
        utm_campaign: consent.campaign.utm_campaign || leadOrigin.utmCampaign,
      };
      payload.origin_slug = leadOrigin.slug;
      payload.origin_label = leadOrigin.label;
      payload.message = message
        ? `Origen: ${leadOrigin.label}${phone ? ` · Teléfono: ${phone}` : ""} · ${message}`
        : `Origen: ${leadOrigin.label}${phone ? ` · Teléfono: ${phone}` : ""}`;
    }

    const record = buildEvidenceRecord(request, consent, payload);
    const outcome = await deliverLead(record, request.headers.get("cookie"));
    const failed = undeliveredResponse(outcome);
    if (failed) return failed;

    return NextResponse.json({ ok: true, submission_id: record.submission_id }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 });
  }
}
