import { Brush } from "../../../../components/site/Brush";
import { Reveal, TextReveal } from "../../../../components/site/anim";
import { Link } from "../../../../lib/router";

export const AboutSection = (): JSX.Element => {
  return (
    <section id="about" className="relative w-full overflow-hidden bg-ink">
      <div className="relative z-10 mx-auto grid w-full max-w-[1156px] grid-cols-1 items-center gap-12 px-5 pb-12 pt-20 md:px-8 md:py-16 lg:grid-cols-[500px_minmax(0,570px)] lg:px-0 lg:justify-between lg:gap-[86px] lg:py-[75px]">
        <div className="order-2 flex w-full max-w-[500px] flex-col items-start md:order-1">
          <Reveal>
            <h2 className="relative font-lufga text-[32px] font-semibold leading-10 text-cream lg:text-[48px] lg:leading-[56px]">
              <TextReveal text="Meet Smotiva" />
              <Brush
                size={170}
                x={140}
                className="left-[84px] w-[130px] translate-x-0 lg:w-[170px]"
              />
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <h3 className="relative mt-4 max-w-[366px] font-lufga text-xl font-medium leading-8 text-cream lg:mt-[48px] lg:text-[24px] lg:leading-[32px]">
              A digital agency that looks beyond the design.
            </h3>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mt-6 max-w-[500px] font-general text-base font-normal leading-[30px] text-sky lg:mt-[48px] lg:text-[18px] lg:leading-[30px]">
              <span className="font-semibold text-cream">Smotiva Digital Ltd</span>{" "}
              is a digital agency helping businesses strengthen their brands,
              improve their online presence and connect with more customers
              through strategy, design, websites, content and digital marketing.
              <br />
              We start by understanding what your business wants to achieve, then
              bring the right pieces together. The goal is to help people
              understand what you offer, see why it matters and find it easier to
              take the next step.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <Link
              className="mt-8 inline-flex h-[59px] w-fit items-center justify-center rounded-xl border-[1.5px] border-cream px-7 lg:mt-[48px] font-general text-base font-medium leading-6 text-cream transition-colors duration-300 hover:bg-cream hover:text-ink"
              href="/about"
            >
              Get to Know Smotiva→
            </Link>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="order-1 w-full px-0 md:order-2 md:px-0">
          <div className="relative aspect-[1.1] w-full overflow-hidden rounded-[24px] md:aspect-auto lg:h-[464px] lg:rounded-[32px]">
            <img
              className="h-full w-full object-cover lg:absolute lg:left-[-1.75%] lg:top-[-7.97%] lg:h-[110.34%] lg:w-[120.35%] lg:max-w-none"
              src="/images/v2/meet-smotiva.jpg?v=2"
              alt="Illustration of the Smotiva team talking through a project"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
};
