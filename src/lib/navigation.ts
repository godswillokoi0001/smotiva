import type { RoutePath } from "./routes";

/** A text link in the site's header or footer. */
export type NavItem = {
  label: string;
  path: RoutePath;
};

export const primaryNav: NavItem[] = [
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Who We Work With", path: "/who-we-work-with" },
  { label: "Case Studies", path: "/case-studies" },
  { label: "Blog", path: "/blog" },
];

/**
 * Footer columns are explicit groups, not slices of one flat array. Moving a
 * link therefore cannot silently move another link into a different column.
 */
export type FooterNavGroup = {
  id: string;
  items: NavItem[];
};

export const footerNavGroups: FooterNavGroup[] = [
  {
    id: "company",
    items: [
      { label: "Home", path: "/" },
      { label: "About", path: "/about" },
      { label: "Services", path: "/services" },
    ],
  },
  {
    id: "work",
    items: [
      { label: "Blog", path: "/blog" },
      { label: "Contact", path: "/contact" },
      { label: "Case studies", path: "/case-studies" },
    ],
  },
  {
    id: "legal",
    items: [
      { label: "Support", path: "/support" },
      { label: "Privacy", path: "/privacy" },
      { label: "Terms", path: "/terms" },
    ],
  },
];

/** The primary contact action opens the dedicated contact page. */
export const contactHref: RoutePath = "/contact";
