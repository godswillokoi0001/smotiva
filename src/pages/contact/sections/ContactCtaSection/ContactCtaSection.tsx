import { Brush } from "../../../../components/site/Brush";
import { Link } from "../../../../lib/router";
import { contactHref } from "../../../../lib/navigation";

export const ContactCtaSection = (): JSX.Element => {
  return (
    <section
      id="contact"
      className="flex w-full justify-center bg-cream px-5 py-5 md:px-8 lg:px-[42px]"
    >
      <div className="relative mx-auto w-full max-w-[1356px] overflow-hidden rounded-[32px] lg:min-h-[572px] lg:rounded-[48px]">
        <img
          className="absolute inset-0 h-full w-full object-cover"
          src="/images/cta-bg.jpg"
          alt="Illustration of people talking about a business"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-ink/45" />

        <div className="relative z-10 flex w-full flex-col items-center gap-10 px-5 py-14 text-center md:px-12 md:py-16 lg:gap-[54px] lg:py-20">
          <div className="flex max-w-[708px] flex-col items-center gap-6">
            <h2 className="relative max-w-[526px] text-center font-lufga text-[32px] font-medium leading-[43px] text-white md:text-[44px] md:leading-[56px] xl:text-[56px] xl:leading-[72px]">
              Not sure what your business{" "}
              <span className="relative inline-block">needs?</span>
              <Brush className="hidden w-[210px] md:block xl:w-[289px]" />
            </h2>
            <p className="max-w-[570px] font-general text-base font-normal leading-[27px] text-white md:text-[18px]">
              You don&apos;t need to have the perfect brief or know all the
              right technical terms. You just need to tell us what you&apos;re
              trying to do.
            </p>
          </div>

          <Link
            className="inline-flex h-[60px] items-center justify-center rounded-xl bg-coral px-7 font-lufga text-base font-semibold leading-7 text-white shadow-effect-shadow-small transition-colors hover:bg-coral/90"
            href={contactHref}
          >
            Let&apos;s start there
          </Link>
        </div>
      </div>
    </section>
  );
};
