import { contactHref } from "../../../../lib/navigation";
import { Button } from "../../../../components/ui/button";

/**
 * Literal Figma CSS.
 * Desktop: frame 1356x764 padding 72px 0 centered; card 1356x620
 * radius 48, column center, padding 80px 48px, gap 48; image 1476x824
 * at left -60 top -72 (no overlay in Figma); header 708 padding 10
 * gap 24; H2 688 Lufga 600 56/64 center white; body 570 General 400
 * 18/27 center; single primary button 285x60 #FF5757 radius 12 padding 16px 28px,
 * centered, row padding 16px 0; label Lufga 600 16/28.
 * Mobile: 390x646, padding 0 20px 32px; card 350x614 radius 24,
 * padding 48px 22px, gap 26, space-between; copy 306 gap 32; H2 32/40
 * center; body 324 DM 16/25 center; single centered button.
 */
export const AboutCtaSection = (): JSX.Element => (
  <section
    id="contact"
    className="flex w-full justify-center bg-cream px-5 pb-8 md:px-10 md:py-16 lg:px-[42px] lg:py-[72px] min-[390px]:max-[767px]:h-[646px] lg:h-[764px]"
  >
    <div className="relative flex w-full max-w-[350px] flex-col items-center justify-between gap-[26px] overflow-hidden rounded-[24px] px-[22px] py-12 min-[390px]:max-[767px]:h-[614px] md:max-w-[900px] md:px-12 md:py-16 lg:h-[620px] lg:w-[1356px] lg:max-w-none lg:justify-center lg:gap-12 lg:rounded-[48px] lg:px-12 lg:py-20">
      <img
        className="absolute inset-0 h-full w-full max-w-none object-cover lg:left-[-60px] lg:top-[-72px] lg:h-[824px] lg:w-[1476px]"
        src="/images/about/hero-cta-figma.jpg"
        alt="A team planning a brand and website project"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(2,5,13,0.62) 0%, rgba(6,16,38,0.74) 45%, rgba(2,5,13,0.88) 100%)",
        }}
      />
      <div className="relative z-[1] flex w-[306px] max-w-full flex-col items-center gap-8 text-center lg:w-[708px] lg:gap-6 lg:p-[10px]">
        <h2 className="font-lufga text-[32px] font-semibold leading-10 text-white md:text-[44px] md:leading-[52px] lg:h-48 lg:w-[688px] lg:text-[56px] lg:leading-[64px]">
          Ready to strengthen your brand and grow your digital presence?
        </h2>
        <p className="w-[324px] max-w-full font-['DM_Sans',Helvetica] text-base font-normal leading-[25px] text-white lg:h-[81px] lg:w-[570px] lg:font-general lg:text-[18px] lg:leading-[27px]">
          You don&apos;t need to have everything figured out before reaching
          out. Tell us where you are, what you&apos;re working toward and what
          you&apos;d like to improve. We&apos;ll help you identify a sensible
          next step.
        </p>
      </div>
      <div className="relative z-[2] flex flex-col items-center justify-center lg:py-4">
        <Button
          variant="secondary"
          className="h-[60px] w-[285px] rounded-[12px] px-7 text-base font-semibold leading-7"
          href={contactHref}
        >
          Let&apos;s Talk About Your Business
        </Button>
      </div>
    </div>
  </section>
);
