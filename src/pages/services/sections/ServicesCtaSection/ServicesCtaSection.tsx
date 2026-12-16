import { contactHref } from "../../../../lib/navigation";
import { Brush } from "../../../../components/site/Brush";
import { Button } from "../../../../components/ui/button";

export const ServicesCtaSection = (): JSX.Element => {
  return (
    <section
      id="contact"
      className="flex w-full justify-center bg-cream px-5 py-12 md:px-8 md:py-16 lg:px-[42px] lg:py-[72px]"
    >
      <div className="relative mx-auto w-full max-w-[1356px] overflow-hidden rounded-[32px] lg:min-h-[656px] lg:rounded-[48px]">
        <img
          className="absolute inset-0 h-full w-full object-cover"
          style={{ filter: "brightness(0.5) contrast(0.9)" }}
          src="/images/v2/cta-warehouse.jpg"
          alt=""
          aria-hidden="true"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/50 to-ink/80"
        />

        <div className="relative z-10 flex w-full flex-col items-center gap-8 px-5 py-16 text-center md:px-12 md:py-20 lg:gap-[95px] lg:px-12 lg:pb-[50px] lg:pt-20">
          <div className="flex max-w-[708px] flex-col items-center gap-6 lg:gap-[37px]">
            <h2 className="relative max-w-[526px] text-center font-lufga text-[32px] font-medium leading-[43px] text-white md:text-[44px] md:leading-[56px] xl:text-[56px] xl:leading-[72px]">
              Not sure what your{" "}
              <span className="relative inline-block whitespace-nowrap">
                business needs?
                <Brush className="w-[210px] xl:w-[289px]" size="lg" />
              </span>
            </h2>
            <p className="max-w-[570px] font-general text-base font-normal leading-[27px] text-white md:text-lg">
              That&apos;s completely fine. You may know your website needs work
              without knowing whether the real issue is the design, the messaging
              or the structure. Or you may want to improve your brand but
              aren&apos;t sure where to begin. Tell us what&apos;s happening in your
              business. We&apos;ll discuss your goals and help you identify a
              practical starting point.
            </p>
          </div>

          <div className="flex w-full flex-col items-center justify-center gap-4 md:flex-row md:gap-8">
            <Button variant="secondary" className="w-[285px] px-4" href={contactHref}>
              Let&apos;s Talk About Your Business
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-[200px] border-white text-white hover:bg-white/10"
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
