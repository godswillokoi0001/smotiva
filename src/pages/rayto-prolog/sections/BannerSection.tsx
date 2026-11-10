import type { ReactNode } from "react";

type BannerSectionProps = {
  title: string;
  children: ReactNode;
  /** Figma heights: 236px (deliverables) and 206px (the website). */
  className: string;
  titleClassName: string;
  textClassName: string;
};

/** Blush banner pairing a heading with a rounded text block. */
export const BannerSection = ({
  title,
  children,
  className,
  titleClassName,
  textClassName,
}: BannerSectionProps): JSX.Element => (
  <section className={`relative w-full overflow-hidden bg-blush ${className}`}>
    <div className="mx-auto flex w-full flex-col items-start gap-8 px-5 py-12 md:px-8 lg:h-full lg:flex-row lg:items-start lg:justify-center lg:gap-[86px] lg:overflow-visible lg:px-0">
      <h2
        className={`font-lufga text-[28px] font-semibold leading-9 text-ink md:text-[36px] md:leading-[44px] lg:text-[48px] lg:leading-[56px] ${titleClassName}`}
      >
        {title}
      </h2>
      <div className={`w-full rounded-[40px] p-[10px] font-general text-[16px] font-normal leading-[27px] text-ink md:text-[18px] md:leading-[30px] ${textClassName}`}>
        {children}
      </div>
    </div>
  </section>
);
