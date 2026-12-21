/**
 * Literal Figma CSS.
 * Desktop: 1440x699 bg #F2F2F7, row center, padding 89px 160px, gap 86.
 * Copy 493x521 gap 32: H2 493x168 Lufga 600 48/56; bullets single block
 * 466x330 General Sans 400 18/30. Image frame 549x393 radius 32; image
 * 807x450 at left -24.5 top -28, transform scaleX(-1).
 * Underline and circles display:none.
 * Mobile: 390x806, column, padding 48px 24px, gap 24; photo first
 * 342x245 radius 20 (image flipped); copy gap 16, H2 32/40,
 * bullets DM Sans 400 16/25.
 */
const reasons = [
  "We take the time to understand your business before recommending solutions.",
  "We align branding, websites, content, SEO, and marketing into one cohesive strategy.",
  "We focus on clarity, helping customers understand what makes your business valuable.",
  "We create practical solutions that support measurable growth.",
  "We believe good design should serve a purpose, not just look good.",
];

export const WhyChooseSection = (): JSX.Element => (
  <section className="w-full bg-[#f2f2f7] min-[390px]:max-[767px]:h-[806px] lg:h-[699px]">
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-6 py-12 md:px-10 md:py-16 lg:flex-row lg:items-center lg:justify-center lg:gap-[86px] lg:px-[160px] lg:py-[89px]">
      <div className="relative order-1 h-[245px] w-full shrink-0 overflow-hidden rounded-[20px] md:h-[360px] lg:order-2 lg:h-[393px] lg:w-[549px] lg:rounded-[32px]">
        <img
          className="absolute left-[-24.5px] top-[-28px] h-[450px] w-[807px] max-w-none -scale-x-100 object-cover max-lg:left-0 max-lg:top-0 max-lg:h-full max-lg:w-full"
          alt="Two professionals reviewing a product together on a laptop"
          src="/images/about/why-figma.jpg"
        />
      </div>
      <div className="order-2 flex flex-col gap-4 lg:order-1 lg:h-[521px] lg:w-[493px] lg:shrink-0 lg:justify-center lg:gap-8">
        <h2 className="font-lufga text-[32px] font-semibold leading-10 text-ink lg:h-[168px] lg:w-[493px] lg:text-[48px] lg:leading-[56px]">
          Why Should Businesses Choose Smotiva
        </h2>
        <p className="font-['DM_Sans',Helvetica] text-base font-normal leading-[25px] text-ink lg:h-[330px] lg:w-[466px] lg:font-general lg:text-[18px] lg:leading-[30px]">
          {reasons.map((reason) => (
            <span key={reason} className="block pl-[1.1em] -indent-[1.1em]">
              •&nbsp; {reason}
            </span>
          ))}
        </p>
      </div>
    </div>
  </section>
);
