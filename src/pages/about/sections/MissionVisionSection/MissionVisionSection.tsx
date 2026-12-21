const pillars = [
  {
    title: "Our mission",
    icon: "/images/icons/brand-building 1.svg",
    description:
      "To help businesses communicate their value clearly, reach the right audience, and create meaningful customer connections through thoughtful branding, digital strategy, and effective online experiences.",
  },
  {
    title: "Our vision",
    icon: "/images/icons/print 1.svg",
    description:
      "To become a trusted digital partner for businesses seeking stronger brands, greater visibility, connect to more customers, and more effective digital experiences that drive sustainable growth.",
  },
];

export const MissionVisionSection = (): JSX.Element => {
  return (
    <section className="relative w-full overflow-hidden bg-cream">
      {/* Figma darkens this photo with an exposure filter of -0.57 on the image fill itself. */}
      <img
        className="pointer-events-none absolute left-0 top-0 h-full w-full max-w-none object-cover lg:left-[-29.17%] lg:top-[-62.97%] lg:h-[258.21%] lg:w-[166.67%]"
        style={{ filter: "brightness(0.674)" }}
        alt=""
        aria-hidden="true"
        src="/images/about/mission-bg.jpg"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 py-14 md:px-8 md:py-24 lg:min-h-[694px] lg:px-12 lg:py-[96px]">
        {/* Figma places a solid cream panel over the darkened photo. */}
        <div className="mx-auto flex w-full max-w-[1344px] items-center justify-center rounded-[24px] bg-cream px-4 py-8 md:px-10 md:py-16 shadow-[0_24px_60px_rgba(6,16,38,0.18)] lg:h-[502px] lg:rounded-[48px] lg:px-[10px] lg:py-24">
          <div className="flex w-full max-w-[1324px] flex-col gap-6 lg:flex-row lg:items-stretch lg:gap-8 lg:px-24">
            {pillars.map((pillar) => (
              <article
                key={pillar.title}
                className="flex w-full flex-1 flex-col items-start gap-4 rounded-[11px] border border-[#d8d8d8] bg-sky p-6 md:p-8 lg:h-[290px] lg:p-7"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-cream">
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
                <p className="font-general text-base font-medium leading-[30px] lg:text-[18px] text-ink">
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
