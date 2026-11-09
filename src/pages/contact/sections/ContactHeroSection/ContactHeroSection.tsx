import { Brush } from "../../../../components/site/Brush";
import { Link } from "../../../../lib/router";
import { contactHref } from "../../../../lib/navigation";
import { RingCluster } from "../../../services/components/RingCluster";

export const ContactHeroSection = (): JSX.Element => {
  return (
    <section className="w-full bg-cream md:mt-5 md:px-8 md:pb-8 md:pt-3 lg:px-12 lg:pb-12">
      <div className="relative mx-auto flex h-[872px] w-full max-w-[1344px] flex-col overflow-hidden rounded-none bg-ink md:rounded-[32px] lg:h-[790px] lg:rounded-[48px]">
        <img
          className="absolute inset-0 h-full w-full object-cover"
          alt="Smotiva team member ready to talk about your project"
          src="/images/contact-hero.jpg"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,5,13,0.96)_0%,rgba(3,9,22,0.9)_36%,rgba(4,11,24,0.66)_66%,rgba(6,16,38,0.36)_100%)]"
        />

        <RingCluster
          tone="#E6AD00"
          className="left-[64%] top-[45%] hidden lg:block"
          width={957}
          height={935}
          ringWidth={754}
          ringHeight={754}
          rings={[
            { left: 46, top: 0 },
            { left: 79, top: 53 },
            { left: 118, top: 117 },
            { left: 158, top: 181 },
          ]}
        />

        <div className="relative z-10 flex w-full flex-col items-start gap-12 px-[30px] pb-10 pt-[176px] md:px-8 md:pb-12 md:pt-14 lg:px-[152px] lg:pb-0 lg:pt-[176px]">
          <h1 className="max-w-[778px] font-lufga text-[30px] font-medium leading-[32px] tracking-[-0.05em] text-cream md:text-[44px] md:leading-[54px] lg:text-[52px] lg:leading-[62px] xl:text-[64px] xl:leading-[72px]">
            Tell us what you&apos;re{" "}
            <span className="relative inline-block">
              building.
              <Brush className="w-[137px] md:w-[180px] lg:w-[217px]" />
            </span>
          </h1>

          <div className="flex max-w-[616px] flex-col gap-[30px] font-general text-[16px] font-medium leading-[30px] text-cream md:text-[17px] md:leading-[28px] xl:text-[18px] xl:leading-[30px]">
            <p>
              Maybe you need a website. Maybe your branding no longer reflects
              your business. Or perhaps you know something isn&apos;t working,
              but you haven&apos;t figured out exactly what needs to change.
            </p>
            <p>
              Whatever stage you&apos;re at, start by telling us about it.
              We&apos;ll learn more about your business, understand what
              you&apos;re trying to achieve and discuss how Smotiva can help.
            </p>
          </div>

          <Link
            className="inline-flex h-[60px] items-center justify-center rounded-xl bg-coral px-7 font-lufga text-base font-semibold leading-7 text-white shadow-effect-shadow-small transition-colors hover:bg-coral/90"
            href={contactHref}
          >
            Start a Conversation
          </Link>
        </div>
      </div>
    </section>
  );
};
