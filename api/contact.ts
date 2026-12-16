import {
  validateContactSubmission,
  type ContactFormValues,
} from "../src/lib/contactValidation.js";

/**
 * Vercel serverless endpoint used by the contact form.
 *
 * Delivery uses Resend's HTTPS API through fetch, so no SDK is required.
 * Required environment variables (set in Vercel, never in VITE_*):
 *   RESEND_API_KEY      - API key from https://resend.com/api-keys
 *   CONTACT_FROM_EMAIL  - authenticated sender on a verified domain, e.g.
 *                         "Smotiva Website <website@smotiva.com>"
 */
declare const process: { env: Record<string, string | undefined> };

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const RECIPIENT = "contact@smotiva.com";
const EMAIL_SUBJECT = "New Website Enquiry — Smotiva Digital";

const MAX_BODY_BYTES = 16_000;
const MIN_SUBMISSION_MS = 1_200;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_CLEANUP_SIZE = 500;

type ApiRequest = {
  method?: string;
  headers?: Record<string, string | string[] | undefined>;
  body?: unknown;
  socket?: { remoteAddress?: string };
};

type ApiResponse = {
  status: (code: number) => ApiResponse;
  json: (payload: unknown) => void;
  setHeader: (name: string, value: string) => void;
};

type RateLimitEntry = {
  count: number;
  resetAt: number;
};

/** Best-effort per-instance limiter. Vercel may run several warm instances. */
const rateLimits = new Map<string, RateLimitEntry>();

const getHeader = (req: ApiRequest, name: string): string | undefined => {
  const headers = req.headers ?? {};
  const value = headers[name] ?? headers[name.toLowerCase()];
  return Array.isArray(value) ? value[0] : value;
};

const getClientIp = (req: ApiRequest): string => {
  const forwarded = getHeader(req, "x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return getHeader(req, "x-real-ip") ?? req.socket?.remoteAddress ?? "unknown";
};

const isRateLimited = (ip: string): { limited: boolean; retryAfterSeconds: number } => {
  const now = Date.now();

  if (rateLimits.size > RATE_LIMIT_CLEANUP_SIZE) {
    rateLimits.forEach((entry, key) => {
      if (entry.resetAt <= now) rateLimits.delete(key);
    });
  }

  const existing = rateLimits.get(ip);
  if (!existing || existing.resetAt <= now) {
    rateLimits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { limited: false, retryAfterSeconds: 0 };
  }

  if (existing.count >= RATE_LIMIT_MAX) {
    return {
      limited: true,
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  return { limited: false, retryAfterSeconds: 0 };
};

const parseBody = (body: unknown): Record<string, unknown> | null => {
  if (typeof body === "string") {
    try {
      const parsed: unknown = JSON.parse(body);
      return parsed && typeof parsed === "object" && !Array.isArray(parsed)
        ? (parsed as Record<string, unknown>)
        : null;
    } catch {
      return null;
    }
  }

  return body && typeof body === "object" && !Array.isArray(body)
    ? (body as Record<string, unknown>)
    : null;
};

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const formatField = (value: string): string => value || "Not provided";

const buildEmail = (values: ContactFormValues, submittedAt: Date) => {
  const submitted = submittedAt.toUTCString();
  const lines: [string, string][] = [
    ["Name", formatField(values.name)],
    ["Email", formatField(values.email)],
    ["Phone", formatField(values.phone)],
    ["Company / Organization", formatField(values.company)],
    ["Service", formatField(values.service)],
    ["Subject", formatField(values.subject)],
    ["Message", formatField(values.message)],
    ["Submitted", submitted],
  ];

  const text = lines
    .map(([label, value]) => (label === "Message" ? `${label}:\n${value}` : `${label}: ${value}`))
    .join("\n\n");

  const rows = lines
    .map(([label, value]) => {
      const rendered = label === "Message" ? escapeHtml(value).replace(/\n/g, "<br />") : escapeHtml(value);
      return `<tr><th align="left" style="padding:8px 16px 8px 0;vertical-align:top;">${escapeHtml(label)}</th><td style="padding:8px 0;vertical-align:top;">${rendered}</td></tr>`;
    })
    .join("");

  const html = `<h2>New Website Enquiry — Smotiva Digital</h2><table role="presentation" cellpadding="0" cellspacing="0">${rows}</table>`;

  return { text, html };
};

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    res.status(405).json({ ok: false, error: "Use POST to submit the contact form." });
    return;
  }

  const contentLength = Number(getHeader(req, "content-length") ?? 0);
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    res.status(413).json({ ok: false, error: "Your message is too large. Please shorten it and try again." });
    return;
  }

  const body = parseBody(req.body);
  if (!body) {
    res.status(400).json({ ok: false, error: "Please check the form and try again." });
    return;
  }

  const ip = getClientIp(req);
  const rate = isRateLimited(ip);
  if (rate.limited) {
    res.setHeader("Retry-After", String(rate.retryAfterSeconds));
    res.status(429).json({
      ok: false,
      error: "Too many messages have been sent from this connection. Please try again shortly.",
    });
    return;
  }

  // Hidden field and timing check stop simple automated form fills.
  const honeypot = typeof body.website === "string" ? body.website.trim() : "";
  const startedAt = typeof body.startedAt === "number" ? body.startedAt : Number(body.startedAt);
  const elapsed = Date.now() - startedAt;
  if (honeypot || !Number.isFinite(startedAt) || elapsed < MIN_SUBMISSION_MS || elapsed < 0) {
    res.status(400).json({ ok: false, error: "Your submission could not be processed. Please refresh the page and try again." });
    return;
  }

  const validation = validateContactSubmission(body);
  if (validation.values === undefined) {
    res.status(422).json({
      ok: false,
      error: "Please check the highlighted fields and try again.",
      errors: validation.errors,
    });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  if (!apiKey || !from) {
    console.error(
      "Contact form email is not configured. Set RESEND_API_KEY and CONTACT_FROM_EMAIL in the deployment environment.",
    );
    res.status(503).json({
      ok: false,
      error: "The contact form is not available right now. Please email contact@smotiva.com directly.",
    });
    return;
  }

  const submittedAt = new Date();
  const { text, html } = buildEmail(validation.values, submittedAt);

  let providerResponse: Response;
  try {
    providerResponse = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [RECIPIENT],
        subject: EMAIL_SUBJECT,
        reply_to: validation.values.email,
        text,
        html,
      }),
    });
  } catch (error) {
    console.error("Contact form delivery request failed.", error);
    res.status(502).json({
      ok: false,
      error: "We could not send your message right now. Please try again or email contact@smotiva.com.",
    });
    return;
  }

  if (!providerResponse.ok) {
    let detail = "";
    try {
      const payload: unknown = await providerResponse.json();
      if (payload && typeof payload === "object" && "message" in payload) {
        const message = (payload as { message?: unknown }).message;
        if (typeof message === "string") detail = message.slice(0, 300);
      }
    } catch {
      // Ignore non-JSON provider responses.
    }
    console.error(`Contact form provider error (${providerResponse.status}): ${detail}`);
    res.status(502).json({
      ok: false,
      error: "We could not send your message right now. Please try again or email contact@smotiva.com.",
    });
    return;
  }

  res.status(200).json({ ok: true });
}
