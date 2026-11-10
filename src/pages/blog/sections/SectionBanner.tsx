type SectionBannerProps = {
  title: string;
};

/** Sky banner used above the topics and latest-articles blocks (192px tall). */
export const SectionBanner = ({ title }: SectionBannerProps): JSX.Element => (
  <section className="relative flex w-full items-center overflow-hidden bg-sky px-5 py-10 md:px-8 lg:h-[192px] lg:justify-center lg:px-[160px] lg:py-[68px]">
    <h2 className="font-lufga text-[30px] font-semibold leading-9 text-ink md:text-[40px] md:leading-[48px] lg:text-[48px] lg:leading-[56px]">
      {title}
    </h2>
  </section>
);
