/**
 * Contact-form rules shared by the browser form and the serverless endpoint.
 * Keeping one validator avoids the client and server accepting different data.
 */
export const CONTACT_SERVICES = [
  "Brand Strategy",
  "Brand Identity & Design",
  "Website Design & Development",
  "Content Creation",
  "Content & Brand Communication",
] as const;

export const CONTACT_SUBJECTS = [
  "General Inquiry",
  "Project Request",
  "Collaboration",
  "Support",
] as const;

export type ContactField =
  | "name"
  | "email"
  | "phone"
  | "service"
  | "company"
  | "subject"
  | "message";

export type ContactFormValues = {
  name: string;
  email: string;
  phone: string;
  service: string;
  company: string;
  subject: string;
  message: string;
};

export type ContactFormErrors = Partial<Record<ContactField, string>>;

export type ContactValidationResult =
  | { values: ContactFormValues; errors: Record<string, never> }
  | { values?: undefined; errors: ContactFormErrors };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[0-9+()\-.\s]{7,40}$/;
const CONTROL_CHARACTERS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

/** Trim, normalise line endings and strip control characters. */
export const cleanContactText = (value: unknown, multiline = false): string => {
  if (typeof value !== "string") return "";
  const text = value.replace(/\r\n?/g, "\n").replace(CONTROL_CHARACTERS, "");
  return multiline ? text.trim() : text.replace(/[\r\n\t]+/g, " ").replace(/\s{2,}/g, " ").trim();
};

export const emptyContactValues = (): ContactFormValues => ({
  name: "",
  email: "",
  phone: "",
  service: "",
  company: "",
  subject: "",
  message: "",
});

export const validateContactSubmission = (input: unknown): ContactValidationResult => {
  const record =
    input && typeof input === "object" && !Array.isArray(input)
      ? (input as Record<string, unknown>)
      : {};

  const values: ContactFormValues = {
    name: cleanContactText(record.name),
    email: cleanContactText(record.email),
    phone: cleanContactText(record.phone),
    service: cleanContactText(record.service),
    company: cleanContactText(record.company),
    subject: cleanContactText(record.subject),
    message: cleanContactText(record.message, true),
  };

  const errors: ContactFormErrors = {};

  if (!values.name) {
    errors.name = "Please enter your name.";
  } else if (values.name.length < 2 || values.name.length > 100) {
    errors.name = "Please enter a name between 2 and 100 characters.";
  }

  if (!values.email) {
    errors.email = "Please enter your email address.";
  } else if (values.email.length > 254 || !EMAIL_PATTERN.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (values.phone && !PHONE_PATTERN.test(values.phone)) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (values.company.length > 120) {
    errors.company = "Company name must be 120 characters or fewer.";
  }

  if (
    values.service &&
    !CONTACT_SERVICES.includes(values.service as (typeof CONTACT_SERVICES)[number])
  ) {
    errors.service = "Please select a service from the list.";
  }

  if (
    values.subject &&
    !CONTACT_SUBJECTS.includes(values.subject as (typeof CONTACT_SUBJECTS)[number])
  ) {
    errors.subject = "Please select a subject from the list.";
  }

  if (!values.message) {
    errors.message = "Please tell us about your project or question.";
  } else if (values.message.length < 10) {
    errors.message = "Please enter at least 10 characters.";
  } else if (values.message.length > 5000) {
    errors.message = "Message must be 5,000 characters or fewer.";
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  return { values, errors: {} };
};
