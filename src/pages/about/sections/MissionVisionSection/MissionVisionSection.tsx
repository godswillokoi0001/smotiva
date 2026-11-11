const pillars = [
  {
    title: "Our mission",
    icon: "/images/icons/brand-building 1.svg",
    description:
      "To help businesses communicate their value, reach more customers and make it easier for those customers to connect with them through thoughtful strategy, creative work and practical digital solutions.",
  },
  {
    title: "Our vision",
    icon: "/images/icons/print 1.svg",
    description:
      "To become a trusted digital partner for businesses looking to strengthen their brands, reach wider audiences and build more accessible, effective digital presences.",
  },
];

export const MissionVisionSection = (): JSX.Element => {
  return (
    <section className="relative w-full overflow-hidden bg-ink">
      {/* Figma darkens this photo with an exposure filter of -0.57 on the image fill itself. */}
      <img
        className="pointer-events-none absolute left-0 top-0 h-full w-full max-w-none object-cover lg:left-[-29.17%] lg:top-[-62.97%] lg:h-[258.21%] lg:w-[166.67%]"
        style={{ filter: "brightness(0.674)" }}
        alt=""
        aria-hidden="true"
        src="/images/about/mission-bg.jpg"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 py-10 md:px-8 md:py-20 lg:px-12 lg:py-24">
        {/* Figma gives this panel a glass effect: a 20% coral tint over a heavily blurred backdrop. */}
        <div className="mx-auto flex w-full max-w-[1344px] items-center justify-center rounded-[24px] bg-coral/20 px-5 py-10 backdrop-blur-2xl md:px-10 md:py-16 lg:h-[502px] lg:rounded-[48px] lg:px-[10px] lg:py-24">
          <div className="flex w-full max-w-[1324px] flex-col gap-8 sm:flex-row lg:items-stretch lg:gap-8 lg:px-24">
            {pillars.map((pillar) => (
              <article
                key={pillar.title}
                className="flex w-full flex-1 flex-col items-start gap-6 rounded-[11px] border border-[#d8d8d8] bg-blush p-6 md:p-8 lg:h-[290px]"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-blush-deep">
                  <img
                    className="h-[38px] w-[38px] object-contain"
                    alt=""
                    aria-hidden="true"
                    src={pillar.icon}
                  />
                </span>
                <h3 className="font-lufga text-xl font-semibold leading-6 text-ink">
                  {pillar.title}
                </h3>
                <p className="font-general text-base font-normal leading-6 text-ink">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
