import { Brush } from "../../../../components/site/Brush";
import { HeroScrim } from "../../../../components/site/HeroScrim";
import { RingCluster } from "../../../services/components/RingCluster";

export const AboutHeroSection = (): JSX.Element => {
  return (
    <section className="w-full bg-cream px-5 pb-10 pt-3 lg:px-12 lg:pb-12">
      <div className="relative mx-auto flex min-h-[560px] w-full max-w-[1344px] flex-col overflow-hidden rounded-[24px] bg-ink lg:h-[730px] lg:rounded-[48px]">
        <img
          className="absolute left-[-10.77%] top-[-21.97%] h-[135.19%] w-[147.69%] max-w-none object-cover lg:left-[-1.19%] lg:top-[-69.06%] lg:h-[270.09%] lg:w-[102.38%]"
          alt="Business professionals examining a website together"
          src="/images/hero-about.jpg"
          style={{ filter: "brightness(0.8)" }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#02050d]/35 via-[#02050d]/30 to-[#061026]/70" />
        <HeroScrim
          top="-107.48%"
          height="256.74%"
          mobile={{ left: "-52.31%", top: "-32.68%", width: "214.87%", height: "144.65%", rotate: "0deg" }}
        />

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

        <div className="relative z-10 flex w-full flex-col items-start gap-10 px-5 pb-12 pt-16 lg:gap-20 lg:px-[138px] lg:pb-0 lg:pt-[172px]">
          <h1 className="max-w-[954px] font-lufga text-[32px] font-bold leading-[43px] tracking-[-0.05em] text-cream md:text-[44px] md:leading-[54px] lg:text-[64px] lg:leading-[72px]">
            Helping businesses become easier to understand, easier to find, and
            easier to{" "}
            <span className="relative inline-block">
              choose.
              <Brush className=" w-[120px] lg:w-[190px] xl:w-[230px]" size="lg" />
            </span>
          </h1>

          <div className="flex max-w-[700px] flex-col gap-[30px] font-general text-base font-medium leading-7 text-cream md:text-[17px] md:leading-[28px] xl:text-lg xl:leading-[30px]">
            <p>
              Smotiva is a branding and digital agency that helps businesses
              communicate their value with clarity. Through strategic branding,
              websites development, SEO, content, and digital solutions, we help
              businesses strengthen their online presence and create meaningful
              connections with the people they serve.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
