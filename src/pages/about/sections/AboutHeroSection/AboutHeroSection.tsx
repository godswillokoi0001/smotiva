import { Brush } from "../../../../components/site/Brush";
import { HeroScrim } from "../../../../components/site/HeroScrim";
import { RingCluster } from "../../../services/components/RingCluster";

export const AboutHeroSection = (): JSX.Element => {
  return (
    <section className="w-full bg-cream px-5 pb-8 pt-3 md:px-8 lg:px-12 lg:pb-12">
      <div className="relative mx-auto flex w-full max-w-[1344px] flex-col overflow-hidden rounded-[32px] bg-ink lg:h-[682px] lg:rounded-[48px]">
        <img
          className="absolute left-0 top-0 h-full w-full max-w-none object-cover lg:left-[-1.19%] lg:top-[-69.06%] lg:h-[270.09%] lg:w-[102.38%]"
          alt="Business professionals examining a website together"
          src="/images/hero-about.jpg"
        />
        <HeroScrim top="-107.48%" height="256.74%" />

        <RingCluster
          tone="#FF5757"
          className="left-[51.56%] top-[65.4%] hidden lg:block"
          rotation="rotate(-0.96deg)"
          width={1136}
          height={1126}
          ringWidth={901}
          ringHeight={901}
          rings={[
            { left: 82, top: 0 },
            { left: 103, top: 66 },
            { left: 129, top: 145 },
            { left: 154, top: 225 },
          ]}
        />

        <div className="relative z-10 flex w-full flex-col items-start gap-8 px-5 pb-10 pt-12 md:px-8 md:pb-12 md:pt-14 lg:gap-12 lg:px-[138px] lg:pb-0 lg:pt-[206px]">
          <h1 className="max-w-[778px] font-lufga text-[32px] font-medium leading-[43px] tracking-[-0.05em] text-cream md:text-[44px] md:leading-[54px] lg:text-[52px] lg:leading-[62px] xl:text-[64px] xl:leading-[72px]">
            Good businesses deserve to be{" "}
            <span className="relative inline-block">
              understood.
              <Brush className="h-[12px] w-[180px] lg:w-[230px] xl:w-[301px]" />
            </span>
          </h1>

          <div className="flex max-w-[700px] flex-col gap-[30px] font-general text-base font-medium leading-7 text-cream md:text-[17px] md:leading-[28px] xl:text-lg xl:leading-[30px]">
            <p>
              Smotiva is a digital agency helping businesses communicate their
              value, strengthen their online presence and connect with more
              customers through branding, website design and digital solutions.
            </p>
            <p>
              When people understand what your business offers and can reach you
              easily, it becomes easier for them to take the next step. That&apos;s
              why we believe your branding, website and communication should
              work together.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
