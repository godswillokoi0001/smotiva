import { Brush } from "../../../../components/site/Brush";

export const MoreThanDesignSection = (): JSX.Element => (
  <section className="w-full bg-cream">
    <div className="mx-auto w-full max-w-[1440px] px-5 py-12 md:px-8 md:py-16 lg:min-h-[622px] lg:px-12 lg:pb-12 lg:pt-[128px]">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-[72px]">
        <img
          className="aspect-[522/420] w-full rounded-[24px] object-cover lg:aspect-auto lg:h-[446px] lg:w-[522px] lg:shrink-0 lg:rounded-[32px]"
          alt="A designer reviewing a brand and website on dual monitors"
          src="/images/about/why-smotiva-exists-blue.jpg"
          width={522}
          height={420}
        />
        <div className="flex flex-col gap-6 lg:gap-8">
          <h2 className="font-lufga text-[32px] font-semibold leading-10 tracking-[-0.05em] text-ink lg:text-[48px] lg:leading-[56px]">
            More Than Design. More Than{" "}
            <span className="relative inline-block">
              Websites.
              <Brush className=" w-[150px] lg:w-[250px]" size="md" />
            </span>
          </h2>
          <div className="flex flex-col gap-6 font-general text-base font-medium leading-[30px] text-ink lg:text-[18px]">
            <p>
              We&apos;re here to help businesses tell their story, communicate
              their value, and build stronger connections with the people they
              want to reach.
            </p>
            <p>
              Whether you&apos;re launching a new venture, refreshing your brand,
              improving your website, or expanding your digital presence, Smotiva
              Digital provides the strategy, creativity, and digital expertise to
              help you grow with clarity and confidence.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);
