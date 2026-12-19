import { Fragment } from "react";
import { Link } from "../../../lib/router";
import type {
  Article,
  ArticleBlock,
  ArticleFaq,
  ArticleLink,
  ArticleListItem,
} from "../articles/types";

const slugify = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

type Section = {
  heading?: string;
  id?: string;
  blocks: ArticleBlock[];
  faqs?: boolean;
};

const groupBlocks = (blocks: ArticleBlock[]): Section[] => {
  const sections: Section[] = [];
  let current: Section | null = null;

  blocks.forEach((block) => {
    if (block.type === "heading") {
      current = { heading: block.text, id: slugify(block.text), blocks: [] };
      sections.push(current);
      return;
    }
    if (block.type === "faqs") {
      current = null;
      sections.push({ id: "faqs", blocks: [], faqs: true });
      return;
    }
    if (!current) {
      current = { blocks: [] };
      sections.push(current);
    }
    current.blocks.push(block);
  });

  return sections;
};

const URL_PATTERN = /(https?:\/\/[^\s]+)/g;

const linkClassName =
  "break-words text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:text-brand/80 hover:decoration-brand";

/** Keep bare URLs in the copy clickable without changing the wording. */
const UrlText = ({ text }: { text: string }): JSX.Element => (
  <>
    {text.split(URL_PATTERN).map((part, index) => {
      if (!/^https?:\/\//.test(part)) return part;
      const match = part.match(/^(https?:\/\/[^\s]*?)([.,;:!?)]*)$/);
      if (!match) return part;
      const [, href, trailing] = match;
      return (
        <Fragment key={`${part}-${index}`}>
          <a
            className={linkClassName}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {href}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          {trailing}
        </Fragment>
      );
    })}
  </>
);

/**
 * Render body copy with contextual internal links. Link anchors are exact
 * phrases from the supplied paragraph, so the editorial wording never changes.
 */
const InlineText = ({
  text,
  links,
}: {
  text: string;
  links?: ArticleLink[];
}): JSX.Element => {
  if (!links?.length) return <UrlText text={text} />;

  const nodes: JSX.Element[] = [];
  let cursor = 0;
  let key = 0;

  while (cursor < text.length) {
    let match: { index: number; link: ArticleLink } | null = null;

    links.forEach((link) => {
      if (!link.text) return;
      const index = text.indexOf(link.text, cursor);
      if (index === -1) return;
      if (
        !match ||
        index < match.index ||
        (index === match.index && link.text.length > match.link.text.length)
      ) {
        match = { index, link };
      }
    });

    if (!match) {
      nodes.push(<UrlText key={`text-${key++}`} text={text.slice(cursor)} />);
      break;
    }

    const found = match as { index: number; link: ArticleLink };
    if (found.index > cursor) {
      nodes.push(<UrlText key={`text-${key++}`} text={text.slice(cursor, found.index)} />);
    }

    nodes.push(
      <Link
        key={`link-${key++}`}
        className={linkClassName}
        href={found.link.href}
      >
        {found.link.text}
      </Link>,
    );
    cursor = found.index + found.link.text.length;
  }

  return <>{nodes}</>;
};

const ListItems = ({
  items,
  ordered,
}: {
  items: ArticleListItem[];
  ordered?: boolean;
}): JSX.Element => {
  const List = ordered ? "ol" : "ul";

  return (
    <List
      className={`flex flex-col gap-2.5 pl-5 marker:text-ink/40 md:gap-3 ${
        ordered ? "list-decimal" : "list-disc"
      }`}
    >
      {items.map((item, index) => (
        <li key={index} className="pl-1">
          {item.lead ? (
            <strong className="font-general font-semibold text-ink">{item.lead} </strong>
          ) : null}
          <InlineText text={item.text} />
        </li>
      ))}
    </List>
  );
};

const Block = ({ block }: { block: ArticleBlock }): JSX.Element | null => {
  switch (block.type) {
    case "subheading":
      return (
        <h3 className="mt-4 font-lufga text-[20px] font-semibold leading-[30px] text-ink md:text-[24px] md:leading-[34px]">
          {block.text}
        </h3>
      );
    case "paragraph":
      return (
        <p>
          {block.lead ? (
            <strong className="font-general font-semibold text-ink">{block.lead} </strong>
          ) : null}
          <InlineText text={block.text} links={block.links} />
        </p>
      );
    case "image":
      return (
        <figure className="my-1 md:my-2">
          <div className="overflow-hidden rounded-[20px] bg-sky md:rounded-[24px]">
            <img
              className="aspect-[16/9] h-auto w-full object-cover"
              src={block.src}
              alt={block.alt}
              width={block.width}
              height={block.height}
              loading="lazy"
              decoding="async"
            />
          </div>
          {block.caption ? (
            <figcaption className="mt-3 text-center text-[14px] leading-[22px] text-ink/60">
              {block.caption}
            </figcaption>
          ) : null}
        </figure>
      );
    case "list":
      return <ListItems items={block.items} ordered={block.ordered} />;
    case "statement":
      return (
        <p className="font-lufga text-[22px] font-semibold leading-[32px] text-ink md:text-[26px] md:leading-[38px]">
          {block.text}
        </p>
      );
    case "note":
      return (
        <p className="border-l-2 border-ink/15 pl-4 text-[15px] italic leading-[26px] text-ink/70 md:text-base md:leading-[28px]">
          {block.text}
        </p>
      );
    case "heading":
    case "faqs":
      return null;
  }
};

const FaqList = ({
  heading,
  faqs,
  className,
}: {
  heading: string;
  faqs: ArticleFaq[];
  className: string;
}): JSX.Element => {
  const headingId = slugify(heading);

  return (
    <section aria-labelledby={headingId} className={className}>
      <h2
        id={headingId}
        className="mb-7 font-lufga text-[26px] font-semibold leading-[34px] tracking-[-0.01em] text-ink md:text-[34px] md:leading-[44px]"
      >
        {heading}
      </h2>

      <div className="flex flex-col gap-8 md:gap-9">
        {faqs.map((faq) => (
          <div key={faq.question} className="flex flex-col gap-2.5">
            <h3 className="font-lufga text-[19px] font-semibold leading-[28px] text-ink md:text-[22px] md:leading-[32px]">
              {faq.question}
            </h3>
            <p>
              <InlineText text={faq.answer} />
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

/**
 * Long-form article body. Sections are split at each H2 so every part of the
 * article gets its own semantic section and a subtle rule between topics.
 * FAQs, sources, research notes and CTAs render only when the article provides
 * them, and in the order the article declares.
 */
export const ArticleBody = ({ article }: { article: Article }): JSX.Element => {
  const sections = groupBlocks(article.blocks);
  const faqs = article.faqs ?? [];
  const faqHeading = article.faqHeading ?? "Frequently Asked Questions";
  const hasFaqBlock = sections.some((section) => section.faqs);
  const hasFaqs = faqs.length > 0;
  const sectionsToRender: Section[] =
    hasFaqs && !hasFaqBlock ? [...sections, { id: "faqs", blocks: [], faqs: true }] : sections;
  const sources = article.sources ?? [];

  const sectionSpacing = (index: number) =>
    index === 0 ? "" : "mt-12 border-t border-ink/10 pt-10 md:mt-16 md:pt-12";

  return (
    <div className="font-general text-[16px] leading-[28px] text-ink md:text-[18px] md:leading-[30px]">
      {sectionsToRender.map((section, index) => {
        if (section.faqs) {
          if (!hasFaqs) return null;
          return (
            <FaqList
              key="faqs"
              heading={faqHeading}
              faqs={faqs}
              className={sectionSpacing(index)}
            />
          );
        }

        return (
          <section
            key={section.id ?? `intro-${index}`}
            aria-labelledby={section.id}
            className={sectionSpacing(index)}
          >
            {section.heading ? (
              <h2
                id={section.id}
                className="mb-6 font-lufga text-[26px] font-semibold leading-[34px] tracking-[-0.01em] text-ink md:mb-7 md:text-[34px] md:leading-[44px]"
              >
                {section.heading}
              </h2>
            ) : null}

            <div className="flex flex-col gap-5 md:gap-6">
              {section.blocks.map((block, blockIndex) => (
                <Block key={blockIndex} block={block} />
              ))}
            </div>
          </section>
        );
      })}

      {sources.length > 0 ? (
        <section
          aria-labelledby="sources-and-further-reading"
          className="mt-12 border-t border-ink/10 pt-10 md:mt-16 md:pt-12"
        >
          <h2
            id="sources-and-further-reading"
            className="mb-4 font-lufga text-[26px] font-semibold leading-[34px] tracking-[-0.01em] text-ink md:text-[34px] md:leading-[44px]"
          >
            Sources and Further Reading
          </h2>
          <p className="mb-6 text-[15px] text-ink/70 md:text-base">
            The statistics and research referenced in this article come from the
            following publications.
          </p>

          <ol className="flex list-decimal flex-col gap-5 pl-5 marker:text-ink/40 md:gap-6">
            {sources.map((source) => (
              <li key={source.url} className="pl-1">
                <p className="font-general font-semibold text-ink">{source.title}</p>
                <p className="mt-1 text-[15px] leading-[26px] text-ink/70 md:text-base">
                  {source.description}
                </p>
                <a
                  className="mt-1 inline-block break-words font-general text-[15px] leading-[26px] text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:text-brand/80 hover:decoration-brand md:text-base"
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {source.url}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ol>

          {article.researchNote ? (
            <p className="mt-8 border-l-2 border-ink/15 pl-4 text-[15px] italic leading-[26px] text-ink/70 md:text-base md:leading-[28px]">
              {article.researchNote}
            </p>
          ) : null}
        </section>
      ) : article.researchNote ? (
        <p className="mt-8 border-l-2 border-ink/15 pl-4 text-[15px] italic leading-[26px] text-ink/70 md:text-base md:leading-[28px]">
          {article.researchNote}
        </p>
      ) : null}
    </div>
  );
};
