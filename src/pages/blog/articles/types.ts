import type { ArticlePath } from "../../../lib/routes";

export type { ArticlePath };

export type ArticleListItem = {
  text: string;
  /** Bold opening phrase, e.g. "Missed discovery opportunities." */
  lead?: string;
};

export type ArticleLink = {
  /** Exact phrase from the paragraph text that becomes the link anchor. */
  text: string;
  /** Internal route path, e.g. "/services/brand-strategy". */
  href: string;
};

/**
 * The article body is structured data rather than markup, so the same
 * presentation is reused by every future article. Use `{ type: "faqs" }` to
 * place the FAQ block at the exact point in the article where it belongs.
 */
export type ArticleBlock =
  | { type: "heading"; text: string }
  | { type: "subheading"; text: string }
  | { type: "paragraph"; text: string; lead?: string; links?: ArticleLink[] }
  | { type: "image"; src: string; alt: string; width: number; height: number; caption?: string }
  | { type: "list"; items: ArticleListItem[]; ordered?: boolean }
  | { type: "statement"; text: string }
  | { type: "note"; text: string }
  | { type: "faqs" };

export type ArticleFaq = {
  question: string;
  answer: string;
};

export type ArticleSource = {
  title: string;
  description: string;
  url: string;
};

export type ArticleCta = {
  heading: string;
  body: string;
  buttonLabel?: string;
};

export type Article = {
  slug: string;
  path: ArticlePath;
  category: string;
  /** On-page H1. Keeps the exact editorial title. */
  title: string;
  /** Optional phrase in the title that receives the brush underline. */
  titleHighlight?: string;
  /** Optional listing/header summary. Omit when the article has no excerpt. */
  excerpt?: string;
  author: string;
  /** Verified publication date in ISO format, e.g. "2026-12-18". */
  publishedDate: string;
  /** Optional ISO date of the last meaningful update. */
  updatedDate?: string;
  /** Route-level SEO. Kept separate from the on-page title where they differ. */
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  featuredImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  blocks: ArticleBlock[];
  faqs?: ArticleFaq[];
  /** Heading used for the FAQ block; defaults to "Frequently Asked Questions". */
  faqHeading?: string;
  sources?: ArticleSource[];
  researchNote?: string;
  /** Optional closing CTA. Omit when the article supplies its own closing copy. */
  cta?: ArticleCta;
};
