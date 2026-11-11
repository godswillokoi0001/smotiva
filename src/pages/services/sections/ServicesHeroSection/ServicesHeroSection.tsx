import { Brush } from "../../../../components/site/Brush";
import { HeroScrim } from "../../../../components/site/HeroScrim";
import { RingCluster } from "../../components/RingCluster";

export const ServicesHeroSection = (): JSX.Element => {
  return (
    <section className="w-full bg-cream px-5 pb-8 pt-3 md:px-8 lg:px-12 lg:pb-12">
      <div className="relative mx-auto flex w-full max-w-[1344px] flex-col overflow-hidden rounded-[32px] bg-ink lg:h-[766px] lg:rounded-[48px]">
        <img
          className="absolute left-0 top-0 h-full w-full max-w-none object-cover lg:left-[-1.19%] lg:top-[-54.18%] lg:h-[240.47%] lg:w-[102.38%]"
          alt="Creative team collaborating around a table in a studio"
          src="/images/hero-services.jpg"
        />
        <HeroScrim top="-81.85%" height="228.59%" />

        <RingCluster
          tone="#0053FA"
          className="left-[64.36%] top-[57.05%] hidden lg:block"
          rotation="rotate(-1.21deg)"
          width={957}
          height={935}
          ringWidth={754}
          ringHeight={754}
          rings={[
            { left: 46, top: 0 },
            { left: 79, top: 53 },
            { left: 118, top: 117 },
            { left: 158, top: 181 },
          ]}
        />

        <div className="relative z-10 flex w-full flex-col items-start gap-12 px-5 pb-10 pt-12 md:px-8 md:pb-12 md:pt-14 lg:px-[157px] lg:pb-0 lg:pt-[174px]">
          <h1 className="max-w-[778px] font-lufga text-[32px] font-medium leading-[43px] tracking-[-0.05em] text-cream md:text-[44px] md:leading-[54px] lg:text-[52px] lg:leading-[62px] xl:text-[64px] xl:leading-[72px]">
            The right pieces. Working in the{" "}
            <span className="relative inline-block">
              same direction.
              <Brush className="left-[calc(50%+36px)] h-[12px] w-[180px] lg:w-[230px] xl:w-[301px]" />
            </span>
          </h1>

          <div className="flex max-w-[700px] flex-col gap-[30px] font-general text-base font-medium leading-7 text-cream md:text-[17px] md:leading-[28px] xl:text-lg xl:leading-[30px]">
            <p>
              Your branding, website and content all influence how people discover
              and experience your business. When they work together, people can
              understand what you offer more easily and know how to take the next
              step. When they don&apos;t, even good businesses can be overlooked.
            </p>
            <p>
              Smotiva helps businesses bring these pieces together through
              thoughtful strategy, design, website development, content and digital
              marketing.
              <br />
              You can work with us on a specific need or discuss a wider project.
              We&apos;ll help you determine what makes the most sense for your
              business.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
