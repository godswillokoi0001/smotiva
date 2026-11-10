import { Link } from "../../../lib/router";

const articles = Array.from({ length: 4 }, () => ({
  title: "Website Design",
  body: "Learn how to make your website clearer, easier to use and more useful to your business goals.",
}));

/** The overflowing row of article cards, clipped at both edges as in Figma. */
export const LatestSection = (): JSX.Element => (
  <section className="w-full overflow-hidden bg-cream lg:flex lg:h-[695px] lg:items-center">
    <div className="mx-auto w-full max-w-[1440px] px-5 py-12 md:px-8 md:py-16 lg:px-0 lg:py-0">
      <div className="flex flex-col gap-8 md:grid md:grid-cols-2 lg:flex lg:flex-row lg:flex-nowrap lg:justify-center lg:gap-[38px]">
        {articles.map((article, index) => (
          <Link
            key={index}
            className="flex w-full shrink-0 flex-col gap-6 p-[10px] transition-opacity hover:opacity-90 md:w-full lg:w-[450px] lg:gap-[43px]"
            href="/blog"
          >
            <h3 className="font-lufga text-[28px] font-semibold leading-9 text-ink md:text-[32px] md:leading-[48px] lg:text-[32px] lg:leading-[56px]">
              {article.title}
            </h3>
            <p className="font-general text-base font-normal leading-[27px] text-ink md:text-[18px] md:leading-[30px] lg:min-h-[90px]">
              {article.body}
            </p>
            <div className="h-[213px] w-full max-w-[305px] overflow-hidden rounded-[32px]">
              <img
                className="h-full w-full object-cover"
                src="/images/blog/topics.jpg"
                alt="Website design article illustration"
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);
