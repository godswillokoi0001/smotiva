import { cn } from "../../../../lib/utils";
import { Link } from "../../../../lib/router";
import { contactHref } from "../../../../lib/navigation";
import { RingCluster } from "../../../services/components/RingCluster";

type StageSectionProps = {
  tone: "cream" | "sky";
  title: string;
  lead: string;
  body: string;
  cta: string;
  image: string;
  imageAlt: string;
  imageSide: "left" | "right";
  /** Figma stage images are 522x390, except "preparing to scale" at 522x464. */
  imageHeightClass?: string;
  titleClassName?: string;
  leadClassName?: string;
  bodyClassName?: string;
};

const ringOffsets = [
  { left: 198, top: 0 },
  { left: 140, top: 76 },
  { left: 70, top: 167 },
  { left: 0, top: 258 },
];

/**
 * One row of the Who We Work With page: a 522px illustration beside a 542px
 * text column (title, lead, paragraph, outline CTA), over the oversized ring
 * artwork from the Figma frame.
 */
export const StageSection = ({
  tone,
  title,
  lead,
  body,
  cta,
  image,
  imageAlt,
  imageSide,
  imageHeightClass = "lg:h-[390px]",
  titleClassName = "max-w-[450px]",
  leadClassName = "max-w-[450px]",
  bodyClassName = "max-w-[542px]",
}: StageSectionProps): JSX.Element => {
  const isSky = tone === "sky";

  return (
    <section
      className={cn(
        "relative w-full overflow-hidden",
        isSky ? "bg-sky" : "bg-cream",
      )}
    >
      {isSky ? (
        <RingCluster
          tone="#0053FA"
          className="left-[31.94vw] top-[25.42vw] hidden lg:block"
          width={1090}
          height={1150}
          ringWidth={892}
          ringHeight={892}
          rings={ringOffsets}
        />
      ) : (
        <>
          <RingCluster
            tone="#FF5757"
            className="left-[-47.99vw] top-[11.74vw] hidden lg:block"
            width={1090}
            height={1150}
            ringWidth={892}
            ringHeight={892}
            rings={ringOffsets}
          />
          <RingCluster
            tone="#FF5757"
            className="left-[47.99vw] top-[27.08vw] hidden lg:block"
            width={1090}
            height={1150}
            ringWidth={892}
            ringHeight={892}
            rings={ringOffsets}
          />
        </>
      )}

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-5 py-12 md:px-8 md:py-16 lg:flex-row lg:items-start lg:justify-center lg:gap-[72px] lg:px-12 lg:py-[72px]">
        <div
          className={cn(
            "w-full max-w-[522px] shrink-0 overflow-hidden rounded-[24px] lg:w-[522px]",
            imageSide === "right" && "lg:order-2",
          )}
        >
          <img
            className={cn("h-full w-full object-cover", imageHeightClass)}
            src={image}
            alt={imageAlt}
          />
        </div>

        <div
          className={cn(
            "flex w-full flex-col items-start gap-6 lg:w-[542px] lg:shrink-0",
            imageSide === "right" && "lg:order-1",
          )}
        >
          <h2
            className={cn(
              "font-lufga text-[32px] font-semibold leading-10 text-ink lg:text-[48px] lg:leading-[56px]",
              titleClassName,
            )}
          >
            {title}
          </h2>
          <h3
            className={cn(
              "font-lufga text-xl font-semibold leading-8 text-ink lg:text-[24px] lg:leading-[32px]",
              leadClassName,
            )}
          >
            {lead}
          </h3>
          <p
            className={cn(
              "font-general text-base font-normal leading-[30px] text-ink lg:text-[18px]",
              bodyClassName,
            )}
          >
            {body}
          </p>
          <Link
            className="inline-flex h-[63px] items-center justify-center rounded-xl border-[1.5px] border-ink px-[30px] font-lufga text-base font-semibold leading-7 text-ink shadow-effect-shadow-small transition-colors hover:bg-ink/5 lg:text-lg"
            href={contactHref}
          >
            {cta}
          </Link>
        </div>
      </div>
    </section>
  );
};
