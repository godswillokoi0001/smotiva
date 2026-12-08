/**
 * Route-level document metadata.
 *
 * The site is a client-rendered single-page app, so head tags are updated on
 * navigation rather than rendered per route on the server. Absolute URLs are
 * derived from the current origin so canonical and social tags stay correct
 * without hard-coding a deployment domain.
 */

export type StructuredDataContext = {
  url: string;
  origin: string;
  imageUrl?: string;
};

export type RouteMeta = {
  title: string;
  description?: string;
  canonicalPath: string;
  image?: string;
  imageAlt?: string;
  keywords?: string[];
  type?: "website" | "article";
  noindex?: boolean;
  jsonLd?: (context: StructuredDataContext) => object[];
};

type MetaKey = { attribute: "name" | "property"; value: string };

/**
 * Tags this module owns. They are cleared on every navigation so an article's
 * metadata never leaks onto another page.
 */
const MANAGED_META: MetaKey[] = [
  { attribute: "name", value: "description" },
  { attribute: "name", value: "keywords" },
  { attribute: "name", value: "robots" },
  { attribute: "property", value: "og:title" },
  { attribute: "property", value: "og:description" },
  { attribute: "property", value: "og:type" },
  { attribute: "property", value: "og:url" },
  { attribute: "property", value: "og:image" },
  { attribute: "property", value: "og:image:alt" },
  { attribute: "property", value: "og:site_name" },
  { attribute: "name", value: "twitter:card" },
  { attribute: "name", value: "twitter:title" },
  { attribute: "name", value: "twitter:description" },
  { attribute: "name", value: "twitter:image" },
];

const JSON_LD_ID = "route-structured-data";

const absoluteUrl = (path: string): string =>
  new URL(path, window.location.origin).href;

const setMeta = (key: MetaKey, content: string) => {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${key.attribute}="${key.value}"]`,
  );
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(key.attribute, key.value);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
};

const setCanonical = (href: string) => {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", "canonical");
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);
};

const removeStructuredData = () => {
  document.getElementById(JSON_LD_ID)?.remove();
};

const setStructuredData = (entries: object[]) => {
  removeStructuredData();
  if (entries.length === 0) return;

  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.id = JSON_LD_ID;
  script.textContent = JSON.stringify(entries.length === 1 ? entries[0] : entries);
  document.head.appendChild(script);
};

export const applyRouteMeta = ({
  title,
  description,
  canonicalPath,
  image,
  imageAlt,
  keywords,
  type = "website",
  noindex,
  jsonLd,
}: RouteMeta): void => {
  if (typeof document === "undefined" || typeof window === "undefined") return;

  const origin = window.location.origin;
  const url = absoluteUrl(canonicalPath);
  const imageUrl = image ? absoluteUrl(image) : undefined;
  const context: StructuredDataContext = { url, origin, imageUrl };

  document.title = title;
  setCanonical(url);

  MANAGED_META.forEach((key) => {
    document.head
      .querySelectorAll(`meta[${key.attribute}="${key.value}"]`)
      .forEach((element) => element.remove());
  });

  if (description) setMeta({ attribute: "name", value: "description" }, description);
  if (keywords?.length) {
    setMeta({ attribute: "name", value: "keywords" }, keywords.join(", "));
  }
  if (noindex) setMeta({ attribute: "name", value: "robots" }, "noindex, follow");

  setMeta({ attribute: "property", value: "og:title" }, title);
  setMeta({ attribute: "property", value: "og:type" }, type);
  setMeta({ attribute: "property", value: "og:url" }, url);
  setMeta({ attribute: "property", value: "og:site_name" }, "Smotiva");
  setMeta(
    { attribute: "name", value: "twitter:card" },
    imageUrl ? "summary_large_image" : "summary",
  );
  setMeta({ attribute: "name", value: "twitter:title" }, title);

  if (description) {
    setMeta({ attribute: "property", value: "og:description" }, description);
    setMeta({ attribute: "name", value: "twitter:description" }, description);
  }

  if (imageUrl) {
    setMeta({ attribute: "property", value: "og:image" }, imageUrl);
    setMeta({ attribute: "name", value: "twitter:image" }, imageUrl);
    if (imageAlt) {
      setMeta({ attribute: "property", value: "og:image:alt" }, imageAlt);
    }
  }

  setStructuredData(jsonLd ? jsonLd(context) : []);
};
