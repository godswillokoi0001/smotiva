import type { ReactNode } from "react";
import { cn } from "../../lib/utils";
import { RingCluster } from "../../pages/services/components/RingCluster";

const heroRings = [
  { left: 46, top: 0 },
  { left: 79, top: 53 },
  { left: 118, top: 117 },
  { left: 157, top: 181 },
];

type EditorialHeroProps = {
  image: string;
  imageAlt: string;
  heading: ReactNode;
  body: ReactNode;
  /** Max width of the headline on desktop (Figma: 800px on Rayto, 612px on Blog). */
  headingClassName?: string;
  /** Max width of the supporting copy on desktop (Figma: 662px). */
  bodyClassName?: string;
  imageClassName?: string;
};

/**
 * Full-width tinted hero used by the editorial pages (Case Studies, Rayto
 * Prolog, Blog): a 1344x622 rounded image panel with the gradient, the blue
 * ring cluster and a 1040px text block.
 */
export const EditorialHero = ({
  image,
  imageAlt,
  heading,
  body,
  headingClassName,
  bodyClassName,
  imageClassName,
}: EditorialHeroProps): JSX.Element => (
  <section className="w-full bg-cream px-0 pb-6 pt-3 md:px-8 md:pb-12">
    <div className="relative mx-auto flex h-[560px] w-full max-w-[1344px] flex-col overflow-hidden rounded-none bg-ink md:h-[600px] md:rounded-[32px] lg:h-[622px] lg:rounded-[48px]">
      <img
        className={cn(
          "absolute max-w-none object-cover",
          imageClassName ?? "inset-0 h-full w-full",
        )}
        src={image}
        alt={imageAlt}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,#02050D_17%,rgba(6,16,38,0)_100%)]"
      />
      <RingCluster
        tone="#0053FA"
        className="left-[64.36%] top-[57.72%] z-[1]"
        width={957}
        height={935}
        ringWidth={754}
        ringHeight={754}
        rings={heroRings}
        rotation="rotate(-1deg)"
      />

      <div className="relative z-10 flex h-full w-full flex-col justify-center px-5 py-12 md:px-8 lg:px-[152px] lg:py-[128px]">
        <div className="flex w-full flex-col items-start gap-6 lg:gap-12">
          <h1
            className={cn(
              "max-w-[612px] font-lufga text-[30px] font-medium leading-[38px] tracking-[-0.05em] text-cream md:text-[44px] md:leading-[54px] lg:text-[64px] lg:leading-[72px]",
              headingClassName,
            )}
          >
            {heading}
          </h1>
          <div
            className={cn(
              "flex flex-col gap-5 font-general text-[15px] font-medium leading-[26px] text-cream md:gap-6 md:text-[17px] md:leading-[28px] lg:text-[18px] lg:leading-[30px]",
              bodyClassName,
            )}
          >
            {body}
          </div>
        </div>
      </div>
    </div>
  </section>
);
