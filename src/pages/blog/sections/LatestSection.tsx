import type { Article } from "../articles/types";
import { Link } from "../../../lib/router";

type LatestSectionProps = {
  articles: Article[];
};

/**
 * The overflowing row of article cards, clipped at both edges as in Figma.
 * Renders nothing until at least one article beyond the featured one exists,
 * so the blog never shows placeholder cards.
 */
export const LatestSection = ({ articles }: LatestSectionProps): JSX.Element | null => {
  if (articles.length === 0) return null;

  return (
    <section className="w-full overflow-hidden bg-cream lg:flex lg:h-[695px] lg:items-center">
      <div className="mx-auto w-full max-w-[1440px] px-5 py-12 md:px-8 md:py-16 lg:px-0 lg:py-0">
        <div className="flex flex-col gap-8 md:grid md:grid-cols-2 lg:flex lg:flex-row lg:flex-nowrap lg:justify-center lg:gap-[38px]">
          {articles.map((article) => (
            <Link
              key={article.slug}
              className="flex w-full shrink-0 flex-col gap-6 p-[10px] transition-opacity hover:opacity-90 md:w-full lg:w-[450px] lg:gap-[43px]"
              href={article.path}
            >
              <h3 className="font-lufga text-[28px] font-semibold leading-9 text-ink md:text-[32px] md:leading-[48px] lg:text-[32px] lg:leading-[56px]">
                {article.title}
              </h3>
              {article.excerpt ? (
                <p className="font-general text-base font-normal leading-[27px] text-ink md:text-[18px] md:leading-[30px] lg:min-h-[90px]">
                  {article.excerpt}
                </p>
              ) : null}
              <div className="h-[213px] w-full max-w-[305px] overflow-hidden rounded-[32px]">
                <img
                  className="h-full w-full object-cover"
                  src={article.featuredImage.src}
                  alt={article.featuredImage.alt}
                  width={article.featuredImage.width}
                  height={article.featuredImage.height}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
