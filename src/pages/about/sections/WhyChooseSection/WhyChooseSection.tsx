import { Plus } from "lucide-react";
import { Brush } from "../../../../components/site/Brush";

const reasons = [
  "We understand your business before recommending anything.",
  "Branding, websites, content, SEO and marketing aligned into one strategy.",
  "A clear focus on communicating your value, not just looking good.",
  "Practical solutions built for measurable growth.",
  "Good design should serve a purpose — every decision earns its place.",
];

export const WhyChooseSection = (): JSX.Element => (
  <section className="w-full bg-sky/50">
    <div className="mx-auto w-full max-w-[1440px] px-5 py-12 md:px-8 md:py-16 lg:px-[160px] lg:py-[96px]">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
        <div className="flex flex-col gap-8 lg:flex-1">
          <h2 className="font-lufga text-[32px] font-semibold leading-10 text-ink lg:text-[48px] lg:leading-[56px]">
            Why Should Businesses Choose{" "}
            <span className="relative inline-block">
              Smotiva
              <Brush className=" w-[170px] lg:w-[230px]" size="md" />
            </span>
          </h2>
          <ul className="flex flex-col gap-5">
            {reasons.map((reason) => (
              <li key={reason} className="flex items-start gap-4">
                <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                  <Plus aria-hidden="true" className="h-4 w-4" strokeWidth={2.5} />
                </span>
                <p className="font-general text-base font-normal leading-[30px] text-ink lg:text-[18px]">
                  {reason}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <img
          className="aspect-[522/480] w-full rounded-[24px] object-cover lg:w-[522px] lg:shrink-0 lg:rounded-[32px]"
          alt="Two professionals reviewing a product together on a laptop"
          src="/images/about/what-we-believe.jpg"
          width={522}
          height={480}
        />
      </div>
    </div>
  </section>
);
