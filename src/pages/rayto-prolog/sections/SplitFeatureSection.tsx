import type { ReactNode } from "react";
import { cn } from "../../../lib/utils";
import { RingCluster } from "../../services/components/RingCluster";

const ringOffsets = [
  { left: 198, top: 0 },
  { left: 140, top: 76 },
  { left: 70, top: 167 },
  { left: 0, top: 258 },
];

type SplitFeatureSectionProps = {
  tone: "cream" | "sky";
  title: string;
  children: ReactNode;
  image: string;
  imageAlt: string;
  imageSide: "left" | "right";
  /** Figma section heights: 534px (project) and 584px (branding). */
  sectionClassName: string;
  textGapClassName: string;
  bodyClassName: string;
  decor?: ReactNode;
};

/** Image beside a 542px text column, as used by the Rayto Prolog intro rows. */
export const SplitFeatureSection = ({
  tone,
  title,
  children,
  image,
  imageAlt,
  imageSide,
  sectionClassName,
  textGapClassName,
  bodyClassName,
  decor,
}: SplitFeatureSectionProps): JSX.Element => (
  <section
    className={cn(
      "relative w-full overflow-hidden",
      tone === "sky" ? "bg-sky" : "bg-cream",
      sectionClassName,
    )}
  >
    {decor}
    <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-5 py-12 md:px-8 md:py-16 lg:h-full lg:flex-row lg:items-start lg:justify-center lg:gap-[72px] lg:px-12 lg:py-[72px]">
      <div
        className={cn(
          "w-full max-w-[522px] shrink-0 overflow-hidden rounded-[24px] lg:h-[390px] lg:w-[522px]",
          imageSide === "right" && "lg:order-2",
        )}
      >
        <img className="h-full w-full object-cover" src={image} alt={imageAlt} />
      </div>

      <div
        className={cn(
          "flex w-full flex-col items-start lg:w-[542px] lg:shrink-0",
          textGapClassName,
          imageSide === "right" && "lg:order-1",
        )}
      >
        <h2 className="font-lufga text-[32px] font-semibold leading-10 text-ink md:text-[40px] md:leading-[48px] lg:text-[48px] lg:leading-[56px]">
          {title}
        </h2>
        <div className={cn("flex flex-col text-ink", bodyClassName)}>{children}</div>
      </div>
    </div>
  </section>
);

export const RaytoProjectRing = (): JSX.Element => (
  <RingCluster
    tone="#FF5757"
    className="left-[-47.99vw] top-[169px] hidden lg:block"
    width={1090}
    height={1150}
    ringWidth={892}
    ringHeight={892}
    rings={ringOffsets}
  />
);

export const RaytoBrandingRings = (): JSX.Element => (
  <>
    <RingCluster
      tone="#0053FA"
      className="left-[31.94vw] top-[366px] hidden lg:block"
      width={1090}
      height={1150}
      ringWidth={892}
      ringHeight={892}
      rings={ringOffsets}
    />
    <RingCluster
      tone="#FF5757"
      className="left-[59.38vw] top-[577px] hidden lg:block"
      width={1090}
      height={1150}
      ringWidth={892}
      ringHeight={892}
      rings={ringOffsets}
    />
  </>
);
