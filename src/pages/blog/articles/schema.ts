import type { Article } from "./types";

type SchemaContext = {
  /** Absolute URL of the article page. */
  url: string;
  /** Absolute site origin, e.g. "https://example.com". */
  origin: string;
  /** Absolute URL of the featured image, when one is set. */
  imageUrl?: string;
};

/**
 * BlogPosting structured data. Dates come from the article's verified
 * publication data; the modification date falls back to the publication date
 * when no separate update date has been recorded.
 */
export const buildArticleJsonLd = (article: Article, context: SchemaContext) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: article.title,
  description: article.seo.description,
  ...(context.imageUrl
    ? {
        image: {
          "@type": "ImageObject",
          url: context.imageUrl,
          width: article.featuredImage.width,
          height: article.featuredImage.height,
          caption: article.featuredImage.alt,
        },
      }
    : {}),
  datePublished: article.publishedDate,
  dateModified: article.updatedDate ?? article.publishedDate,
  author: {
    "@type": "Organization",
    name: article.author,
  },
  publisher: {
    "@type": "Organization",
    name: "Smotiva Digital Ltd",
    url: context.origin,
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": context.url,
  },
  url: context.url,
  articleSection: article.category,
  keywords: article.seo.keywords.join(", "),
  inLanguage: "en-NG",
  isAccessibleForFree: true,
});

/**
 * FAQPage structured data built from the same FAQ entries that are shown on
 * the page, so the visible answers and structured data cannot drift apart.
 */
export const buildFaqJsonLd = (article: Article, context: SchemaContext) => {
  const faqs = article.faqs ?? [];
  if (faqs.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${context.url}#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
};

/** Breadcrumb trail matching the article's place in the site hierarchy. */
export const buildArticleBreadcrumbJsonLd = (article: Article, context: SchemaContext) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${context.origin}/`,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Blog",
      item: `${context.origin}/blog`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: article.title,
      item: context.url,
    },
  ],
});
