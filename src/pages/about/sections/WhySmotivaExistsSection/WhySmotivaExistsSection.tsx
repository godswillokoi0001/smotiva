import { Brush } from "../../../../components/site/Brush";
import { SectionBackgroundGraphics } from "../../../../components/site/SectionBackgroundGraphics";
import { cn } from "../../../../lib/utils";

type WhySmotivaExistsSectionProps = {
  /** The About page repeats this block at the bottom of the page on a blue panel. */
  variant?: "cream" | "blue";
};

const paragraphs = [
  "Think about a business with a good product, a capable team and something genuinely useful to offer, but a website that barely explains it. Its social media looks different from its branding, and its message changes depending on where people find it.",
  "The business itself may be doing good work. But if people can’t understand what it offers or find an easy way to connect, that value can go unnoticed. This is the gap Smotiva wants to help close.",
  "businesses need more than individual designs and digital tools. They need a clear direction that helps them present their value, reach the right people and make it easier for those people to connect with them. That means understanding the business first, making thoughtful decisions and ensuring the work fits together.",
];

export const WhySmotivaExistsSection = ({
  variant = "cream",
}: WhySmotivaExistsSectionProps): JSX.Element => {
  const isBlue = variant === "blue";

  return (
    <section
      className={cn(
        "relative w-full overflow-hidden",
        isBlue ? "bg-brand" : "bg-cream",
      )}
    >
      {isBlue && (
        <SectionBackgroundGraphics
          tone="paleBlue"
          className="left-[-30%] top-[14%] hidden lg:block"
          positions={[
            { left: 198, top: 0 },
            { left: 140, top: 76 },
            { left: 70, top: 167 },
            { left: 0, top: 258 },
          ]}
        />
      )}

      <div
        className={cn(
          "relative z-10 mx-auto w-full max-w-[1440px] px-5 py-12 md:px-8 md:py-16",
          isBlue ? "lg:px-12 lg:py-[128px]" : "lg:px-[160px] lg:py-[48px] lg:pb-[72px]",
        )}
      >
        <div
          className={cn(
            "flex w-full flex-col gap-10",
            isBlue
              ? "mx-auto lg:max-w-[1138px] lg:flex-row lg:items-center lg:gap-[72px]"
              : "lg:flex-row lg:items-start lg:gap-16",
          )}
        >
          <div
            className={cn(
              "flex w-full flex-col gap-8 lg:gap-12",
              isBlue ? "lg:w-[524px] lg:shrink-0" : "lg:w-[522px] lg:shrink-0",
            )}
          >
            <h2
              className={cn(
                "w-fit font-lufga text-[32px] font-semibold leading-10 lg:text-[44px] lg:leading-[52px] xl:text-[48px] xl:leading-[56px]",
                isBlue ? "text-cream" : "text-ink",
              )}
            >
              Why Smotiva <span className="relative inline-block">exists
                <Brush className="w-[140px] lg:w-[150px]" />
              </span>
            </h2>
            <img
              className="aspect-[522/389] w-full rounded-[24px] object-cover"
              alt={
                isBlue
                  ? "Two colleagues reviewing a brand and website concept at a desk"
                  : "A designer reviewing a brand and website on a laptop"
              }
              src={
                isBlue
                  ? "/images/about/why-smotiva-exists-blue.jpg"
                  : "/images/about/why-smotiva-exists.jpg"
              }
              width={522}
              height={389}
            />
          </div>

          <div
            className={cn(
              "flex w-full flex-col gap-[30px] font-general text-base font-normal leading-[30px] lg:text-[18px] lg:leading-[30px]",
              isBlue
                ? "text-sky lg:w-[542px] lg:shrink-0"
                : "text-ink lg:w-[567px] lg:shrink-0 lg:pt-[74px]",
            )}
          >
            <p>{paragraphs[0]}</p>
            <p>{paragraphs[1]}</p>
            <p>
              <span className="font-semibold">We started with a simple idea:</span>{" "}
              {paragraphs[2]}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
