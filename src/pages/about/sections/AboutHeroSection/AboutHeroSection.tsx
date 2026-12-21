/**
 * Literal Figma CSS.
 * Desktop (1440): section 1440x790 padding 12px 48px 48px; wrapper 1344x730
 * radius 48; image 1376x1842 at left -16 top -471; overlay 1390x1735.6 at
 * left -30 top -733, linear-gradient(181.56deg, #02050D 16.48%,
 * rgba(6,16,38,0) 90.04%) rotate(-179.37deg); text frame absolute
 * left 138 top 206, 1040x510, gap 72; underline 301x7 left 176 top 226
 * border 5px #E6AD00; H1 954px Lufga 700 64/72 -0.05em; body 700px
 * General Sans 500 18/30.
 * Mobile (390): section 390x672; wrapper padding 72px 20px; image 576x972
 * left -42 top -158; overlay linear-gradient(180deg, rgba(2,5,13,.52),
 * rgba(2,5,13,.94)); text gap 48; H1 Lufga 600 36/48 -0.05em white;
 * body 316px General Sans 500 16/30. Underline display:none on mobile.
 * Circles group is display:none in Figma at both sizes.
 */
export const AboutHeroSection = (): JSX.Element => {
  return (
    <section className="w-full bg-cream lg:px-12 lg:pb-12 lg:pt-3 lg:h-[790px]">
      <div className="relative mx-auto flex w-full flex-col overflow-hidden bg-ink px-5 py-[72px] min-[390px]:max-[767px]:h-[672px] md:min-h-[600px] md:px-10 lg:h-[730px] lg:w-[1344px] lg:rounded-[48px] lg:p-0">
        <img
          className="absolute left-[-42px] top-[-158px] h-[972px] w-[576px] max-w-none object-cover md:left-0 md:top-0 md:h-full md:w-full lg:left-[-16px] lg:top-[-471px] lg:h-[1842px] lg:w-[1376px]"
          alt="Business professionals examining a website together"
          src="/images/about/hero-cta-figma.jpg"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] lg:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(2,5,13,0.52) 0%, rgba(2,5,13,0.94) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-[1] hidden lg:left-[-30px] lg:top-[-733px] lg:block lg:h-[1735.6px] lg:w-[1390px] lg:rotate-[-179.37deg]"
          style={{
            background:
              "linear-gradient(181.56deg, #02050D 16.48%, rgba(6,16,38,0) 90.04%)",
          }}
        />

        <div className="relative z-[2] flex w-full flex-col items-start gap-12 lg:absolute lg:left-[138px] lg:top-[206px] lg:h-[510px] lg:w-[1040px] lg:gap-[72px]">
          <img
            aria-hidden="true"
            alt=""
            src="/images/brushes/brush-289.svg"
            className="absolute left-[176px] top-[226px] hidden w-[301px] max-w-none lg:block"
          />
          <h1 className="w-full max-w-[350px] font-lufga text-[36px] font-semibold leading-[48px] tracking-[-0.05em] text-white md:max-w-[640px] md:text-[48px] md:leading-[56px] lg:h-[216px] lg:w-[954px] lg:max-w-none lg:text-[64px] lg:font-bold lg:leading-[72px] lg:text-cream">
            Helping businesses become easier to understand, easier to find, and
            easier to choose.
          </h1>
          <p className="w-[316px] max-w-full font-general text-base font-medium leading-[30px] text-cream md:w-[560px] lg:h-[222px] lg:w-[700px] lg:text-[18px]">
            Smotiva is a branding and digital agency that helps businesses
            communicate their value with clarity. Through strategic branding,
            websites development, SEO, content, and digital solutions, we help
            businesses strengthen their online presence and create meaningful
            connections with the people they serve.
          </p>
        </div>
      </div>
    </section>
  );
};
