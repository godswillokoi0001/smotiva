import { useEffect, useRef } from "react";
import { useAnalyticsConsent } from "../../lib/consent";
import { capturePageview, isAnalyticsConfigured, syncAnalyticsConsent } from "../../lib/posthog";
import { useRouter } from "../../lib/router";
import { ConsentBanner } from "./ConsentBanner";

/**
 * Starts PostHog once the visitor consents, records each route change so
 * replays line up with the visitor's journey, and shows the consent banner
 * until a choice is stored.
 */
export const Analytics = (): JSX.Element => {
  const { path } = useRouter();
  const { consent, setConsent } = useAnalyticsConsent();
  const lastTrackedPath = useRef<string | null>(null);

  useEffect(() => {
    syncAnalyticsConsent();
  }, [consent]);

  useEffect(() => {
    if (consent !== "granted" || lastTrackedPath.current === path) return;
    lastTrackedPath.current = path;
    capturePageview(path);
  }, [consent, path]);

  if (!isAnalyticsConfigured || consent !== "unset") return <></>;

  return (
    <ConsentBanner
      onAllow={() => setConsent("granted")}
      onDecline={() => setConsent("denied")}
    />
  );
};
