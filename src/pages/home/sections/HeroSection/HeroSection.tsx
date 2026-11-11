import { Button } from '../../../../components/ui/button';
import { Brush } from '../../../../components/site/Brush';
import { HeroScrim } from '../../../../components/site/HeroScrim';

export const HeroSection = (): JSX.Element => {
  return (
    <section className="w-full bg-cream lg:pb-12 lg:pt-0">
      <div className="mx-auto w-full max-w-[1440px] lg:px-12">
        <div className="relative mx-auto w-full max-w-[1344px] overflow-hidden bg-ink lg:flex lg:min-h-[720px] lg:flex-col lg:justify-end lg:rounded-[48px] xl:min-h-[1038px]">
          {/* 390px frame: the photo runs edge to edge behind the copy. */}
          <img
            className="absolute left-[-20.77%] top-[-23.94%] h-[87.53%] w-[131.79%] max-w-none object-cover lg:hidden"
            alt=""
            aria-hidden="true"
            src="/images/hero-home.jpg"
          />
          <img
            className="absolute left-0 top-0 hidden h-full w-full max-w-none object-cover lg:block xl:left-[-25.52%] xl:top-[-84.1%] xl:h-[231.21%] xl:w-[133.33%]"
            alt="Business professionals examining information together"
            src="/images/hero-home.jpg"
          />
          <HeroScrim
            top="-40.37%"
            height="168.69%"
            mobile={{
              left: "-201.79%",
              top: "-134.06%",
              width: "625.38%",
              height: "245.53%",
            }}
          />
          <img
            aria-hidden="true"
            alt=""
            className="pointer-events-none absolute left-[67.95%] top-[18%] w-[77px] select-none lg:hidden"
            src="/images/hero-badge.png"
          />

          <div className="relative z-10 flex w-full flex-col items-start gap-0 px-10 pb-[177px] pt-[341px] text-left lg:gap-8 lg:px-16 lg:pb-20 lg:pt-0 xl:px-[124px] xl:pb-[110px]">
            <h1 className="relative w-full max-w-[310px] font-lufga text-[32px] font-medium leading-[43px] tracking-[-0.05em] text-cream md:max-w-[620px] md:text-[44px] md:leading-[54px] lg:max-w-[760px] lg:text-[52px] lg:leading-[62px] xl:max-w-[941px] xl:text-[64px] xl:leading-[72px]">
              Let&apos;s help the right people find your business and make it{" "}
              <span className="relative inline-block">
                easier
                <Brush className="hidden w-[150px] lg:block xl:w-[181px]" size="md" />
              </span>{" "}
              for them to{" "}
              <span className="relative inline-block">
                reach you.
                <Brush className="w-[82px] lg:hidden" size="sm" />
                <Brush className="hidden w-[150px] md:w-[160px] lg:block xl:w-[170px]" size="md" />
              </span>
            </h1>

            <p className="mt-[119px] w-full max-w-[250px] font-general text-base font-medium leading-7 text-cream md:max-w-[560px] lg:mt-0 lg:max-w-[525px] lg:text-[17px] lg:leading-[28px] xl:text-lg xl:leading-[30px]">
              You&apos;ve built something valuable. Smotiva aligns your branding,
              website, and content to communicate your value clearly, strengthen
              your online presence, and make it easier for potential customers
              to connect with your business.
            </p>

            <div className="mt-[68px] flex w-full flex-col items-stretch gap-[66px] lg:mt-0 lg:flex-row lg:items-start lg:gap-12">
              <Button
                type="button"
                className="h-[60px] w-full rounded-xl bg-coral px-7 font-lufga text-base font-semibold leading-7 text-white shadow-effect-shadow-small hover:bg-coral/90 lg:max-w-[285px]"
              >
                Let&apos;s Talk About Your Business
              </Button>
              <Button
                type="button"
                className="inline-flex h-[63px] w-full rounded-xl border-[1.5px] border-cream bg-transparent px-7 font-lufga text-base font-semibold leading-7 text-cream shadow-effect-shadow-small hover:bg-cream/10 hover:text-cream lg:w-auto"
              >
                Explore Our Work
              </Button>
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
