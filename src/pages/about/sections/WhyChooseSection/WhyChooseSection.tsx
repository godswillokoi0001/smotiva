import { Brush } from "../../../../components/site/Brush";

const reasons = [
  "We take the time to understand your business before recommending solutions.",
  "We align branding, websites, content, SEO, and marketing into one cohesive strategy.",
  "We focus on clarity, helping customers understand what makes your business valuable.",
  "We create practical solutions that support measurable growth.",
  "We believe good design should serve a purpose, not just look good.",
];

export const WhyChooseSection = (): JSX.Element => (
  <section className="w-full bg-[#f2f2f7]">
    <div className="mx-auto w-full max-w-[1440px] px-5 py-12 md:px-8 md:py-16 lg:min-h-[699px] lg:px-[160px] lg:py-[89px]">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-[86px]">
        <div className="flex flex-col gap-8 lg:flex-1">
          <h2 className="font-lufga text-[32px] font-semibold leading-10 tracking-[-0.05em] text-ink lg:text-[48px] lg:leading-[56px]">
            Why Should Businesses Choose{" "}
            <span className="relative inline-block">
              Smotiva
              <Brush className=" w-[130px] lg:w-[230px]" size="md" />
            </span>
          </h2>
          <ul className="flex flex-col gap-5">
            {reasons.map((reason) => (
              <li key={reason} className="flex items-start gap-4">
                <span aria-hidden="true" className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center font-lufga text-[22px] font-semibold leading-none text-brand">+</span>
                <p className="font-general text-base font-medium leading-[30px] text-ink lg:text-[18px]">
                  {reason}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <img
          className="aspect-[549/393] w-full -scale-x-100 rounded-[24px] object-cover object-[88%_50%] lg:h-[393px] lg:w-[549px] lg:shrink-0 lg:rounded-[32px]"
          alt="Two professionals reviewing a product together on a laptop"
          src="/images/about/why-figma.jpg"
          width={549}
          height={393}
        />
      </div>
    </div>
  </section>
);
