import { validateEmail } from "@/lib/leads";
import { IFEMA_FIELD_MAX_LENGTH, IFEMA_LEAD_ORIGIN_SLUG } from "../content";
import type {
  IfemaLeadFieldErrors,
  IfemaLeadFieldName,
  IfemaLeadFormValues,
  IfemaLeadSubmitStatus,
} from "../types";

/** Order in which the fields appear in the form, used to focus the first invalid one. */
export const IFEMA_FIELD_ORDER: readonly IfemaLeadFieldName[] = [
  "fullName",
  "company",
  "email",
  "phone",
];

const MINIMUM_PHONE_DIGITS = 6;
const MAXIMUM_PHONE_LENGTH = 30;
const REQUEST_TIMEOUT_MILLISECONDS = 15_000;

/** Client-side validation. Phone is optional, the other fields are required. */
export function validateIfemaLeadForm(values: IfemaLeadFormValues): IfemaLeadFieldErrors {
  const errors: IfemaLeadFieldErrors = {};

  for (const fieldName of IFEMA_FIELD_ORDER) {
    const trimmedValue = values[fieldName].trim();

    if (fieldName === "phone") {
      if (trimmedValue.length === 0) continue;
      const digitCount = trimmedValue.replace(/\D/g, "").length;
      if (digitCount < MINIMUM_PHONE_DIGITS || trimmedValue.length > MAXIMUM_PHONE_LENGTH) {
        errors.phone = "invalidPhone";
      }
      continue;
    }

    if (trimmedValue.length === 0) {
      errors[fieldName] = "required";
    } else if (trimmedValue.length > IFEMA_FIELD_MAX_LENGTH) {
      errors[fieldName] = "tooLong";
    } else if (fieldName === "email" && !validateEmail(trimmedValue)) {
      errors[fieldName] = "invalidEmail";
    }
  }

  return errors;
}

/**
 * Sends the lead to the existing HubSpot route (/api/demo-request) marked with the IFEMA origin.
 * Never throws: the caller only receives a coarse status.
 */
export async function submitIfemaLead(values: IfemaLeadFormValues): Promise<IfemaLeadSubmitStatus> {
  try {
    const response = await fetch("/api/demo-request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MILLISECONDS),
      body: JSON.stringify({
        name: values.fullName.trim(),
        company: values.company.trim(),
        email: values.email.trim(),
        phone: values.phone.trim() || undefined,
        origin: IFEMA_LEAD_ORIGIN_SLUG,
        consentProcessing: true,
        consentMarketing: false,
        locale: "es",
        formId: "demo",
        sourceUrl: window.location.href,
      }),
    });

    if (response.status === 201) return "success";
    if (response.status === 400 || response.status === 422) return "invalid";
    if (response.status === 429) return "rateLimited";
    return "failed";
  } catch {
    return "failed";
  }
}
