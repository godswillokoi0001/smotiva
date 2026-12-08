const topics = [
  {
    title: "Branding & Identity",
    body: "Understand what makes a brand recognisable, how to build a consistent identity and when it might be time to rethink your current one.",
  },
  {
    title: "Website Design",
    body: "Learn how to make your website clearer, easier to use and more useful to your business goals.",
  },
  {
    title: "Content & Communication",
    body: "Find practical ways to explain what your business does, communicate its value and maintain a consistent voice.",
  },
  {
    title: "Digital Growth",
    body: "Explore the role your brand and online presence play as your business develops.",
  },
];

/**
 * The four blog topics, two per row, each with its own illustration.
 *
 * None of these categories has a published article yet, so the cards are
 * deliberately not links: no topic sends visitors to an article it does not
 * contain. Turn a card back into a link once its first article is published.
 */
export const TopicGridSection = (): JSX.Element => (
  <section className="w-full bg-cream lg:min-h-[1303px] lg:pb-12 lg:pt-12">
    <div className="mx-auto w-full max-w-[990px] px-5 md:px-8 lg:px-0">
      <div className="flex flex-col gap-6 lg:gap-[10px]">
        {[topics.slice(0, 2), topics.slice(2)].map((row, rowIndex) => (
          <div
            key={rowIndex}
            className={`flex flex-col gap-6 md:flex-row lg:gap-[90px] lg:pt-[10px] ${rowIndex === 0 ? "lg:min-h-[599px]" : "lg:min-h-[556px]"}`}
          >
            {row.map((topic) => (
              <div
                key={topic.title}
                className="flex w-full flex-col gap-6 rounded-[24px] p-[10px] md:w-1/2 lg:w-[450px] lg:gap-[43px]"
              >
                <h2 className="font-lufga text-[28px] font-semibold leading-9 text-ink md:text-[32px] md:leading-[48px] lg:text-[32px] lg:leading-[56px]">
                  {topic.title}
                </h2>
                <p className="font-general text-base font-normal leading-[27px] text-ink md:text-[18px] md:leading-[30px]">
                  {topic.body}
                </p>
                <p className="font-lufga text-[11px] font-semibold uppercase leading-5 tracking-[0.18em] text-ink/45 md:text-xs">
                  Articles coming soon
                </p>
                <div className="h-[260px] w-full overflow-hidden rounded-[32px] md:h-[300px] lg:h-[314px]">
                  <img
                    className="h-full w-full object-cover"
                    src="/images/blog/topics.jpg"
                    alt={`${topic.title} topic illustration`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  </section>
);
