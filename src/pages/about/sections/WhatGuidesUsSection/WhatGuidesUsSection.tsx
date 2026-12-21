/**
 * Literal Figma CSS.
 * Desktop: 1440x804 bg #061026, row, padding 92px 160px, gap 86.
 * Heading 500x56 Lufga 600 48/56 cream. Values frame 527x620 padding 10
 * radius 40; single text block 439x600 Lufga 600 20/30 cream.
 * Underline 152x1 at left 527 top 156 border 5px #E6AD00.
 * Circles group visible opacity .5 at left -545 top 439; ellipses 892
 * bg #DBE7FF opacity .18/.2 at offsets below.
 * Mobile: 390x676.7, column, padding 48px 24px 56px, gap 26; H2 32/40;
 * underline 106.4 border 3.5px right-aligned; values titles Lufga 600, body General Sans 400;
 * corner circles 490.5x517.5 left -240 bottom -337.5, ellipses 401.4.
 */
const principles = [
  ["Strategy First", "We take the time to understand the challenge before creating solutions."],
  ["Purposeful Design", "Every design decision should contribute to a meaningful business objective."],
  ["Consistency Matters", "Strong brands create cohesive experiences wherever customers engage with them."],
  ["Creative Problem Solving", "We use creativity to communicate ideas, solve challenges, and help businesses stand out for the right reasons."],
  ["Long-Term Thinking", "We build solutions that continue creating value long after launch."],
] as const;

const desktopEllipses = [
  { left: 198, top: 0, opacity: 0.18 },
  { left: 140, top: 76, opacity: 0.2 },
  { left: 70, top: 167, opacity: 0.2 },
  { left: 0, top: 258, opacity: 0.2 },
];

const mobileEllipses = [
  { left: 89.1, top: 0, opacity: 0.18 },
  { left: 63, top: 34.2, opacity: 0.2 },
  { left: 31.5, top: 75.15, opacity: 0.2 },
  { left: 0, top: 116.1, opacity: 0.2 },
];

export const WhatGuidesUsSection = (): JSX.Element => (
  <section className="relative w-full overflow-hidden bg-ink min-[390px]:max-[767px]:h-[676.7px] lg:h-[804px]">
    {/* Desktop circles group: 1090x1150 at left -545 top 439, opacity .5 */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-[-545px] top-[439px] hidden h-[1150px] w-[1090px] opacity-50 lg:block"
    >
      {desktopEllipses.map((ellipse, index) => (
        <span
          key={index}
          className="absolute h-[892px] w-[892px] rounded-full bg-sky"
          style={{ left: ellipse.left, top: ellipse.top, opacity: ellipse.opacity }}
        />
      ))}
    </div>
    {/* Mobile corner circles: 490.5x517.5 at left -240 bottom -337.5 */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-[-337.5px] left-[-240px] h-[517.5px] w-[490.5px] opacity-50 lg:hidden"
    >
      {mobileEllipses.map((ellipse, index) => (
        <span
          key={index}
          className="absolute h-[401.4px] w-[401.4px] rounded-full bg-sky"
          style={{ left: ellipse.left, top: ellipse.top, opacity: ellipse.opacity }}
        />
      ))}
    </div>
    <img
      aria-hidden="true"
      alt=""
      src="/images/brushes/brush-152.svg"
      className="absolute left-[527px] top-[156px] z-[2] hidden w-[152px] max-w-none lg:block"
    />

    <div className="relative z-[1] mx-auto flex w-full max-w-[1440px] flex-col gap-[26px] px-6 pb-14 pt-12 md:px-10 md:py-16 lg:flex-row lg:items-start lg:justify-center lg:gap-[86px] lg:px-[160px] lg:py-[92px]">
      <div className="flex flex-col gap-[5px] lg:w-[507px] lg:shrink-0">
        <h2 className="font-lufga text-[32px] font-semibold leading-10 text-cream lg:h-14 lg:w-[500px] lg:whitespace-nowrap lg:text-[48px] lg:leading-[56px]">
          What guides our work
        </h2>
        <span aria-hidden="true" className="flex justify-end pr-3 lg:hidden">
          <img alt="" src="/images/brushes/brush-152.svg" className="w-[106.4px] max-w-none" />
        </span>
      </div>

      <div className="lg:h-[620px] lg:w-[527px] lg:shrink-0 lg:rounded-[40px] lg:p-[10px]">
        <p className="font-lufga text-[18px] font-normal leading-[25px] text-cream lg:h-[600px] lg:w-[439px] lg:text-xl lg:leading-[30px]">
          {principles.map(([title, description], index) => (
            <span key={title} className="block">
              <span className="block font-semibold">{title}</span>
              <span className="block font-general text-[16px] font-normal leading-[25px] lg:text-[18px] lg:leading-[30px]">{description}</span>
              {index < principles.length - 1 && (
                <span className="block" aria-hidden="true">
                  &nbsp;
                </span>
              )}
            </span>
          ))}
        </p>
      </div>
    </div>
  </section>
);
