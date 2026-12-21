import { Brush } from "../../../../components/site/Brush";

export const MoreThanDesignSection = (): JSX.Element => (
  <section className="w-full bg-cream">
    <div className="mx-auto w-full max-w-[1440px] px-5 py-12 md:px-8 md:py-16 lg:px-[160px] lg:py-[96px]">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
        <img
          className="aspect-[522/420] w-full rounded-[24px] object-cover lg:w-[522px] lg:shrink-0 lg:rounded-[32px]"
          alt="A designer reviewing a brand and website on dual monitors"
          src="/images/about/why-smotiva-exists-blue.jpg"
          width={522}
          height={420}
        />
        <div className="flex flex-col gap-6 lg:gap-8">
          <h2 className="font-lufga text-[32px] font-semibold leading-10 text-ink lg:text-[48px] lg:leading-[56px]">
            More Than Design. More Than{" "}
            <span className="relative inline-block">
              Websites.
              <Brush className=" w-[150px] lg:w-[250px]" size="md" />
            </span>
          </h2>
          <div className="flex flex-col gap-6 font-general text-base font-normal leading-[30px] text-ink lg:text-[18px]">
            <p>
              We help businesses tell their story and connect with the people
              they serve — not just with a logo or a website, but with a clear
              direction behind everything.
            </p>
            <p>
              Whether you are launching, refreshing your brand, improving your
              website or expanding your presence, Smotiva Digital brings the
              strategy, creativity and digital expertise to help you grow with
              clarity and confidence.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);
