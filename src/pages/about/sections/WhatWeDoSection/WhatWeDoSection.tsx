/**
 * Literal Figma CSS.
 * Desktop: 1440x1558 bg #EDEDED, column center, padding 96px 48px 0,
 * gap 96. Intro 556x178 gap 32 center (H2 48/56, body 556 General 400
 * 18/30 center). Navy panel 1514x1188 radius 48 padding 96px 10px gap 52
 * (wider than frame, clipped). Rows 1356 padding 10 gap 32; cards 352
 * padding 32 gap 24 radius 11 bg #DBE7FF — row 1 height 362 border
 * #061026, row 2 height 338 border #D8D8D8. Icon wrap 56 radius 39
 * padding 14px 4px bg #DBE7FF; title Lufga 600 20/24; body General 400
 * 16/24. Closing 704 General 400 18/30 center cream.
 * Mobile: 390x2318, padding 44px 0 0, gap 30; intro padding 24 gap 12
 * left (H2 32/40, body DM 16/25); navy full-bleed padding 32px 24px 76px
 * gap 38; cards column gap 32, padding 20 gap 12, heights
 * 264/266/314/240/240/264, title 20/26, body DM 16/24; closing DM 16/25
 * center. Circles groups display:none.
 */
import { Search } from "lucide-react";

const services = [
  {
    title: "Brand Strategy & Identity",
    icon: "/images/icons/brand-building 1.svg",
    iconSize: 42,
    bodyWidth: 286,
    flipY: false,
    mobileHeight: "min-[390px]:max-[767px]:h-[264px]",
    description:
      "Build a strong foundation with a clear brand strategy, positioning, messaging, and visual identity that helps people recognize, trust, and remember your business.",
  },
  {
    title: "Website Design & Development",
    icon: "/images/icons/coding 1.svg",
    iconSize: 34,
    bodyWidth: 286,
    flipY: false,
    mobileHeight: "min-[390px]:max-[767px]:h-[266px]",
    description:
      "Create websites that not only look professional but clearly communicate your value, improve user experience, and encourage visitors to take action.",
  },
  {
    title: "Search Engine Optimization (SEO)",
    icon: null,
    iconSize: 34,
    bodyWidth: 286,
    flipY: false,
    mobileHeight: "min-[390px]:max-[767px]:h-[314px]",
    description:
      "Increase your visibility on search engines and help potential customers discover your business through technical SEO, on-page optimisation, keyword strategy, local SEO, and performance improvements.",
  },
  {
    title: "Content Creation",
    icon: "/images/icons/creative (1) 1.svg",
    iconSize: 36,
    bodyWidth: 257,
    flipY: true,
    mobileHeight: "min-[390px]:max-[767px]:h-[240px]",
    description:
      "Connect with your audience through engaging graphics, videos, photography, and written content that supports your brand message and marketing goals.",
  },
  {
    title: "Brand Communication",
    icon: "/images/icons/content-creator 1.svg",
    iconSize: 34,
    bodyWidth: 286,
    flipY: false,
    mobileHeight: "min-[390px]:max-[767px]:h-[240px]",
    description:
      "Maintain a consistent voice across your website, social media, marketing materials, and customer interactions to strengthen trust and recognition.",
  },
  {
    title: "Digital Marketing",
    icon: "/images/icons/promotion 1.svg",
    iconSize: 34,
    bodyWidth: 272,
    flipY: false,
    mobileHeight: "min-[390px]:max-[767px]:h-[264px]",
    description:
      "Reach the right people through targeted campaigns, social media marketing, paid advertising, and digital strategies designed to generate awareness, leads, and business growth.",
  },
];

export const WhatWeDoSection = (): JSX.Element => (
  <section className="w-full overflow-hidden bg-[#ededed] min-[390px]:max-[767px]:h-[2318px] lg:h-[1558px]">
    <div className="mx-auto flex w-full max-w-[1440px] flex-col items-stretch gap-[30px] pt-11 md:items-center md:gap-16 md:px-10 md:pt-16 lg:gap-24 lg:px-12 lg:pt-24">
      <div className="flex flex-col gap-3 px-6 md:w-[556px] md:items-center md:gap-8 md:px-0 md:text-center">
        <h2 className="font-lufga text-[32px] font-semibold leading-10 text-ink lg:h-14 lg:w-[299px] lg:text-[48px] lg:leading-[56px]">
          What We Do
        </h2>
        <p className="font-['DM_Sans',Helvetica] text-base font-normal leading-[25px] text-ink lg:h-[90px] lg:w-[556px] lg:font-general lg:text-[18px] lg:leading-[30px]">
          We help businesses create a consistent, strategic, and
          results-driven digital presence through a combination of branding,
          design, technology, and marketing.
        </p>
      </div>

      <div className="flex w-full flex-col items-center gap-[38px] bg-ink px-6 pb-[76px] pt-8 md:rounded-[48px] md:px-10 md:py-16 lg:w-[1514px] lg:shrink-0 lg:gap-[52px] lg:px-[10px] lg:py-24 lg:h-[1188px]">
        <ul className="flex w-full flex-col gap-8 lg:w-[1356px] lg:flex-row lg:flex-wrap lg:justify-center lg:gap-8 lg:p-[10px]">
          {services.map((service, index) => (
            <li
              key={service.title}
              className={`flex flex-col items-start gap-3 rounded-[11px] border bg-sky p-5 lg:w-[352px] lg:shrink-0 lg:gap-6 lg:p-8 ${service.mobileHeight} ${
                index < 3
                  ? "border-ink lg:h-[362px]"
                  : "border-[#d8d8d8] lg:h-[338px]"
              }`}
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[39px] bg-sky px-1 py-[14px]">
                {service.icon ? (
                  <img
                    className={service.flipY ? "-scale-y-100" : ""}
                    style={{ width: service.iconSize, height: service.iconSize }}
                    alt=""
                    aria-hidden="true"
                    src={service.icon}
                  />
                ) : (
                  <Search
                    size={service.iconSize}
                    strokeWidth={1.5}
                    className="text-ink"
                    aria-hidden="true"
                  />
                )}
              </span>
              <div className="flex flex-col gap-2 lg:gap-6">
                <h3 className="font-lufga text-xl font-semibold leading-[26px] text-ink lg:leading-6">
                  {service.title}
                </h3>
                <p
                    className="font-['DM_Sans',Helvetica] text-base font-normal leading-6 text-ink lg:max-w-[var(--bw)] lg:font-general"
                    style={{ "--bw": `${service.bodyWidth}px` } as React.CSSProperties}
                  >
                  {service.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <p className="text-center font-['DM_Sans',Helvetica] text-base font-normal leading-[25px] text-cream lg:h-[152px] lg:w-[704px] lg:font-general lg:text-[18px] lg:leading-[30px]">
          Every service works together to create a stronger, more cohesive
          brand presence. By aligning strategy, design, content, SEO, and
          digital marketing, we help businesses communicate clearly, attract
          the right audience, and grow with confidence.
        </p>
      </div>
    </div>
  </section>
);
