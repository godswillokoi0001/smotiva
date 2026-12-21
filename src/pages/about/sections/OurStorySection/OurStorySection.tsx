import { Brush } from "../../../../components/site/Brush";

export const OurStorySection = (): JSX.Element => (
  <section className="w-full bg-cream">
    <div className="mx-auto w-full max-w-[1440px] px-5 py-12 md:px-8 md:py-16 lg:min-h-[648px] lg:px-[160px] lg:pb-[72px] lg:pt-12">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
        <img
          className="aspect-[522/389] w-full rounded-[24px] object-cover lg:aspect-auto lg:h-[528px] lg:w-[522px] lg:shrink-0 lg:rounded-[32px]"
          alt="Colleagues reviewing a document at a table by a window"
          src="/images/about/why-smotiva-exists.jpg"
          width={522}
          height={389}
        />
        <div className="flex flex-col gap-6 lg:gap-8">
          <h2 className="w-fit font-lufga text-[32px] font-semibold leading-10 tracking-[-0.05em] text-ink lg:text-[48px] lg:leading-[56px]">
            Our{" "}
            <span className="relative inline-block">
              Story
              <Brush className=" w-[110px] lg:w-[140px]" size="md" />
            </span>
          </h2>
          <h3 className="font-lufga text-xl font-medium leading-8 text-ink lg:text-2xl">
            Good businesses deserve to be understood.
          </h3>
          <div className="flex flex-col gap-6 font-general text-base font-medium leading-[30px] text-ink lg:text-[18px]">
            <p>
              Many good businesses struggle to communicate what makes them
              different. Their branding feels disconnected, their website lacks
              clarity, and their message changes depending on where people find
              them — so real value goes unnoticed.
            </p>
            <p>
              Smotiva was founded on a simple belief: clear communication makes
              growth easier. We combine strategy, design, technology and
              communication so businesses can present themselves with confidence
              and grow for the long term.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);
