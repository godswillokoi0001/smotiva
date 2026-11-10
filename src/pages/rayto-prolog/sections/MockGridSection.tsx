import { cn } from "../../../lib/utils";

type MockGridSectionProps = {
  images: { src: string; alt: string; className?: string }[];
  /** Figma heights: 1034px for the 2x2 rows, 2190px for the 4x2 gallery. */
  sectionClassName: string;
  gridClassName: string;
  cardClassName?: string;
};

/** Rows of 614x465 rounded mock cards (brand, website and gallery rows). */
export const MockGridSection = ({
  images,
  sectionClassName,
  gridClassName,
  cardClassName = "lg:h-[465px]",
}: MockGridSectionProps): JSX.Element => (
  <section className={cn("w-full bg-cream", sectionClassName)}>
    <div className="mx-auto w-full max-w-[1280px] px-5 md:px-8 lg:px-[10px]">
      <div className={cn("grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8", gridClassName)}>
        {images.map((image, index) => (
          <div
            key={index}
            className={cn(
              "w-full overflow-hidden rounded-[24px] bg-sky/40",
              cardClassName,
            )}
          >
            <img
              className={cn("h-full w-full object-cover", image.className)}
              src={image.src}
              alt={image.alt}
            />
          </div>
        ))}
      </div>
    </div>
  </section>
);
