import { Brush } from "../../../components/site/Brush";
import { EditorialCta } from "../../../components/site/EditorialCta";
import { Footer } from "../../../components/site/Footer";
import { Navbar } from "../../../components/site/Navbar";
import { Button } from "../../../components/ui/button";
import { Link } from "../../../lib/router";
import { getReadingTime } from "../articles";
import type { Article } from "../articles/types";
import { ArticleBody } from "./ArticleBody";

type ArticlePageProps = {
  article: Article;
};

const formatPublishedDate = (date: string): string =>
  new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));

/** Shared shell for a published article. */
export const ArticlePage = ({ article }: ArticlePageProps): JSX.Element => {
  const readingTime = getReadingTime(article);
  const publishedLabel = formatPublishedDate(article.publishedDate);
  const highlight = article.titleHighlight;
  const highlightIndex = highlight ? article.title.indexOf(highlight) : -1;
  const hasHighlight = Boolean(highlight) && highlightIndex !== -1;
  const titleBefore =
    hasHighlight && highlight ? article.title.slice(0, highlightIndex) : article.title;
  const titleAfter =
    hasHighlight && highlight ? article.title.slice(highlightIndex + highlight.length) : "";

  return (
    <main className="w-full overflow-x-clip bg-cream text-ink">
      <Navbar />

      <article className="w-full">
        <header className="mx-auto w-full max-w-[1120px] px-5 pb-8 pt-6 md:px-8 md:pb-10 md:pt-8 lg:pt-10">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 font-general text-sm leading-6 text-ink/60">
              <li>
                <Link
                  className="underline-offset-4 transition-colors hover:text-ink hover:underline"
                  href="/blog"
                >
                  Blog
                </Link>
              </li>
              <li aria-hidden="true" className="text-ink/30">
                /
              </li>
              <li aria-current="page" className="text-ink/60">
                {article.category}
              </li>
            </ol>
          </nav>

          <div className="mt-7 flex flex-col gap-5 md:mt-9 md:gap-6">
            <p className="font-lufga text-[11px] font-semibold uppercase leading-5 tracking-[0.18em] text-coral md:text-xs">
              {article.category}
            </p>

            <h1 className="max-w-[900px] font-lufga text-[30px] font-medium leading-[38px] tracking-[-0.03em] text-ink md:text-[42px] md:leading-[52px] lg:text-[52px] lg:leading-[62px]">
              {titleBefore}
              {hasHighlight && highlight ? (
                <span className="relative inline-block">
                  {highlight}
                  <Brush className="w-[120px] md:w-[160px] lg:w-[188px]" size="md" />
                </span>
              ) : null}
              {titleAfter}
            </h1>

            {article.excerpt ? (
              <p className="max-w-[760px] font-general text-[17px] font-medium leading-[28px] text-ink/80 md:text-[19px] md:leading-[32px]">
                {article.excerpt}
              </p>
            ) : null}

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-general text-sm leading-6 text-ink/60">
              <span>{article.author}</span>
              <span aria-hidden="true" className="text-ink/30">
                •
              </span>
              <time dateTime={article.publishedDate}>Published {publishedLabel}</time>
              <span aria-hidden="true" className="text-ink/30">
                •
              </span>
              <span>{readingTime} min read</span>
            </div>
          </div>
        </header>

        <figure className="mx-auto w-full max-w-[1120px] px-5 md:px-8">
          <div className="overflow-hidden rounded-[24px] bg-sky md:rounded-[32px]">
            <img
              className="aspect-[4/3] w-full object-cover md:aspect-[16/9]"
              src={article.featuredImage.src}
              alt={article.featuredImage.alt}
              width={article.featuredImage.width}
              height={article.featuredImage.height}
              loading="eager"
              decoding="async"
            />
          </div>
        </figure>

        <div className="mx-auto w-full max-w-[760px] px-5 pb-12 pt-10 md:px-8 md:pb-16 md:pt-14">
          <ArticleBody article={article} />

          <Button
            variant="text"
            className="mt-12 text-base font-medium leading-6 text-ink md:mt-14"
            href="/blog"
          >
            <span aria-hidden="true">←</span> Back to all articles
          </Button>
        </div>
      </article>

      {article.cta ? (
        <EditorialCta
          cardClassName="lg:min-h-[572px]"
          sectionClassName="lg:h-[668px]"
          headingClassName="max-w-[306px] md:max-w-[688px]"
          bodyClassName="max-w-[306px] md:max-w-[688px]"
          heading={article.cta.heading}
          body={<p>{article.cta.body}</p>}
          ctaLabel={article.cta.buttonLabel}
        />
      ) : null}

      <Footer />
    </main>
  );
};
