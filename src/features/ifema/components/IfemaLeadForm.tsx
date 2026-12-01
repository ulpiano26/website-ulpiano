"use client";

import ConsentCheckbox from "@/components/forms/ConsentCheckbox";
import { IFEMA_CONTENT, IFEMA_FIELD_MAX_LENGTH } from "../content";
import { IFEMA_FIELD_INPUT_ID, useIfemaLeadForm } from "../hooks/useIfemaLeadForm";
import type { IfemaLeadFieldName } from "../types";
import IfemaThanks from "./IfemaThanks";

type FieldConfig = {
  fieldName: IfemaLeadFieldName;
  type: "text" | "email" | "tel";
  autoComplete: string;
  inputMode?: "email" | "tel" | "text";
};

const FIELD_CONFIGS: readonly FieldConfig[] = [
  { fieldName: "fullName", type: "text", autoComplete: "name" },
  { fieldName: "company", type: "text", autoComplete: "organization" },
  { fieldName: "email", type: "email", autoComplete: "email", inputMode: "email" },
  { fieldName: "phone", type: "tel", autoComplete: "tel", inputMode: "tel" },
];

// 16px text avoids the automatic zoom iOS applies to smaller inputs.
const INPUT_CLASS_NAME =
  "w-full px-4 py-3.5 bg-slate-50 border rounded-xl text-base text-ink placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all";
const INPUT_VALID_CLASS_NAME = "border-slate-200 focus:ring-emerald-500/20 focus:border-emerald-500";
const INPUT_INVALID_CLASS_NAME = "border-red-400 focus:ring-red-500/20 focus:border-red-500";

export default function IfemaLeadForm() {
  const form = useIfemaLeadForm();
  const content = IFEMA_CONTENT;

  if (form.isSubmitted) return <IfemaThanks />;

  function getErrorMessage(fieldName: IfemaLeadFieldName): string | undefined {
    const errorCode = form.fieldErrors[fieldName];
    if (!errorCode) return undefined;
    if (errorCode === "required") return content.fieldErrors.required[fieldName];
    return content.fieldErrors[errorCode];
  }

  const feedbackMessage = form.feedback === "none" ? "" : content.feedback[form.feedback];

  return (
    <>
      <form onSubmit={form.handleSubmit} noValidate aria-busy={form.isSending} className="flex flex-col gap-4">
        {FIELD_CONFIGS.map((field) => {
          const inputId = IFEMA_FIELD_INPUT_ID[field.fieldName];
          const errorId = `${inputId}-error`;
          const errorMessage = getErrorMessage(field.fieldName);
          const fieldContent = content.fields[field.fieldName];

          return (
            <div key={field.fieldName}>
              <label htmlFor={inputId} className="block text-sm font-semibold text-ink mb-1.5">
                {fieldContent.label}
              </label>
              <input
                id={inputId}
                name={inputId}
                type={field.type}
                inputMode={field.inputMode}
                autoComplete={field.autoComplete}
                value={form.values[field.fieldName]}
                onChange={(event) => form.handleValueChange(field.fieldName, event.target.value)}
                onFocus={field.fieldName === "fullName" ? form.handleFormStarted : undefined}
                placeholder={fieldContent.placeholder}
                maxLength={IFEMA_FIELD_MAX_LENGTH}
                required={field.fieldName !== "phone"}
                aria-invalid={errorMessage ? "true" : "false"}
                aria-describedby={errorMessage ? errorId : undefined}
                className={`${INPUT_CLASS_NAME} ${errorMessage ? INPUT_INVALID_CLASS_NAME : INPUT_VALID_CLASS_NAME}`}
              />
              {errorMessage && (
                <p id={errorId} role="alert" className="text-[13px] text-red-700 mt-1.5">
                  {errorMessage}
                </p>
              )}
            </div>
          );
        })}

        {/* Honeypot: hidden from people, bots tend to fill it. */}
        <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}>
          <label htmlFor="ifema-website">Website</label>
          <input
            id="ifema-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.honeypotValue}
            onChange={(event) => form.setHoneypotValue(event.target.value)}
          />
        </div>

        <ConsentCheckbox
          locale="es"
          formId="demo"
          consentProcessing={form.consentProcessing}
          consentMarketing={false}
          onProcessingChange={form.handleConsentChange}
          onMarketingChange={() => undefined}
          processingError={form.consentError}
        />

        {feedbackMessage && (
          <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            {feedbackMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={form.isSending}
          className="btn-primary w-full py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {form.isSending ? content.sending : content.submit}
        </button>
      </form>
    </>
  );
}
