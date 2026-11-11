import { Link } from "../../../../lib/router";
import { contactHref } from "../../../../lib/navigation";
import { Brush } from "../../../../components/site/Brush";

/**
 * Closing call to action for the About page. Same artwork and copy as the home
 * page CTA, with the softened background used in the Figma about page.
 */
export const AboutCtaSection = (): JSX.Element => {
  return (
    <section
      id="contact"
      className="flex w-full justify-center bg-cream px-5 pb-16 pt-6 md:px-8 md:py-[72px] lg:px-[42px]"
    >
      <div className="relative mx-auto w-full max-w-[1356px] overflow-hidden rounded-[32px] lg:min-h-[572px] lg:rounded-[48px]">
        <img
          className="absolute inset-0 h-full w-full object-cover"
          src="/images/cta-bg.jpg"
          alt="Illustration of a team planning a brand and website project"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-ink/45" />

        <div className="relative z-10 flex w-full flex-col items-center gap-8 px-5 py-12 text-center md:px-12 md:py-16 lg:gap-12 lg:py-20">
          <div className="flex max-w-[708px] flex-col items-center gap-6">
            <h2 className="relative max-w-[526px] text-center font-lufga text-[32px] font-medium leading-[43px] text-white md:text-[44px] md:leading-[56px] xl:text-[56px] xl:leading-[72px]">
              Let&apos;s talk about{" "}
              <span className="relative inline-block whitespace-nowrap">
                your business
                <Brush className=" w-[210px] xl:w-[289px]" size="lg" />
              </span>
            </h2>
            <p className="max-w-[570px] font-general text-base font-normal leading-[27px] text-white md:text-lg">
              You don&apos;t need to have everything figured out before reaching out.
              Tell us where you are, what you&apos;re working toward and what you&apos;d
              like to improve. We&apos;ll help you identify a sensible next step.
            </p>
          </div>

          <div className="flex w-full flex-col items-center justify-center gap-4 py-0 md:flex-row md:gap-8">
            <Link
              className="inline-flex h-[60px] w-[170px] items-center justify-center rounded-xl bg-coral px-4 font-lufga text-base font-semibold leading-7 text-white shadow-effect-shadow-small transition-colors hover:bg-coral/90 md:w-[285px]"
              href={contactHref}
            >
              <span className="md:hidden">Request Quote</span>
              <span className="hidden md:inline">
                Let&apos;s Talk About Your Business
              </span>
            </Link>
            <Link
              className="inline-flex h-[63px] w-[200px] items-center justify-center rounded-xl border-[1.5px] border-white px-7 font-lufga text-base font-semibold leading-7 text-white shadow-effect-shadow-small transition-colors hover:bg-white/10"
              href={contactHref}
            >
              Contact Our Team
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
