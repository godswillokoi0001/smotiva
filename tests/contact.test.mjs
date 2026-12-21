import assert from "node:assert/strict";
import test from "node:test";
import { validateContactSubmission } from "../node_modules/.tmp/contact-test/src/lib/contactValidation.js";
import handler, { buildNotification } from "../node_modules/.tmp/contact-test/api/contact.js";

const valid = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  phone: "",
  service: "Brand Strategy",
  company: "Analytical Engines Ltd",
  subject: "Project Request",
  message: "We need help clarifying our brand and website.",
};

test("validation accepts a complete submission and cleans header injection", () => {
  const result = validateContactSubmission({ ...valid, name: "Ada\r\nBcc: x@y.z" });
  assert.ok(result.values);
  assert.equal(result.values.name.includes("\n"), false);
});

test("validation rejects missing fields, bad email, oversize message", () => {
  assert.ok(validateContactSubmission({}).errors.name);
  assert.ok(validateContactSubmission({ ...valid, email: "nope" }).errors.email);
  assert.ok(validateContactSubmission({ ...valid, message: "x".repeat(5001) }).errors.message);
  assert.ok(validateContactSubmission({ ...valid, service: "Hacking" }).errors.service);
});

test("notification subject and body carry every field", () => {
  const mail = buildNotification(valid, new Date("2026-12-21T15:00:00Z"));
  assert.equal(mail.subject, "New Website Enquiry — Ada Lovelace");
  for (const fragment of ["ada@example.com", "Analytical Engines Ltd", "Brand Strategy", "Project Request", "clarifying our brand", "2026"])
    assert.ok(mail.text.includes(fragment), fragment);
});

const mockRes = () => {
  const res = { code: 0, payload: null, headers: {} };
  res.status = (code) => { res.code = code; return res; };
  res.json = (payload) => { res.payload = payload; };
  res.setHeader = (k, v) => { res.headers[k] = v; };
  return res;
};
const req = (body, ip) => ({
  method: "POST",
  headers: { "x-forwarded-for": ip, "content-length": "500" },
  body,
});

test("handler: honeypot and invalid input rejected, unconfigured provider 503", async () => {
  delete process.env.BREVO_API_KEY; delete process.env.RESEND_API_KEY;
  delete process.env.MS_GRAPH_TENANT_ID; delete process.env.CONTACT_FROM_EMAIL;
  let res = mockRes();
  await handler(req({ ...valid, website: "spam", startedAt: Date.now() - 5000 }, "10.0.0.1"), res);
  assert.equal(res.code, 400);
  res = mockRes();
  await handler(req({ ...valid, email: "bad", website: "", startedAt: Date.now() - 5000 }, "10.0.0.2"), res);
  assert.equal(res.code, 422);
  res = mockRes();
  await handler(req({ ...valid, website: "", startedAt: Date.now() - 5000 }, "10.0.0.3"), res);
  assert.equal(res.code, 503);
});

test("handler: Brevo delivery + ack + idempotent duplicate, Supabase storage", async () => {
  process.env.BREVO_API_KEY = "test-key";
  process.env.CONTACT_FROM_EMAIL = "Smotiva Website <website@smotiva.com>";
  process.env.SUPABASE_URL = "https://example.supabase.co";
  process.env.SUPABASE_SERVICE_ROLE_KEY = "test-service-key";
  const calls = [];
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url, init = {}) => {
    calls.push({ url: String(url), init });
    if (String(url).includes("api.brevo.com"))
      return new Response(JSON.stringify({ messageId: "msg-1" }), { status: 201 });
    if (init.method === "POST")
      return new Response(JSON.stringify([{ id: "x", delivery_status: "pending" }]), { status: 201 });
    return new Response(null, { status: 204 });
  };
  try {
    const body = { ...valid, website: "", startedAt: Date.now() - 5000, idempotencyKey: "test-key-1234" };
    let res = mockRes();
    await handler(req(body, "10.0.0.4"), res);
    assert.equal(res.code, 200);
    assert.equal(res.payload.stored, true);
    const brevo = calls.filter((c) => c.url.includes("api.brevo.com"));
    assert.equal(brevo.length, 2); // notification + acknowledgement
    const notification = JSON.parse(brevo[0].init.body);
    assert.equal(notification.to[0].email, "contact@smotiva.com");
    assert.equal(notification.replyTo.email, "ada@example.com");
    assert.equal(notification.subject, "New Website Enquiry — Ada Lovelace");
    assert.ok(calls.some((c) => c.init.method === "PATCH")); // delivery status update
    // Duplicate with same idempotency key: no second notification.
    res = mockRes();
    await handler(req(body, "10.0.0.5"), res);
    assert.equal(res.code, 200);
    assert.equal(res.payload.duplicate, true);
    assert.equal(calls.filter((c) => c.url.includes("api.brevo.com")).length, 2);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
