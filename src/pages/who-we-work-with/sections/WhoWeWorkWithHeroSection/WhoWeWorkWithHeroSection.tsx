import { Brush } from "../../../../components/site/Brush";
import { HeroScrim } from "../../../../components/site/HeroScrim";
import { RingCluster } from "../../../services/components/RingCluster";

export const WhoWeWorkWithHeroSection = (): JSX.Element => {
  return (
    <section className="w-full bg-cream md:px-8 md:pb-8 md:pt-3 lg:px-12 lg:pb-12">
      <div className="relative mx-auto flex h-[624px] w-full max-w-[1344px] flex-col overflow-hidden rounded-none bg-ink md:rounded-[32px] lg:h-[856px] lg:rounded-[48px]">
        <img
          className="absolute left-[-90.26%] top-[-21.47%] h-[103.04%] w-[295.13%] max-w-none object-cover lg:left-[-15.18%] lg:top-[-8.64%] lg:h-[110.05%] lg:w-[125.6%]"
          alt="Entrepreneurs having an informal discussion around a table"
          src="/images/hero-who.jpg"
        />
        <HeroScrim
          top="-48.25%"
          height="204.56%"
          mobile={{ left: "-56.41%", top: "-156.25%", width: "207.69%", height: "279.49%" }}
        />

        <RingCluster
          tone="#0053FA"
          className="left-[64.36%] top-[55.49%] hidden lg:block"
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

        <div className="relative z-10 flex w-full flex-col items-start gap-12 px-[30px] pb-10 pt-[176px] md:px-8 md:pb-12 md:pt-14 lg:px-[152px] lg:pb-0 lg:pt-[176px]">
          <h1 className="max-w-[778px] font-lufga text-[30px] font-medium leading-[36px] tracking-[-0.05em] text-cream md:text-[44px] md:leading-[54px] lg:text-[52px] lg:leading-[62px] xl:text-[64px] xl:leading-[72px]">
            Different businesses. Different stages.{" "}
            <span className="relative inline-block">
              One <span className="relative inline-block">
                thing in common.
                <Brush className=" w-[148px] lg:left-[calc(50%+51px)] lg:w-[240px] xl:w-[301px]" size="lg" />
              </span>
            </span>
          </h1>

          <div className="flex max-w-[700px] flex-col gap-6 font-general text-[15px] font-medium leading-[24px] text-cream md:gap-[30px] md:text-[17px] md:leading-[28px] xl:text-[18px] xl:leading-[30px]">
            <p>
              Every business has its own goals, challenges and plans for the future.
              So we don&apos;t believe in giving everyone the same solution.
            </p>
            <p>
              We want to understand what you&apos;re building, who you&apos;re trying
              to reach and what you need to improve. That way, the work we do fits
              your business rather than forcing your business to fit a template.
            </p>
            <p>Here&apos;s how we can help at different stages.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
