import { useCallback, useEffect, useState } from "react";

/**
 * Analytics consent, stored on the visitor's device.
 *
 * Nothing is sent to PostHog until the visitor explicitly allows analytics, so
 * `unset` (first visit, or storage blocked by the browser) must stay silent.
 */
export type AnalyticsConsent = "granted" | "denied" | "unset";

export type StoredAnalyticsConsent = Exclude<AnalyticsConsent, "unset">;

const STORAGE_KEY = "smotiva:analytics-consent";
const CHANGE_EVENT = "smotiva:analytics-consent-change";

export const readAnalyticsConsent = (): AnalyticsConsent => {
  if (typeof window === "undefined") return "unset";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === "granted" || stored === "denied" ? stored : "unset";
  } catch {
    // Private mode / blocked storage: treat as undecided.
    return "unset";
  }
};

export const writeAnalyticsConsent = (consent: StoredAnalyticsConsent): void => {
  try {
    window.localStorage.setItem(STORAGE_KEY, consent);
  } catch {
    // The choice still applies for this page view via the change event below.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
};

export const useAnalyticsConsent = (): {
  consent: AnalyticsConsent;
  setConsent: (consent: StoredAnalyticsConsent) => void;
} => {
  const [consent, setConsentState] = useState<AnalyticsConsent>(readAnalyticsConsent);

  useEffect(() => {
    const sync = () => setConsentState(readAnalyticsConsent());
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const setConsent = useCallback((next: StoredAnalyticsConsent) => {
    writeAnalyticsConsent(next);
    setConsentState(next);
  }, []);

  return { consent, setConsent };
};
