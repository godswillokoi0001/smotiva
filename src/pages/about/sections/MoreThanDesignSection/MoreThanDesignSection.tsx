/**
 * Literal Figma CSS.
 * Desktop: 1440x622 bg #FFFDF0, row, padding 128px 48px 0, gap 72.
 * Image frame 522x494; image 522x390 radius 24; underline 152x1 at
 * left 309 top 60 border 5px #E6AD00. Copy 542x384 gap 32: H2 542x112
 * Lufga 600 48/56; body single block 506x240 General Sans 400 18/30.
 * Circles groups display:none.
 * Mobile: 390x745, column, padding 48px 24px, gap 24; photo 342x256
 * radius 18; underline 99.59 at right 39.97 top 39.31 border 3.28px;
 * copy gap 14, H2 32/40, body 316px DM Sans 400 16/25.
 */
export const MoreThanDesignSection = (): JSX.Element => (
  <section className="w-full bg-cream min-[390px]:max-[767px]:h-[745px] min-[1440px]:h-[622px]">
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-6 py-12 md:px-10 md:py-16 lg:flex-row lg:items-start lg:justify-center lg:gap-[72px] lg:px-12 lg:pb-0 lg:pt-[128px]">
      <div className="relative shrink-0 lg:h-[494px] lg:w-[522px]">
        <img
          className="h-64 w-full rounded-[18px] object-cover md:h-[340px] lg:h-[390px] lg:w-[522px] lg:rounded-[24px]"
          alt="A designer reviewing a brand and website on dual monitors"
          src="/images/about/why-smotiva-exists-blue.jpg"
          width={522}
          height={390}
        />
        <span
          aria-hidden="true"
          className="absolute right-[39.97px] top-[39.31px] h-[0.66px] w-[99.59px] border-[3.28px] border-gold lg:left-[309px] lg:right-auto lg:top-[60px] lg:h-px lg:w-[152px] lg:border-[5px]"
        />
      </div>
      <div className="flex flex-col gap-[14px] lg:h-[384px] lg:w-[542px] lg:shrink-0 lg:gap-8">
        <h2 className="font-lufga text-[32px] font-semibold leading-10 text-ink lg:h-28 lg:w-[542px] lg:text-[48px] lg:leading-[56px]">
          More Than Design. More Than Websites.
        </h2>
        <p className="w-[316px] max-w-full font-['DM_Sans',Helvetica] text-base font-normal leading-[25px] text-ink lg:h-60 lg:w-[506px] lg:font-general lg:text-[18px] lg:leading-[30px]">
          We&apos;re here to help businesses tell their story, communicate
          their value, and build stronger connections with the people they
          want to reach. Whether you&apos;re launching a new venture,
          refreshing your brand, improving your website, or expanding your
          digital presence, Smotiva Digital provides the strategy, creativity,
          and digital expertise to help you grow with clarity and confidence.
        </p>
      </div>
    </div>
  </section>
);
