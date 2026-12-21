/**
 * Literal Figma CSS.
 * Desktop: 1440x694 bg #FFFDF0, column center, padding 96px 48px, gap 96.
 * Background image 2400x1792 at left -420 top -437. Cream panel 1344x502
 * radius 24 padding 96px 10px. Row 1324 padding 10px 96px gap 32.
 * Cards 550x290 padding 32 gap 24 radius 11 bg #DBE7FF border #D8D8D8.
 * Icon wrap 56 radius 39 bg #FFFDF0; title Lufga 600 20/24;
 * body General 400 16/24.
 * Mobile: 390x770, padding 67px 20px 63px over photo; inset 350
 * padding 16 gap 32 radius 18 cream; cards 318x288 padding 20 gap 12,
 * title 20/26, body DM 16/24.
 */
const pillars = [
  {
    title: "Our mission",
    icon: "/images/icons/brand-building 1.svg",
    iconSize: 42,
    description:
      "To help businesses communicate their value clearly, reach the right audience, and create meaningful customer connections through thoughtful branding, digital strategy, and effective online experiences.",
  },
  {
    title: "Our vision",
    icon: "/images/icons/print 1.svg",
    iconSize: 34,
    description:
      "To become a trusted digital partner for businesses seeking stronger brands, greater visibility, connect to more customers, and more effective digital experiences that drive sustainable growth.",
  },
];

export const MissionVisionSection = (): JSX.Element => (
  <section className="relative w-full overflow-hidden bg-cream min-[390px]:max-[767px]:h-[770px] min-[1440px]:h-[694px]">
    <img
      className="pointer-events-none absolute inset-0 h-full w-full max-w-none object-cover lg:left-[-420px] lg:top-[-437px] lg:h-[1792px] lg:w-[2400px]"
      alt=""
      aria-hidden="true"
      src="/images/about/mission-bg.jpg"
    />
    <div className="relative z-[1] mx-auto flex w-full max-w-[1440px] flex-col items-center px-5 pb-[63px] pt-[67px] md:px-10 md:py-20 lg:px-12 lg:py-24">
      <div className="flex w-full max-w-[350px] flex-col gap-8 rounded-[18px] bg-cream p-4 md:max-w-[900px] md:p-10 lg:h-[502px] lg:w-[1344px] lg:max-w-none lg:items-center lg:justify-center lg:gap-[10px] lg:rounded-[24px] lg:px-[10px] lg:py-24">
        <div className="flex w-full flex-col gap-8 lg:w-[1324px] lg:flex-row lg:justify-center lg:px-24 lg:py-[10px]">
          {pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="flex flex-col items-start gap-3 rounded-[11px] border border-[#d8d8d8] bg-sky p-5 min-[390px]:max-[767px]:h-[288px] lg:h-[290px] lg:w-[550px] lg:shrink-0 lg:gap-6 lg:p-8"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[39px] bg-cream px-1 py-[14px]">
                <img
                  style={{ width: pillar.iconSize, height: pillar.iconSize }}
                  alt=""
                  aria-hidden="true"
                  src={pillar.icon}
                />
              </span>
              <div className="flex flex-col gap-2 lg:gap-6">
                <h3 className="font-lufga text-xl font-semibold leading-[26px] text-ink lg:leading-6">
                  {pillar.title}
                </h3>
                <p className="font-['DM_Sans',Helvetica] text-base font-normal leading-6 text-ink lg:font-general">
                  {pillar.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  </section>
);
