import { articles } from "../pages/blog/articles";

/**
 * Central route registry.
 *
 * Route paths are defined here once. The router uses ROUTES for 404 checks and
 * page metadata, while navigation builds its links from these typed paths.
 */
export const SERVICE_SLUGS = [
  "brand-strategy",
  "brand-identity-design",
  "website-design-development",
  "content-creation-video-production",
  "content-brand-communication",
  "social-media-digital-marketing",
] as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export const STATIC_ROUTE_PATHS = [
  "/",
  "/about",
  "/services",
  "/who-we-work-with",
  "/case-studies",
  "/case-studies/rayto-prolog",
  "/blog",
  "/contact",
  "/support",
  "/privacy",
  "/terms",
] as const;

export type StaticRoutePath = (typeof STATIC_ROUTE_PATHS)[number];
export type ArticlePath = `/blog/${string}`;

export type RoutePath =
  | StaticRoutePath
  | `/services/${ServiceSlug}`
  | ArticlePath;

/** Every routable path, including service pages and registered articles. */
export const ROUTES: RoutePath[] = [
  ...STATIC_ROUTE_PATHS,
  ...SERVICE_SLUGS.map((slug): RoutePath => `/services/${slug}`),
  ...articles.map((article) => article.path),
];

/** Document titles for static pages. Dynamic routes use their content data. */
export const STATIC_PAGE_TITLES: Record<StaticRoutePath, string> = {
  "/": "Smotiva — Branding & Web Agency",
  "/about": "About — Smotiva",
  "/services": "Services — Smotiva",
  "/who-we-work-with": "Who We Work With — Smotiva",
  "/case-studies": "Case Studies — Smotiva",
  "/case-studies/rayto-prolog": "Rayto Prolog Case Study — Smotiva",
  "/blog": "Blog — Smotiva",
  "/contact": "Contact — Smotiva",
  "/support": "Support — Smotiva",
  "/privacy": "Privacy — Smotiva",
  "/terms": "Terms — Smotiva",
};
