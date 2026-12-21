import { ChevronDown, Clock, ShieldCheck } from "lucide-react";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Button } from "../../../../components/ui/button";
import {
  CONTACT_SERVICES,
  CONTACT_SUBJECTS,
  validateContactSubmission,
  type ContactField,
  type ContactFormErrors,
} from "../../../../lib/contactValidation";

const inputClass =
  "mt-[25px] block h-[56px] w-full rounded-full border border-[#1f1f1f] bg-transparent px-6 font-general text-base font-normal leading-7 text-ink placeholder:text-ink/60 focus:outline-none focus:ring-2 focus:ring-brand/40 aria-invalid:border-coral";

const labelClass =
  "block font-general text-base font-normal leading-[27px] text-ink lg:text-[18px]";

const cards = [
  {
    title: "Our Response",
    icon: Clock,
    body: "We understand the importance of timely responses, and our team is committed to addressing your inquiries promptly. Whether you have a specific project in mind, need advice on digital strategies, or want to explore partnership opportunities, we are here to assist you at every step.",
  },
  {
    title: "Privacy Assurance",
    icon: ShieldCheck,
    body: "At Smotiva, we prioritize your privacy and protect your personal information in compliance with data protection regulations. Rest assured that your details will only be used for the purpose of addressing your inquiries and will not be shared with third parties without your consent",
  },
];

const DELIVERY_ERROR =
  "We could not send your message right now. Please try again or email contact@smotiva.com.";

type FormStatus =
  | { state: "idle" | "submitting"; message?: undefined }
  | { state: "success" | "error"; message: string };

const FieldError = ({ id, message }: { id: string; message?: string }): JSX.Element | null =>
  message ? (
    <p id={`${id}-error`} className="mt-2 font-general text-sm leading-6 text-coral">
      {message}
    </p>
  ) : null;

const SelectField = ({
  id,
  label,
  placeholder,
  options,
  error,
  onChange,
}: {
  id: ContactField;
  label: string;
  placeholder: string;
  options: readonly string[];
  error?: string;
  onChange: (event: ChangeEvent<HTMLSelectElement>) => void;
}): JSX.Element => (
  <div>
    <label className={labelClass} htmlFor={id}>
      {label}
    </label>
    <div className="relative">
      <select
        id={id}
        name={id}
        defaultValue=""
        onChange={onChange}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${inputClass} appearance-none pr-12`}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-6 top-1/2 mt-1 h-5 w-5 -translate-y-1/2 text-ink"
        aria-hidden="true"
      />
    </div>
    <FieldError id={id} message={error} />
  </div>
);

const readFieldErrors = (payload: unknown): ContactFormErrors | null => {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) return null;
  const errors = (payload as { errors?: unknown }).errors;
  if (!errors || typeof errors !== "object" || Array.isArray(errors)) return null;

  const result: ContactFormErrors = {};
  const contactFields: ContactField[] = [
    "name",
    "email",
    "phone",
    "service",
    "company",
    "subject",
    "message",
  ];
  contactFields.forEach((field) => {
    const value = (errors as Record<string, unknown>)[field];
    if (typeof value === "string") result[field] = value;
  });
  return Object.keys(result).length > 0 ? result : null;
};

export const ContactFormSection = (): JSX.Element => {
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<FormStatus>({ state: "idle" });
  const startedAtRef = useRef(Date.now());
  const idempotencyKeyRef = useRef(crypto.randomUUID());
  const submittingRef = useRef(false);

  const clearFieldError = (field: ContactField) => {
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
    if (status.state === "error") setStatus({ state: "idle" });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submittingRef.current) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const rawSubmission = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      service: formData.get("service"),
      company: formData.get("company"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    };
    const validation = validateContactSubmission(rawSubmission);
    if (validation.values === undefined) {
      setErrors(validation.errors);
      setStatus({ state: "idle" });
      const firstField = Object.keys(validation.errors)[0];
      if (firstField) {
        window.setTimeout(() => document.getElementById(firstField)?.focus(), 0);
      }
      return;
    }

    const honeypot = formData.get("website");
    submittingRef.current = true;
    setErrors({});
    setStatus({ state: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...validation.values,
          website: typeof honeypot === "string" ? honeypot : "",
          startedAt: startedAtRef.current,
          idempotencyKey: idempotencyKeyRef.current,
        }),
      });

      let payload: unknown = null;
      try {
        payload = await response.json();
      } catch {
        payload = null;
      }

      const ok =
        response.ok &&
        Boolean(payload) &&
        typeof payload === "object" &&
        !Array.isArray(payload) &&
        (payload as { ok?: unknown }).ok === true;

      if (!ok) {
        const fieldErrors = readFieldErrors(payload);
        if (fieldErrors) {
          setErrors(fieldErrors);
          const firstField = Object.keys(fieldErrors)[0];
          if (firstField) {
            window.setTimeout(() => document.getElementById(firstField)?.focus(), 0);
          }
        }
        const message =
          payload &&
          typeof payload === "object" &&
          !Array.isArray(payload) &&
          typeof (payload as { error?: unknown }).error === "string"
            ? (payload as { error: string }).error
            : DELIVERY_ERROR;
        setStatus({ state: "error", message });
        return;
      }

      form.reset();
      startedAtRef.current = Date.now();
      idempotencyKeyRef.current = crypto.randomUUID();
      setStatus({
        state: "success",
        message: "Thank you for contacting Smotiva. Your message has been received successfully. Our team will review your enquiry and get back to you shortly.",
      });
    } catch {
      setStatus({ state: "error", message: DELIVERY_ERROR });
    } finally {
      submittingRef.current = false;
    }
  };

  const isSubmitting = status.state === "submitting";

  return (
    <section className="flex w-full justify-center bg-cream px-5 md:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-[1120px] pt-16 md:pt-20">
        <div className="text-center">
          <h2 className="font-lufga text-xl font-semibold leading-9 text-ink lg:text-[24px]">
            Online Inquiry Form
          </h2>
          <p className="mt-[14px] font-general text-base font-normal leading-[27px] text-ink lg:text-[18px]">
            Please fill in the following details, and we&apos;ll get back to you
            within 24 hours.
          </p>
        </div>

        <form
          id="inquiry-form"
          className="relative mt-[50px] rounded-[20px] p-6 ring-1 ring-inset ring-[#1f1f1f] md:p-10 lg:p-20"
          onSubmit={handleSubmit}
          noValidate
        >
          {/* Honeypot: hidden from people and assistive technology, filled only by bots. */}
          <div
            aria-hidden="true"
            className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
          >
            <label htmlFor="website">Website</label>
            <input
              id="website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div className="grid gap-[50px] md:grid-cols-3">
            <div>
              <label className={labelClass} htmlFor="name">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your Name"
                className={inputClass}
                autoComplete="name"
                required
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? "name-error" : undefined}
                onChange={() => clearFieldError("name")}
              />
              <FieldError id="name" message={errors.name} />
            </div>
            <div>
              <label className={labelClass} htmlFor="email">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your Email"
                className={inputClass}
                autoComplete="email"
                required
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? "email-error" : undefined}
                onChange={() => clearFieldError("email")}
              />
              <FieldError id="email" message={errors.email} />
            </div>
            <div>
              <label className={labelClass} htmlFor="phone">
                Phone Number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Enter your Phone Number"
                className={inputClass}
                autoComplete="tel"
                aria-invalid={errors.phone ? true : undefined}
                aria-describedby={errors.phone ? "phone-error" : undefined}
                onChange={() => clearFieldError("phone")}
              />
              <FieldError id="phone" message={errors.phone} />
            </div>
            <SelectField
              id="service"
              label="Select Service"
              placeholder="Select your Service"
              options={CONTACT_SERVICES}
              error={errors.service}
              onChange={() => clearFieldError("service")}
            />
            <div>
              <label className={labelClass} htmlFor="company">
                Company / Organization Name
              </label>
              <input
                id="company"
                name="company"
                type="text"
                placeholder="Enter Name"
                className={inputClass}
                autoComplete="organization"
                aria-invalid={errors.company ? true : undefined}
                aria-describedby={errors.company ? "company-error" : undefined}
                onChange={() => clearFieldError("company")}
              />
              <FieldError id="company" message={errors.company} />
            </div>
            <SelectField
              id="subject"
              label="Subject"
              placeholder="Select your Subject"
              options={CONTACT_SUBJECTS}
              error={errors.subject}
              onChange={() => clearFieldError("subject")}
            />
          </div>

          <div className="mt-[50px]">
            <label className={labelClass} htmlFor="message">
              Tell us about your business and what you&apos;d like to achieve
            </label>
            <textarea
              id="message"
              name="message"
              placeholder="Enter your Message"
              className="mt-[14px] block h-[153px] w-full rounded-[20px] border border-[#1f1f1f] bg-transparent px-6 py-5 font-general text-base font-normal leading-7 text-ink placeholder:text-ink/60 focus:outline-none focus:ring-2 focus:ring-brand/40 aria-invalid:border-coral"
              required
              aria-invalid={errors.message ? true : undefined}
              aria-describedby={errors.message ? "message-error" : undefined}
              onChange={() => clearFieldError("message")}
            />
            <FieldError id="message" message={errors.message} />
          </div>
        </form>

        <div className="mt-[50px] flex flex-col items-center justify-center">
          <Button
            form="inquiry-form"
            type="submit"
            loading={isSubmitting}
            loadingLabel="Sending..."
            disabled={isSubmitting}
          >
            Send My Enquiry
          </Button>
          {status.state === "success" ? (
            <p
              role="status"
              aria-live="polite"
              className="mt-5 max-w-[560px] text-center font-general text-base font-normal leading-7 text-ink"
            >
              {status.message}
            </p>
          ) : null}
          {status.state === "error" ? (
            <p
              role="alert"
              className="mt-5 max-w-[560px] text-center font-general text-base font-normal leading-7 text-coral"
            >
              {status.message}
            </p>
          ) : null}
        </div>

        <div className="mt-[50px] grid gap-[50px] md:grid-cols-2">
          {cards.map((card) => (
            <article
              key={card.title}
              className="rounded-[20px] p-6 ring-1 ring-inset ring-[#1f1f1f] md:p-10 lg:p-[50px]"
            >
              <div className="flex min-h-[74px] items-center gap-5">
                <span className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#ff9d9d] to-coral text-white">
                  <card.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="font-lufga text-xl font-semibold leading-9 text-ink lg:text-[24px]">
                  {card.title}
                </h3>
              </div>
              <p className="mt-6 max-w-[435px] font-general text-base font-normal leading-[27px] text-ink lg:text-[18px]">
                {card.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
