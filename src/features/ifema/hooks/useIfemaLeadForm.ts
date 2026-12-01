"use client";

import { useRef, useState, type FormEvent } from "react";
import { IFEMA_FIELD_ORDER, submitIfemaLead, validateIfemaLeadForm } from "../services/ifemaLeadService";
import type {
  IfemaLeadFieldErrors,
  IfemaLeadFieldName,
  IfemaLeadFormValues,
  IfemaLeadSubmitFeedback,
} from "../types";

const INITIAL_VALUES: IfemaLeadFormValues = { fullName: "", company: "", email: "", phone: "" };

export const IFEMA_FIELD_INPUT_ID: Record<IfemaLeadFieldName, string> = {
  fullName: "ifema-name",
  company: "ifema-company",
  email: "ifema-email",
  phone: "ifema-phone",
};

export const IFEMA_CONSENT_INPUT_ID = "consent-processing-demo";

function pushDataLayerEvent(event: Record<string, unknown>) {
  (window as Window & { dataLayer?: Record<string, unknown>[] }).dataLayer?.push(event);
}

export function useIfemaLeadForm() {
  const [values, setValues] = useState<IfemaLeadFormValues>(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState<IfemaLeadFieldErrors>({});
  const [consentProcessing, setConsentProcessing] = useState(false);
  const [consentError, setConsentError] = useState(false);
  const [honeypotValue, setHoneypotValue] = useState("");
  const [feedback, setFeedback] = useState<IfemaLeadSubmitFeedback>("none");
  const [isSending, setIsSending] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  // A ref (not state) so two very fast taps cannot both pass the guard before a re-render.
  const isSubmittingRef = useRef(false);
  const hasStartedRef = useRef(false);

  function handleFormStarted() {
    if (hasStartedRef.current) return;
    hasStartedRef.current = true;
    pushDataLayerEvent({ event: "ifema_form_started" });
  }

  function handleValueChange(fieldName: IfemaLeadFieldName, value: string) {
    setValues((previous) => ({ ...previous, [fieldName]: value }));
    if (fieldErrors[fieldName]) {
      setFieldErrors((previous) => ({ ...previous, [fieldName]: undefined }));
    }
  }

  function handleConsentChange(value: boolean) {
    setConsentProcessing(value);
    if (value) setConsentError(false);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmittingRef.current) return;

    // Honeypot: real people never see this field. Pretend it worked and send nothing.
    if (honeypotValue.trim() !== "") {
      setIsSubmitted(true);
      return;
    }

    const validationErrors = validateIfemaLeadForm(values);
    const firstInvalidField = IFEMA_FIELD_ORDER.find((fieldName) => validationErrors[fieldName]);
    const isConsentMissing = !consentProcessing;

    setFieldErrors(validationErrors);
    setConsentError(isConsentMissing);
    setFeedback("none");

    if (firstInvalidField || isConsentMissing) {
      const elementId = firstInvalidField ? IFEMA_FIELD_INPUT_ID[firstInvalidField] : IFEMA_CONSENT_INPUT_ID;
      document.getElementById(elementId)?.focus();
      return;
    }

    isSubmittingRef.current = true;
    setIsSending(true);

    try {
      const status = await submitIfemaLead(values);

      if (status === "success") {
        setValues(INITIAL_VALUES);
        setIsSubmitted(true);
        // No personal data goes to analytics.
        pushDataLayerEvent({ event: "ifema_form_submitted" });
        pushDataLayerEvent({ event: "generate_lead", lead_type: "ifema", currency: "EUR" });
        return;
      }

      setFeedback(status);
      pushDataLayerEvent({ event: "form_error", form_name: "ifema", error_type: status });
    } finally {
      isSubmittingRef.current = false;
      setIsSending(false);
    }
  }

  return {
    values,
    fieldErrors,
    consentProcessing,
    consentError,
    honeypotValue,
    feedback,
    isSending,
    isSubmitted,
    setHoneypotValue,
    handleFormStarted,
    handleValueChange,
    handleConsentChange,
    handleSubmit,
  };
}
