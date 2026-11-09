import { Brush } from "../../../../components/site/Brush";
import { RingCluster } from "../../../services/components/RingCluster";

export const WhoWeWorkWithHeroSection = (): JSX.Element => {
  return (
    <section className="w-full bg-cream md:px-8 md:pb-8 md:pt-3 lg:px-12 lg:pb-12">
      <div className="relative mx-auto flex h-[624px] w-full max-w-[1344px] flex-col overflow-hidden rounded-none bg-ink md:rounded-[32px] lg:h-[856px] lg:rounded-[48px]">
        <img
          className="absolute inset-0 h-full w-full object-cover"
          alt="Entrepreneurs having an informal discussion around a table"
          src="/images/hero-bg.jpg"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,5,13,0.96)_0%,rgba(3,9,22,0.9)_36%,rgba(4,11,24,0.66)_66%,rgba(6,16,38,0.36)_100%)]"
        />

        <RingCluster
          tone="#0053FA"
          className="left-[64%] top-[42%] hidden lg:block"
          rotation="rotate(-69.05deg)"
          width={713}
          height={752}
          ringWidth={583}
          ringHeight={583}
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
                <Brush className="w-[148px] lg:left-[calc(50%+51px)] lg:w-[240px] xl:w-[301px]" />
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
