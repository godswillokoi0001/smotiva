/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** PostHog project API key (starts with `phc_`). */
  readonly VITE_POSTHOG_API_KEY?: string;
  /** PostHog ingest host, defaults to https://us.i.posthog.com. */
  readonly VITE_POSTHOG_HOST?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
