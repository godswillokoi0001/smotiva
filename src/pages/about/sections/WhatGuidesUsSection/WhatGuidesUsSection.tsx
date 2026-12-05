import { Brush } from "../../../../components/site/Brush";
import { SectionBackgroundGraphics } from "../../../../components/site/SectionBackgroundGraphics";

const principles = [
  {
    title: "Clarity",
    description:
      "We take time to understand the problem before deciding how to solve it.",
  },
  {
    title: "Intentionality",
    description:
      "We want every decision to serve a purpose, whether it’s a design choice, a message or a website feature.",
  },
  {
    title: "Structure",
    description:
      "We connect the pieces so the work feels consistent rather than scattered.",
  },
  {
    title: "Creativity",
    description:
      "We use creative thinking to communicate ideas, solve problems and help businesses stand out for the right reasons.",
  },
  {
    title: "Long-term value",
    description:
      "We consider how the work will serve the business beyond the day it is delivered.",
  },
];

export const WhatGuidesUsSection = (): JSX.Element => {
  return (
    <section className="relative w-full overflow-hidden bg-ink">
      <SectionBackgroundGraphics
        tone="blue"
        opacity={0.1}
        className="left-[-484px] top-[212px] hidden lg:block"
        positions={[
          { left: 198, top: 0 },
          { left: 140, top: 76 },
          { left: 70, top: 167 },
          { left: 0, top: 258 },
        ]}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 py-12 md:px-8 md:py-16 lg:px-[160px] lg:py-[96px]">
        <div className="flex w-full flex-col gap-10 lg:flex-row lg:items-start lg:justify-center lg:gap-[86px]">
          <h2 className="w-full font-lufga text-[32px] font-semibold leading-10 text-cream lg:max-w-[507px] lg:text-[44px] lg:leading-[52px] xl:text-[48px] xl:leading-[56px]">
            What guides our{" "}
            <span className="relative inline-block">
              work
              <Brush className=" w-[130px] lg:w-[152px]" size="md" />
            </span>
          </h2>

          <ul className="flex w-full flex-col gap-8 lg:w-[527px] lg:shrink-0 lg:pl-[10px] lg:pr-[60px] lg:pt-[10px]">
            {principles.map((principle) => (
              <li key={principle.title}>
                <h3 className="font-lufga text-xl font-semibold leading-[30px] text-cream">
                  {principle.title}
                </h3>
                <p className="font-general text-base font-normal leading-[30px] text-cream lg:text-[18px] lg:leading-[30px]">
                  {principle.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
