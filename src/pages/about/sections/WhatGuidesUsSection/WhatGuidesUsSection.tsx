import { Brush } from "../../../../components/site/Brush";
import { SectionBackgroundGraphics } from "../../../../components/site/SectionBackgroundGraphics";

const principles = [
  {
    title: "Strategy First",
    description:
      "We take the time to understand the challenge before creating solutions.",
  },
  {
    title: "Purposeful Design",
    description:
      "Every design decision should contribute to a meaningful business objective.",
  },
  {
    title: "Consistency Matters",
    description:
      "Strong brands create cohesive experiences wherever customers engage with them.",
  },
  {
    title: "Creative Problem Solving",
    description:
      "We use creativity to communicate ideas, solve challenges, and help businesses stand out for the right reasons.",
  },
  {
    title: "Long-Term Thinking",
    description:
      "We build solutions that continue creating value long after launch.",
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

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 py-12 md:px-8 md:py-16 lg:min-h-[804px] lg:px-[160px] lg:py-[92px]">
        <div className="flex w-full flex-col gap-10 lg:flex-row lg:items-start lg:justify-center lg:gap-[86px]">
          <h2 className="w-full font-lufga text-[32px] font-semibold leading-10 tracking-[-0.05em] text-cream lg:max-w-[507px] lg:text-[44px] lg:leading-[52px] xl:text-[48px] xl:leading-[56px]">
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
                <p className="font-general text-base font-medium leading-[30px] text-cream lg:text-[18px] lg:leading-[30px]">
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
