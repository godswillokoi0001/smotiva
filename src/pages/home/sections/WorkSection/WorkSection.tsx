import { Brush } from "../../../../components/site/Brush";
import { Reveal, TextReveal } from "../../../../components/site/anim";
import { Link } from "../../../../lib/router";

export const WorkSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-ink">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8 px-5 py-10 md:gap-10 md:px-8 md:py-14 lg:max-w-[1120px] lg:flex-row lg:px-0 lg:items-center lg:justify-between lg:gap-10 lg:py-[59px]">
        <Reveal>
          <h2 className="relative max-w-[450px] font-lufga text-[32px] font-semibold leading-10 text-cream lg:text-[48px] lg:leading-[56px]">
            <TextReveal text="Work that brings ideas to life" />
            <Brush size={152} x={0} className="hidden w-[110px] md:block lg:w-[152px]" />
          </h2>
        </Reveal>

        <Reveal delay={0.12} className="w-full lg:max-w-[527px]">
          <div className="flex w-full animate-breathe flex-col items-start gap-8 py-6 md:px-6 md:py-8 lg:h-[278px] lg:justify-between lg:px-[10px] lg:py-[10px]">
            <p className="w-full max-w-[500px] font-general text-base font-normal leading-7 text-cream lg:px-0 lg:text-[18px] lg:leading-[30px]">
              Every business has a different story to tell. Our job is to
              understand that story and help bring it to life through thoughtful
              branding, design and digital experiences.
              <br />
              Explore selected work to see how we approach real business needs,
              from brand identity to website design.
            </p>
            <Link
              className="inline-flex h-[60px] w-fit items-center justify-center whitespace-nowrap rounded-xl bg-brand px-5 font-lufga text-base font-semibold leading-7 text-white transition-transform duration-300 hover:-translate-y-0.5 md:w-full md:px-7 lg:w-[251px]"
              href="/case-studies"
            >
              Explore All Case Studies→
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
