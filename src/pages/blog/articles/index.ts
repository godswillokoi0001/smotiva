import { digitalGapArticle } from "./digitalGap";
import type { Article } from "./types";

/** Every published article, newest first. Add one here and the blog picks it up. */
export const articles: Article[] = [digitalGapArticle];

export const featuredArticle: Article | undefined = articles[0];

const wordsPerMinute = 225;

const blockText = (block: Article["blocks"][number]): string => {
  switch (block.type) {
    case "heading":
    case "subheading":
    case "statement":
    case "note":
      return block.text;
    case "paragraph":
      return [block.lead, block.text].filter(Boolean).join(" ");
    case "list":
      return block.items
        .map((item) => [item.lead, item.text].filter(Boolean).join(" "))
        .join(" ");
    case "image":
    case "faqs":
      return "";
  }
};

/** Estimated reading time in whole minutes, calculated from the article copy. */
export const getReadingTime = (article: Article): number => {
  const text = [
    ...article.blocks.map(blockText),
    ...(article.faqs ?? []).flatMap((faq) => [faq.question, faq.answer]),
  ].join(" ");
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / wordsPerMinute));
};

export type { Article } from "./types";
