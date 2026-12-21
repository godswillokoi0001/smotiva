/**
 * Literal Figma CSS.
 * Desktop: 1440x648, row center, padding 48px 160px 72px, gap 64.
 * Image frame 522x494 (image 522x390 radius 24). Copy 542x528 gap 24:
 * H2 48/56 Lufga 600; subhead 316px Lufga 700 24/32; body single block
 * 567px General Sans 400 18/30. Brush underline display:none.
 * Mobile: 390x927, column, padding 44px 24px 48px, gap 24; photo
 * 342x256 radius 18; copy gap 17; H2 32/40; subhead 292px 22/28;
 * body DM Sans 400 16/25.
 */
export const OurStorySection = (): JSX.Element => (
  <section className="w-full bg-cream min-[390px]:max-[767px]:h-[927px] lg:h-[648px]">
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-6 pb-12 pt-11 md:px-10 md:py-16 lg:flex-row lg:items-center lg:justify-center lg:gap-16 lg:px-[160px] lg:pb-[72px] lg:pt-12">
      <div className="flex shrink-0 flex-col justify-center gap-12 lg:h-[494px] lg:w-[522px]">
        <img
          className="h-64 w-full rounded-[18px] object-cover md:h-[340px] lg:h-[390px] lg:w-[522px] lg:rounded-[24px]"
          alt="Colleagues reviewing a document at a table by a window"
          src="/images/about/why-smotiva-exists.jpg"
          width={522}
          height={390}
        />
      </div>
      <div className="flex flex-col gap-[17px] lg:h-[528px] lg:w-[542px] lg:shrink-0 lg:gap-6">
        <h2 className="font-lufga text-[32px] font-semibold leading-10 text-ink lg:h-14 lg:w-[450px] lg:text-[48px] lg:leading-[56px]">
          Our Story
        </h2>
        <h3 className="w-[292px] max-w-full font-lufga text-[22px] font-bold leading-7 text-ink lg:h-16 lg:w-[316px] lg:text-2xl lg:leading-8">
          Good businesses deserve to be understood.
        </h3>
        <div className="flex flex-col gap-2 font-['DM_Sans',Helvetica] text-base font-normal leading-[25px] text-ink lg:h-[360px] lg:w-[567px] lg:gap-3 lg:font-general lg:text-[18px] lg:leading-[30px]">
          <p>
            Many businesses offer valuable products and services, yet struggle
            to communicate what makes them different. Their branding feels
            disconnected, their website lacks clarity, and potential customers
            leave without taking action.
          </p>
          <p>
            <strong className="font-bold">
              Smotiva was founded on a simple belief:
            </strong>{" "}
            when businesses communicate clearly, growth becomes easier.
          </p>
          <p>
            We bring together strategy, design, technology, and communication
            to help businesses present themselves with confidence, connect with
            the right audience, and create digital experiences that support
            long-term growth.
          </p>
        </div>
      </div>
    </div>
  </section>
);
