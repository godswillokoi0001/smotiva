import {
  validateContactSubmission,
  type ContactFormValues,
} from "../src/lib/contactValidation.js";

/**
 * Vercel serverless endpoint for the Smotiva contact form.
 *
 * Workflow: validate -> store (Supabase, when configured) -> email
 * contact@smotiva.com -> optional visitor acknowledgement -> success.
 * Success is only returned after the internal notification is accepted by
 * the email provider; a failed acknowledgement never fails the enquiry.
 *
 * Email provider (first fully configured wins, or force with
 * CONTACT_EMAIL_PROVIDER=graph|brevo|resend):
 *   Microsoft Graph: MS_GRAPH_TENANT_ID, MS_GRAPH_CLIENT_ID,
 *     MS_GRAPH_CLIENT_SECRET, optional MS_GRAPH_SENDER (default
 *     contact@smotiva.com). App needs Mail.Send application permission
 *     with admin consent, ideally scoped by an application access policy.
 *   Brevo: BREVO_API_KEY, CONTACT_FROM_EMAIL (verified sender).
 *   Resend (legacy): RESEND_API_KEY, CONTACT_FROM_EMAIL.
 * Storage (optional but required for the full workflow):
 *   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY and the contact_submissions
 *   table from supabase/migrations/. Without these the enquiry is still
 *   emailed and the response reports stored:false.
 * Optional: CONTACT_SEND_ACK=false disables the visitor acknowledgement.
 * No secret may ever use a VITE_ prefix.
 */
declare const process: { env: Record<string, string | undefined> };

const RECIPIENT = "contact@smotiva.com";
const MAX_BODY_BYTES = 16_000;
const MIN_SUBMISSION_MS = 1_200;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const IDEMPOTENCY_TTL_MS = 60 * 60 * 1000;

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

const rateLimits = new Map<string, { count: number; resetAt: number }>();
const seenIdempotencyKeys = new Map<string, number>();

const env = (name: string): string => process.env[name]?.trim() ?? "";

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
  if (rateLimits.size > 500) {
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
    return { limited: true, retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)) };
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

export const buildNotification = (values: ContactFormValues, submittedAt: Date) => {
  const lines: [string, string][] = [
    ["Name", formatField(values.name)],
    ["Email", formatField(values.email)],
    ["Phone", formatField(values.phone)],
    ["Company / Organization", formatField(values.company)],
    ["Service", formatField(values.service)],
    ["Subject", formatField(values.subject)],
    ["Message", formatField(values.message)],
    ["Submitted", submittedAt.toUTCString()],
  ];
  const text = lines
    .map(([label, value]) => (label === "Message" ? `${label}:\n${value}` : `${label}: ${value}`))
    .join("\n\n");
  const rows = lines
    .map(([label, value]) => {
      const rendered =
        label === "Message" ? escapeHtml(value).replace(/\n/g, "<br />") : escapeHtml(value);
      return `<tr><th align="left" style="padding:8px 16px 8px 0;vertical-align:top;">${escapeHtml(label)}</th><td style="padding:8px 0;vertical-align:top;">${rendered}</td></tr>`;
    })
    .join("");
  return {
    subject: `New Website Enquiry — ${values.name}`,
    text,
    html: `<h2>New Website Enquiry — ${escapeHtml(values.name)}</h2><table role="presentation" cellpadding="0" cellspacing="0">${rows}</table><p>Reply to this email to respond directly to ${escapeHtml(values.name)}.</p>`,
  };
};

const buildAcknowledgement = (values: ContactFormValues) => ({
  subject: "Thank you for contacting Smotiva",
  text: `Hello ${values.name},\n\nThank you for contacting Smotiva. Your message has been received successfully. Our team will review your enquiry and get back to you shortly.\n\nSmotiva Digital Ltd`,
  html: `<p>Hello ${escapeHtml(values.name)},</p><p>Thank you for contacting Smotiva. Your message has been received successfully. Our team will review your enquiry and get back to you shortly.</p><p>Smotiva Digital Ltd</p>`,
});

type EmailMessage = {
  to: string;
  replyTo: string;
  subject: string;
  text: string;
  html: string;
};
type ProviderResult = { provider: string; messageId: string | null };

const parseFrom = (from: string): { name: string; email: string } => {
  const match = from.match(/^(.*?)\s*<([^<>]+)>$/);
  if (match) return { name: match[1].replace(/^"|"$/g, "") || "Smotiva Website", email: match[2].trim() };
  return { name: "Smotiva Website", email: from };
};

const sendViaGraph = async (message: EmailMessage): Promise<ProviderResult> => {
  const tenant = env("MS_GRAPH_TENANT_ID");
  const clientId = env("MS_GRAPH_CLIENT_ID");
  const secret = env("MS_GRAPH_CLIENT_SECRET");
  const sender = env("MS_GRAPH_SENDER") || RECIPIENT;
  const tokenResponse = await fetch(
    `https://login.microsoftonline.com/${encodeURIComponent(tenant)}/oauth2/v2.0/token`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: secret,
        scope: "https://graph.microsoft.com/.default",
        grant_type: "client_credentials",
      }),
    },
  );
  if (!tokenResponse.ok) throw new Error(`Graph token request failed (${tokenResponse.status})`);
  const tokenPayload = (await tokenResponse.json()) as { access_token?: string };
  if (!tokenPayload.access_token) throw new Error("Graph token response had no access token");
  const response = await fetch(
    `https://graph.microsoft.com/v1.0/users/${encodeURIComponent(sender)}/sendMail`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${tokenPayload.access_token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: {
          subject: message.subject,
          body: { contentType: "HTML", content: message.html },
          toRecipients: [{ emailAddress: { address: message.to } }],
          replyTo: [{ emailAddress: { address: message.replyTo } }],
        },
        saveToSentItems: true,
      }),
    },
  );
  if (!response.ok) throw new Error(`Graph sendMail failed (${response.status})`);
  return { provider: "microsoft-graph", messageId: response.headers.get("request-id") };
};

const sendViaBrevo = async (message: EmailMessage): Promise<ProviderResult> => {
  const sender = parseFrom(env("CONTACT_FROM_EMAIL"));
  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": env("BREVO_API_KEY"), "Content-Type": "application/json" },
    body: JSON.stringify({
      sender,
      to: [{ email: message.to }],
      replyTo: { email: message.replyTo },
      subject: message.subject,
      textContent: message.text,
      htmlContent: message.html,
    }),
  });
  if (!response.ok) throw new Error(`Brevo send failed (${response.status})`);
  const payload = (await response.json().catch(() => ({}))) as { messageId?: string };
  return { provider: "brevo", messageId: payload.messageId ?? null };
};

const sendViaResend = async (message: EmailMessage): Promise<ProviderResult> => {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env("RESEND_API_KEY")}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: env("CONTACT_FROM_EMAIL"),
      to: [message.to],
      subject: message.subject,
      reply_to: message.replyTo,
      text: message.text,
      html: message.html,
    }),
  });
  if (!response.ok) throw new Error(`Resend send failed (${response.status})`);
  const payload = (await response.json().catch(() => ({}))) as { id?: string };
  return { provider: "resend", messageId: payload.id ?? null };
};

export const selectProvider = (): ((m: EmailMessage) => Promise<ProviderResult>) | null => {
  const forced = env("CONTACT_EMAIL_PROVIDER").toLowerCase();
  const graphReady = Boolean(env("MS_GRAPH_TENANT_ID") && env("MS_GRAPH_CLIENT_ID") && env("MS_GRAPH_CLIENT_SECRET"));
  const brevoReady = Boolean(env("BREVO_API_KEY") && env("CONTACT_FROM_EMAIL"));
  const resendReady = Boolean(env("RESEND_API_KEY") && env("CONTACT_FROM_EMAIL"));
  if (forced === "graph") return graphReady ? sendViaGraph : null;
  if (forced === "brevo") return brevoReady ? sendViaBrevo : null;
  if (forced === "resend") return resendReady ? sendViaResend : null;
  if (graphReady) return sendViaGraph;
  if (brevoReady) return sendViaBrevo;
  if (resendReady) return sendViaResend;
  return null;
};

/* ---------------- Supabase storage seam (REST, service role) ---------------- */

const supabaseConfigured = (): boolean => Boolean(env("SUPABASE_URL") && env("SUPABASE_SERVICE_ROLE_KEY"));

const supabaseFetch = (path: string, init: RequestInit): Promise<Response> =>
  fetch(`${env("SUPABASE_URL").replace(/\/$/, "")}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: env("SUPABASE_SERVICE_ROLE_KEY"),
      Authorization: `Bearer ${env("SUPABASE_SERVICE_ROLE_KEY")}`,
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
  });

type StoredSubmission = { id: string; delivery_status: string };

const storeSubmission = async (
  id: string,
  idempotencyKey: string,
  values: ContactFormValues,
  submittedAt: Date,
): Promise<{ stored: boolean; duplicateDelivered: boolean }> => {
  if (!supabaseConfigured()) return { stored: false, duplicateDelivered: false };
  const response = await supabaseFetch("contact_submissions", {
    method: "POST",
    headers: { Prefer: "resolution=ignore-duplicates,return=representation" },
    body: JSON.stringify({
      id,
      idempotency_key: idempotencyKey,
      name: values.name,
      email: values.email,
      phone: values.phone || null,
      company: values.company || null,
      service: values.service || null,
      subject: values.subject || null,
      message: values.message,
      delivery_status: "pending",
      submitted_at: submittedAt.toISOString(),
    }),
  });
  if (!response.ok) throw new Error(`Supabase insert failed (${response.status})`);
  const rows = (await response.json().catch(() => [])) as StoredSubmission[];
  if (rows.length > 0) return { stored: true, duplicateDelivered: false };
  // Idempotency conflict: a previous attempt already stored this enquiry.
  const existingResponse = await supabaseFetch(
    `contact_submissions?idempotency_key=eq.${encodeURIComponent(idempotencyKey)}&select=id,delivery_status`,
    { method: "GET" },
  );
  const existing = (await existingResponse.json().catch(() => [])) as StoredSubmission[];
  return { stored: true, duplicateDelivered: existing[0]?.delivery_status === "delivered" };
};

const updateDelivery = async (
  idempotencyKey: string,
  patch: Record<string, unknown>,
): Promise<void> => {
  if (!supabaseConfigured()) return;
  try {
    await supabaseFetch(
      `contact_submissions?idempotency_key=eq.${encodeURIComponent(idempotencyKey)}`,
      { method: "PATCH", headers: { Prefer: "return=minimal" }, body: JSON.stringify(patch) },
    );
  } catch (error) {
    console.error("Contact submission delivery-status update failed.", error);
  }
};

/* --------------------------------- Handler --------------------------------- */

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

  const idempotencyKey =
    typeof body.idempotencyKey === "string" && /^[A-Za-z0-9-]{8,128}$/.test(body.idempotencyKey)
      ? body.idempotencyKey
      : "";
  const now = Date.now();
  if (idempotencyKey && (seenIdempotencyKeys.get(idempotencyKey) ?? 0) > now) {
    res.status(200).json({ ok: true, duplicate: true });
    return;
  }

  const rate = isRateLimited(getClientIp(req));
  if (rate.limited) {
    res.setHeader("Retry-After", String(rate.retryAfterSeconds));
    res.status(429).json({
      ok: false,
      error: "Too many messages have been sent from this connection. Please try again shortly.",
    });
    return;
  }

  const honeypot = typeof body.website === "string" ? body.website.trim() : "";
  const startedAt = typeof body.startedAt === "number" ? body.startedAt : Number(body.startedAt);
  const elapsed = Date.now() - startedAt;
  if (honeypot || !Number.isFinite(startedAt) || elapsed < MIN_SUBMISSION_MS) {
    res.status(400).json({
      ok: false,
      error: "Your submission could not be processed. Please refresh the page and try again.",
    });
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
  const values = validation.values;

  const send = selectProvider();
  if (!send) {
    console.error(
      "Contact form email is not configured. Set Microsoft Graph (MS_GRAPH_*), Brevo (BREVO_API_KEY + CONTACT_FROM_EMAIL), or Resend (RESEND_API_KEY + CONTACT_FROM_EMAIL) in the deployment environment.",
    );
    res.status(503).json({
      ok: false,
      error: "The contact form is not available right now. Please email contact@smotiva.com directly.",
    });
    return;
  }

  const submittedAt = new Date();
  const submissionId = crypto.randomUUID();
  const key = idempotencyKey || submissionId;

  let stored = false;
  try {
    const result = await storeSubmission(submissionId, key, values, submittedAt);
    stored = result.stored;
    if (result.duplicateDelivered) {
      res.status(200).json({ ok: true, duplicate: true, stored: true });
      return;
    }
    if (!stored) console.error("Contact submission not stored: SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY not configured.");
  } catch (error) {
    console.error("Contact submission storage failed.", error);
    res.status(502).json({
      ok: false,
      error: "We could not send your message right now. Please try again or email contact@smotiva.com.",
    });
    return;
  }

  const notification = buildNotification(values, submittedAt);
  let delivered: ProviderResult;
  try {
    delivered = await send({
      to: RECIPIENT,
      replyTo: values.email,
      subject: notification.subject,
      text: notification.text,
      html: notification.html,
    });
  } catch (error) {
    console.error("Contact form delivery failed.", error);
    await updateDelivery(key, { delivery_status: "failed" });
    res.status(502).json({
      ok: false,
      error: "We could not send your message right now. Please try again or email contact@smotiva.com.",
    });
    return;
  }

  if (idempotencyKey) seenIdempotencyKeys.set(idempotencyKey, Date.now() + IDEMPOTENCY_TTL_MS);
  await updateDelivery(key, {
    delivery_status: "delivered",
    email_provider: delivered.provider,
    provider_message_id: delivered.messageId,
    delivered_at: new Date().toISOString(),
  });

  if (env("CONTACT_SEND_ACK").toLowerCase() !== "false") {
    try {
      const ack = buildAcknowledgement(values);
      await send({ to: values.email, replyTo: RECIPIENT, ...ack });
    } catch (error) {
      console.error("Contact acknowledgement email failed (enquiry itself delivered).", error);
    }
  }

  res.status(200).json({ ok: true, stored });
}
