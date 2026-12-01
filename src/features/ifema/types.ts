export type IfemaLeadFormValues = {
  fullName: string;
  company: string;
  email: string;
  phone: string;
};

export type IfemaLeadFieldName = keyof IfemaLeadFormValues;

export type IfemaLeadFieldErrorCode = "required" | "invalidEmail" | "invalidPhone" | "tooLong";

export type IfemaLeadFieldErrors = Partial<Record<IfemaLeadFieldName, IfemaLeadFieldErrorCode>>;

export type IfemaLeadSubmitStatus = "success" | "invalid" | "rateLimited" | "failed";

export type IfemaLeadSubmitFeedback = "none" | "invalid" | "rateLimited" | "failed";
