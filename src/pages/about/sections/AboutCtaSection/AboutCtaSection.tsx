import { contactHref } from "../../../../lib/navigation";
import { Brush } from "../../../../components/site/Brush";
import { Button } from "../../../../components/ui/button";

/**
 * Closing call to action for the About page. Same artwork and copy as the home
 * page CTA, with the softened background used in the Figma about page.
 */
export const AboutCtaSection = (): JSX.Element => {
  return (
    <section
      id="contact"
      className="flex w-full justify-center bg-cream px-5 pb-16 pt-6 md:px-8 md:py-[72px] lg:px-[42px] lg:py-[72px]"
    >
      <div className="relative mx-auto w-full max-w-[1356px] overflow-hidden rounded-[32px] lg:h-[620px] lg:rounded-[48px]">
        <img
          className="absolute inset-0 h-full w-full object-cover object-[50%_30%]"
          src="/images/about/hero-cta-figma.jpg"
          alt="A team planning a brand and website project"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-[#02050d]/35 to-[#061026]/55" />

        <div className="relative z-10 mx-auto flex w-full max-w-[900px] flex-col items-center justify-center h-full gap-8 px-5 py-12 text-center md:px-12 md:py-16 lg:gap-12 lg:p-[72px]">
          <div className="mx-auto flex max-w-[708px] flex-col items-center justify-center gap-6 text-center">
            <h2 className="relative max-w-[640px] text-center font-lufga text-[32px] font-semibold leading-[43px] tracking-[-0.05em] text-white md:text-[44px] md:leading-[56px] lg:text-[56px] lg:leading-[64px]">
              Ready to strengthen your brand and grow your digital{" "}
              <span className="relative inline-block whitespace-nowrap">
                presence?
                <Brush className=" w-[150px] md:w-[190px] xl:w-[250px]" size="lg" />
              </span>
            </h2>
            <p className="mx-auto max-w-[570px] text-center font-general text-base font-medium leading-[30px] text-white lg:text-[18px]">
              You don&apos;t need to have everything figured out before reaching out.
              Tell us where you are, what you&apos;re working toward and what you&apos;d
              like to improve. We&apos;ll help you identify a sensible next step.
            </p>
          </div>

          <div className="flex w-full flex-col items-center justify-center gap-4 py-0 md:flex-row md:gap-8">
            <Button variant="secondary" className="w-full max-w-[320px] px-4 md:w-[285px]" href={contactHref}>
              Let&apos;s Talk About Your Business
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full max-w-[320px] border-white text-white hover:bg-white/10 md:w-[200px]"
              href={contactHref}
            >
              Contact Our Team
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
