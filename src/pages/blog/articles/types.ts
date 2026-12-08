import type { RoutePath } from "../../../lib/router";

/** Any published article lives under /blog/<slug>. */
export type ArticlePath = Extract<RoutePath, `/blog/${string}`>;

export type ArticleListItem = {
  text: string;
  /** Bold opening phrase, e.g. "Missed discovery opportunities." */
  lead?: string;
};

/**
 * The article body is structured data rather than markup, so the same
 * presentation is reused by every future article. Only the block types the
 * editorial team actually needs are defined here.
 */
export type ArticleBlock =
  | { type: "heading"; text: string }
  | { type: "subheading"; text: string }
  | { type: "paragraph"; text: string; lead?: string }
  | { type: "list"; items: ArticleListItem[]; ordered?: boolean }
  | { type: "statement"; text: string }
  | { type: "note"; text: string };

export type ArticleFaq = {
  question: string;
  answer: string;
};

export type ArticleSource = {
  title: string;
  description: string;
  url: string;
};

export type Article = {
  slug: string;
  path: ArticlePath;
  category: string;
  title: string;
  excerpt: string;
  author: string;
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
  faqs: ArticleFaq[];
  sources: ArticleSource[];
  researchNote?: string;
};
