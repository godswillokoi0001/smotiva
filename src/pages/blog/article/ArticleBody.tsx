import type {
  Article,
  ArticleBlock,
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
};

const groupBlocks = (blocks: ArticleBlock[]): Section[] => {
  const sections: Section[] = [{ blocks: [] }];

  blocks.forEach((block) => {
    if (block.type === "heading") {
      sections.push({ heading: block.text, id: slugify(block.text), blocks: [] });
      return;
    }
    sections[sections.length - 1].blocks.push(block);
  });

  return sections;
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
          {item.text}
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
          {block.text}
        </p>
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
      return null;
    default:
      return null;
  }
};

/**
 * Long-form article body. Sections are split at each H2 so every part of the
 * article gets its own semantic section and a subtle rule between topics.
 */
export const ArticleBody = ({ article }: { article: Article }): JSX.Element => {
  const sections = groupBlocks(article.blocks);

  return (
    <div className="font-general text-[16px] leading-[28px] text-ink md:text-[18px] md:leading-[30px]">
      {sections.map((section, index) => (
        <section
          key={section.id ?? `intro-${index}`}
          aria-labelledby={section.id}
          className={
            index === 0
              ? ""
              : "mt-12 border-t border-ink/10 pt-10 md:mt-16 md:pt-12"
          }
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
      ))}

      <section
        aria-labelledby="frequently-asked-questions"
        className="mt-12 border-t border-ink/10 pt-10 md:mt-16 md:pt-12"
      >
        <h2
          id="frequently-asked-questions"
          className="mb-7 font-lufga text-[26px] font-semibold leading-[34px] tracking-[-0.01em] text-ink md:text-[34px] md:leading-[44px]"
        >
          Frequently Asked Questions
        </h2>

        <div className="flex flex-col gap-8 md:gap-9">
          {article.faqs.map((faq) => (
            <div key={faq.question} className="flex flex-col gap-2.5">
              <h3 className="font-lufga text-[19px] font-semibold leading-[28px] text-ink md:text-[22px] md:leading-[32px]">
                {faq.question}
              </h3>
              <p>{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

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
          {article.sources.map((source) => (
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
    </div>
  );
};
