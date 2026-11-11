import type { ReactNode } from "react";
import { Brush } from "./Brush";
import { Link } from "../../lib/router";
import { contactHref } from "../../lib/navigation";

type EditorialCtaProps = {
  heading: ReactNode;
  body: ReactNode;
  /** Card height from Figma: 599px on Rayto Prolog, 572px on Blog. */
  cardClassName?: string;
  /** Section height from Figma: 695px on Rayto Prolog, 668px on Blog. */
  sectionClassName?: string;
  headingClassName?: string;
  bodyClassName?: string;
};

/** Closing "Have a project / question" banner shared by the editorial pages. */
export const EditorialCta = ({
  heading,
  body,
  cardClassName = "lg:min-h-[599px]",
  sectionClassName = "lg:h-[695px]",
  headingClassName = "max-w-[306px] md:max-w-[532px]",
  bodyClassName = "max-w-[306px] md:max-w-[490px]",
}: EditorialCtaProps): JSX.Element => (
  <section className={`flex w-full items-center justify-center bg-cream px-3 py-[18px] md:px-8 md:py-5 lg:px-[42px] ${sectionClassName}`}>
    <div className={`relative mx-auto min-h-[490px] w-full max-w-[1356px] overflow-hidden rounded-[24px] md:rounded-[32px] lg:rounded-[48px] ${cardClassName}`}>
      <img
        className="absolute left-0 top-0 h-full w-full max-w-none object-cover lg:left-[-1.33%] lg:top-[1.4%] lg:h-[144.06%] lg:w-[108.85%]"
        src="/images/cta-warehouse.jpg"
        alt="Illustration of people talking about a business"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-ink/45" />

      <div className="relative z-10 flex w-full flex-col items-center gap-6 px-5 pb-[60px] pt-20 text-center md:gap-10 md:px-12 md:py-16 lg:gap-[65px] lg:py-20">
        <div className="flex max-w-[708px] flex-col items-center gap-6 pt-[10px] lg:gap-[37px]">
          <h2 className={`relative text-center font-lufga text-[32px] font-medium leading-[48px] text-white md:text-[44px] md:leading-[56px] xl:text-[56px] xl:leading-[72px] ${headingClassName}`}>
            {heading}
            <Brush className="hidden h-[13px] w-[208px] md:block" />
          </h2>
          <div className={`font-general text-base font-normal leading-[27px] text-white md:text-[18px] ${bodyClassName}`}>
            {body}
          </div>
        </div>

        <Link
          className="inline-flex h-[60px] items-center justify-center rounded-xl bg-coral px-7 font-lufga text-base font-semibold leading-7 text-white shadow-effect-shadow-small transition-colors hover:bg-coral/90"
          href={contactHref}
        >
          Let&apos;s Talk About Your Business
        </Link>
      </div>
    </div>
  </section>
);
