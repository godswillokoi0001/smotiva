import { Brush } from "./Brush";
import { Reveal, TextReveal } from "./anim";
import { Link } from "../../lib/router";
import { contactHref } from "../../lib/navigation";

type CTAProps = {
  heading?: string;
  body?: string;
};

/**
 * The closing call to action used across the site: a 1356x599 rounded card over
 * the warehouse photo, darkened the way Figma's image fill is (-1 exposure).
 */
export const CTA = ({
  heading = "Let’s make your business easier to understand.",
  body = "You’ve put work into building your business. Let’s make sure people can see its value, find what they need and know how to reach you. Tell us what you’re working toward, and let’s figure out how your brand, website or digital presence can better support it.",
}: CTAProps): JSX.Element => (
  <section className="flex w-full justify-center bg-cream px-3 py-6 md:px-8 lg:px-[42px] lg:py-[72px]">
    <div className="relative flex min-h-[775px] w-full max-w-[1356px] items-center justify-center overflow-hidden rounded-[32px] bg-ink text-center lg:h-[599px] lg:min-h-0 lg:rounded-[48px]">
      <img
        className="absolute left-0 top-0 h-full w-full max-w-none animate-kenburns object-cover opacity-90 lg:left-[-1.33%] lg:top-[-0.83%] lg:h-[137.56%] lg:w-[108.85%]"
        style={{ animationDuration: "36s", filter: "brightness(0.5) contrast(0.9)" }}
        src="/images/v2/cta-warehouse.jpg?v=2"
        alt=""
        aria-hidden="true"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/50 to-ink/80"
      />

      <div className="relative z-10 flex max-w-[708px] flex-col items-start px-5 py-12 text-left text-white md:items-center md:text-center lg:-mt-[20px]">
        <Reveal>
          <h2 className="relative font-lufga text-[32px] font-medium leading-[44px] md:text-[44px] md:leading-[56px] lg:text-[56px] lg:leading-[72px]">
            {heading.includes("understand") ? (
              <>
                <TextReveal text={heading} />
                <Brush
                  size={289}
                  x={318}
                  className="left-[98px] w-[130px] translate-x-0 lg:w-[289px]"
                />
              </>
            ) : (
              heading
            )}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-[570px] font-general text-base font-normal leading-7 text-white/90 lg:text-[18px] lg:leading-[27px]">
            {body}
          </p>
        </Reveal>
        <Reveal delay={0.18} className="mt-10 flex w-full flex-col items-start gap-4 md:flex-row md:items-center md:justify-center md:gap-8 lg:mt-[58px]">
          <Link
            className="inline-flex h-[60px] w-fit items-center justify-center whitespace-nowrap rounded-xl bg-coral px-7 font-lufga text-base font-semibold leading-7 text-white transition-transform duration-300 hover:-translate-y-0.5 md:w-[285px]"
            href={contactHref}
          >
            Let’s Talk About Your Business
          </Link>
          <Link
            className="inline-flex h-[63px] w-fit items-center justify-center whitespace-nowrap rounded-xl border-[1.5px] border-white px-7 font-lufga text-base font-semibold leading-7 text-white transition-colors duration-300 hover:bg-white hover:text-ink md:w-[200px]"
            href={contactHref}
          >
            Contact Our Team
          </Link>
        </Reveal>
      </div>
    </div>
  </section>
);
