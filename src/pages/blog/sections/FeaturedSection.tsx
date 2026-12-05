import { RingCluster } from "../../services/components/RingCluster";
import { Link } from "../../../lib/router";

const ringOffsets = [
  { left: 198, top: 0 },
  { left: 140, top: 76 },
  { left: 70, top: 167 },
  { left: 0, top: 258 },
];

/** Featured article: image beside the headline, excerpt and read link. */
export const FeaturedSection = (): JSX.Element => (
  <section className="relative w-full overflow-hidden bg-cream lg:h-[534px]">
    <RingCluster
      tone="#FF5757"
      className="left-[-47.99vw] top-[169px] hidden lg:block"
      width={1090}
      height={1150}
      ringWidth={892}
      ringHeight={892}
      rings={ringOffsets}
    />
    <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-5 py-12 md:px-8 md:py-16 lg:h-full lg:flex-row lg:items-start lg:justify-center lg:gap-[72px] lg:px-12 lg:py-[72px]">
      <div className="w-full max-w-[522px] shrink-0 overflow-hidden rounded-[24px] lg:h-[390px] lg:w-[522px]">
        <img
          className="h-full w-full object-cover"
          src="/images/blog/featured.jpg"
          alt="A team reviewing colours and layouts at a table"
        />
      </div>

      <div className="flex w-full flex-col items-start gap-6 lg:w-[542px] lg:shrink-0 lg:gap-[23px]">
        <p className="font-lufga text-[24px] font-semibold leading-[32px] text-ink md:text-[28px] md:leading-[40px] lg:text-[32px] lg:leading-[56px]">
          Featured article
        </p>
        <h2 className="max-w-[450px] font-lufga text-[22px] font-semibold leading-[30px] text-[#47494d] md:text-[24px] md:leading-[32px]">
          Your Business Is Good. So Why Doesn&apos;t Your Website Show It?
        </h2>
        <p className="font-general text-base font-normal leading-[27px] text-ink md:text-[18px] md:leading-[30px]">
          Your business may offer excellent products or services, but if your website doesn&apos;t
          communicate that clearly, visitors may never see the value. Let&apos;s look at the common gaps
          that make websites harder to understand and what you can do about them
        </p>
        <Link
          className="font-lufga text-base font-medium leading-6 text-ink underline-offset-4 transition-opacity hover:opacity-70"
          href="/blog"
        >
          Read Article →
        </Link>
      </div>
    </div>
  </section>
);
