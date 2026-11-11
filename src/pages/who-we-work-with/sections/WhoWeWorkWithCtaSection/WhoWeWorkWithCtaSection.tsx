import { Link } from "../../../../lib/router";
import { contactHref } from "../../../../lib/navigation";
import { Brush } from "../../../../components/site/Brush";

export const WhoWeWorkWithCtaSection = (): JSX.Element => {
  return (
    <section
      id="contact"
      className="flex w-full justify-center bg-cream px-5 py-12 md:px-8 md:py-16 lg:px-[42px] lg:py-[72px]"
    >
      <div className="relative mx-auto min-h-[591px] w-full max-w-[1356px] overflow-hidden rounded-[24px] lg:min-h-[563px] lg:rounded-[48px]">
        <img
          className="absolute inset-0 h-full w-full object-cover"
          src="/images/cta-bg.jpg"
          alt="Illustration of people talking about a business"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-ink/35" />

        <div className="relative z-10 flex w-full flex-col items-center gap-[29px] px-5 py-[80px] text-center md:px-12 md:py-16 lg:gap-[54px] lg:px-12 lg:py-20">
          <div className="flex max-w-[708px] flex-col items-center gap-[37px]">
            <h2 className="relative max-w-[234px] text-center font-lufga text-[24px] font-medium leading-[32px] text-white md:max-w-[526px] md:text-[44px] md:leading-[56px] xl:text-[56px] xl:leading-[72px]">
              Not sure where{" "}
              <span className="relative inline-block whitespace-nowrap">
                your business fits?
                <Brush className=" w-[210px] xl:w-[289px]" size="lg" />
              </span>
            </h2>
            <p className="max-w-[234px] font-general text-base font-normal leading-[27px] text-white md:max-w-[570px] md:text-[18px]">
              You don&apos;t have to figure everything out before contacting us.
              Tell us about your business, what&apos;s working and what you&apos;d
              like to improve. We&apos;ll help you work out a sensible next step.
            </p>
          </div>

          <Link
            className="inline-flex h-[60px] w-[285px] items-center justify-center rounded-xl bg-coral px-4 font-lufga text-base font-semibold leading-7 text-white shadow-effect-shadow-small transition-colors hover:bg-coral/90"
            href={contactHref}
          >
            Let&apos;s Talk About Your Business
          </Link>
        </div>
      </div>
    </section>
  );
};
