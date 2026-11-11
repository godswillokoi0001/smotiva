import { Button } from '../../../../components/ui/button';
import { Brush } from '../../../../components/site/Brush';
import { HeroScrim } from '../../../../components/site/HeroScrim';

export const HeroSection = (): JSX.Element => {
  return (
    <section className="w-full bg-cream pb-8 pt-5 md:pb-10 md:pt-6 lg:pb-12 lg:pt-0">
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-8 lg:px-12">
        <div className="relative mx-auto w-full max-w-[1344px] lg:flex lg:min-h-[720px] lg:flex-col lg:justify-end lg:overflow-hidden lg:rounded-[48px] xl:min-h-[1038px]">
          <img
            className="absolute left-0 top-0 hidden h-full w-full max-w-none object-cover lg:block xl:left-[-25.52%] xl:top-[-84.1%] xl:h-[231.21%] xl:w-[133.33%]"
            alt="Business professionals examining information together"
            src="/images/hero-home.jpg"
          />
          <HeroScrim top="-40.37%" height="168.69%" />

          <div className="relative z-10 flex w-full flex-col items-center gap-8 text-center lg:items-start lg:gap-8 lg:px-16 lg:pb-20 lg:text-left xl:px-[124px] xl:pb-[110px]">
            <h1 className="relative w-full max-w-[326px] font-lufga text-[32px] font-medium leading-[43px] tracking-[-0.05em] text-ink md:max-w-[620px] md:text-[44px] md:leading-[54px] lg:max-w-[760px] lg:text-[52px] lg:leading-[62px] lg:text-cream xl:max-w-[941px] xl:text-[64px] xl:leading-[72px]">
              Let&apos;s help the right people find your business and make it{" "}
              <span className="relative inline-block">
                easier
                <Brush className="hidden w-[150px] lg:block xl:w-[181px]" size="md" />
              </span>{" "}
              for them to{" "}
              <span className="relative inline-block">
                reach you.
                <Brush className="mt-[0.04em] w-[150px] md:w-[160px] xl:w-[170px]" size="md" />
              </span>
            </h1>

            <p className="w-full max-w-[318px] font-general text-sm font-medium leading-6 text-ink md:max-w-[560px] md:text-base md:leading-7 lg:max-w-[525px] lg:text-[17px] lg:leading-[28px] lg:text-cream xl:text-lg xl:leading-[30px]">
              You&apos;ve built something valuable. Smotiva aligns your branding,
              website, and content to communicate your value clearly, strengthen
              your online presence, and make it easier for potential customers
              to connect with your business.
            </p>

            <div className="flex w-full flex-col items-center gap-8 pt-2 lg:flex-row lg:items-start lg:gap-12 lg:pt-0">
              <Button
                type="button"
                className="h-[60px] w-full max-w-[285px] rounded-xl bg-coral px-7 font-lufga text-base font-semibold leading-7 text-white shadow-effect-shadow-small hover:bg-coral/90"
              >
                Let&apos;s Talk About Your Business
              </Button>
              <Button
                type="button"
                className="hidden h-[63px] rounded-xl border-[1.5px] border-cream bg-transparent px-7 font-lufga text-base font-semibold leading-7 text-cream shadow-effect-shadow-small hover:bg-cream/10 hover:text-cream lg:inline-flex"
              >
                Explore Our Work
              </Button>
            </div>

            <div className="relative mt-2 aspect-[318/297] w-full max-w-[318px] overflow-hidden rounded-[24px] md:max-w-[520px] lg:hidden">
              <img
                className="h-full w-full object-cover"
                alt="Business professionals examining information together"
                src="/images/hero-home.jpg"
              />
              {/* Same navy fade the 390px frame layers over this hero photo. */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent from-[17%] via-[#061026]/35 to-[#061026]/85"
              />
              <img
                aria-hidden="true"
                alt=""
                className="pointer-events-none absolute left-[62.8%] top-[18%] w-[24%] select-none"
                src="/images/hero-badge.png"
              />
            </div>
          </div>

          <img
            aria-hidden="true"
            alt=""
            className="pointer-events-none absolute bottom-[149px] right-[144px] z-10 hidden w-[168px] select-none lg:block"
            src="/images/hero-badge.png"
          />
        </div>
      </div>
    </section>
  );
};
