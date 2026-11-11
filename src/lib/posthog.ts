import posthog, { type PostHogConfig } from "posthog-js";
import { readAnalyticsConsent } from "./consent";

/**
 * PostHog session replay for the site.
 *
 * The client is created lazily and only after the visitor allows analytics in
 * the consent banner; before that no cookie, pageview or replay leaves the
 * browser. The project key comes from the environment so no key lives in code.
 */
const apiKey = import.meta.env.VITE_POSTHOG_API_KEY?.trim();
const apiHost = import.meta.env.VITE_POSTHOG_HOST?.trim() || "https://us.i.posthog.com";

/**
 * Replay masking. Session replay masks every input value by default; making it
 * explicit keeps it true if a future SDK default changes. Rendered text can be
 * masked with `data-ph-mask` / `.ph-mask`, and a subtree can be redacted
 * entirely (placeholder instead of content) with `data-ph-no-capture` /
 * `.ph-no-capture` — use that for anything that must never be recorded at all.
 */
const sessionRecording: PostHogConfig["session_recording"] = {
  maskAllInputs: true,
  maskInputOptions: { password: true, email: true, tel: true },
  maskTextSelector: "[data-ph-mask], .ph-mask",
  blockSelector: "[data-ph-no-capture], .ph-no-capture",
};

const posthogConfig: Partial<PostHogConfig> = {
  api_host: apiHost,
  defaults: "2025-05-24",
  // Pageviews are captured from the router instead of the URL, so route
  // changes in this single-page app line up with the pages visitors see.
  capture_pageview: false,
  capture_pageleave: true,
  autocapture: true,
  persistence: "localStorage+cookie",
  // Belt and braces: capturing stays off until consent is applied below.
  opt_out_capturing_by_default: true,
  respect_dnt: true,
  disable_session_recording: false,
  session_recording: sessionRecording,
};

let clientStarted = false;
let consentApplied = false;

/** True when a PostHog project key is configured for this build. */
export const isAnalyticsConfigured = Boolean(apiKey);

const hasConsent = () => readAnalyticsConsent() === "granted";

/** Create the PostHog client (once) and start capturing + recording. */
export const startAnalytics = (): void => {
  if (!apiKey || !hasConsent()) return;

  if (!clientStarted) {
    posthog.init(apiKey, posthogConfig);
    clientStarted = true;
  }

  if (!consentApplied) {
    posthog.opt_in_capturing();
    posthog.startSessionRecording();
    consentApplied = true;
  }
};

/** Stop recording and clear the stored analytics identifiers. */
export const stopAnalytics = (): void => {
  if (!clientStarted) return;
  posthog.stopSessionRecording();
  posthog.opt_out_capturing();
  // Withdrawing consent also drops the distinct id and session cookies, so
  // nothing recorded before the withdrawal is joined to the visitor's device.
  posthog.reset();
  consentApplied = false;
};

/** Apply the stored choice; safe to call on every render of the provider. */
export const syncAnalyticsConsent = (): void => {
  if (hasConsent()) startAnalytics();
  else stopAnalytics();
};

export const capturePageview = (path: string): void => {
  if (!clientStarted || !consentApplied) return;
  posthog.capture("$pageview", { path, $current_url: window.location.href });
};

/** Attach a labelled call-to-action click to the current replay. */
export const captureCtaClick = (cta: string, location: string): void => {
  if (!clientStarted || !consentApplied) return;
  posthog.capture("cta_clicked", { cta, location, path: window.location.pathname });
};
