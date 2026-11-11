import { Brush } from "../../../../components/site/Brush";
import { SectionBackgroundGraphics } from "../../../../components/site/SectionBackgroundGraphics";

export const WhatWeBelieveSection = (): JSX.Element => {
  return (
    <section className="relative w-full overflow-hidden bg-brand">
      <SectionBackgroundGraphics
        tone="paleBlue"
        className="left-[50%] top-[56%] hidden lg:block"
        positions={[
          { left: 198, top: 0 },
          { left: 140, top: 76 },
          { left: 70, top: 167 },
          { left: 0, top: 258 },
        ]}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 py-12 md:px-8 md:py-16 lg:px-12 lg:py-[48px]">
        <div className="mx-auto flex w-full max-w-[1101px] flex-col items-center gap-10 lg:flex-row lg:items-center lg:gap-[86px]">
          <div className="flex w-full flex-col gap-6 lg:min-h-[521px] lg:max-w-[466px] lg:justify-center lg:gap-8">
            <h2 className="w-fit font-lufga text-[32px] font-semibold leading-10 text-cream lg:text-[44px] lg:leading-[52px] xl:text-[48px] xl:leading-[56px]">
              What we{" "}
              <span className="relative inline-block">
                believe
                <Brush className=" w-[150px] lg:w-[170px]" size="md" />
              </span>
            </h2>
            <h3 className="font-lufga text-xl font-medium leading-8 text-cream lg:text-2xl">
              Clarity in direction.
            </h3>
            <div className="flex flex-col gap-[30px] font-general text-base font-normal leading-[30px] text-sky lg:text-[18px] lg:leading-[30px]">
              <p>
                Good work starts with understanding what you&apos;re trying to
                achieve. When the direction is clear, it becomes easier to make
                decisions about your brand, your website, your content and the way
                you connect with your audience.
              </p>
              <p>
                We don&apos;t believe every business needs the same solution. We
                believe every business deserves a solution that makes sense for
                where it is and where it wants to go.
              </p>
            </div>
          </div>

          <div className="w-full overflow-hidden rounded-[24px] lg:h-[393px] lg:w-[549px] lg:shrink-0 lg:rounded-[32px]">
            <img
              className="h-full w-full object-cover"
              alt="Three people reviewing brand concepts and layouts at a table"
              src="/images/about/what-we-believe.jpg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
