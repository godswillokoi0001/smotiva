import { Navbar } from "../../../components/site/Navbar";
import { Footer } from "../../../components/site/Footer";
import { RingCluster } from "../components/RingCluster";
import { type ServiceDetail } from "./serviceDetailData";

const BRUSH_SRC = "/images/Brush%20underline%20%E2%80%94%20reach.svg";

type ServiceDetailPageProps = {
  service: ServiceDetail;
};

export const ServiceDetailPage = ({ service }: ServiceDetailPageProps): JSX.Element => {
  const narrow = service.layout === "narrow";

  return (
    <main className="relative flex min-h-screen w-full flex-col items-center overflow-x-clip bg-cream">
      <Navbar />

      <section className="w-full bg-cream px-5 pb-8 pt-3 md:px-8 lg:px-12 lg:pb-12">
        <div
          className={`relative mx-auto w-full max-w-[1344px] overflow-hidden rounded-[32px] bg-brand lg:rounded-[48px] ${service.heroHeightClass}`}
        >
          <RingCluster
            tone="#DBE7FF"
            className="left-[56.03%] top-[283px] hidden lg:block"
            rotation="rotate(-1.21deg)"
            width={957}
            height={935}
            ringWidth={754}
            ringHeight={754}
            rings={[
              { left: 46, top: 0 },
              { left: 79, top: 53 },
              { left: 118, top: 117 },
              { left: 158, top: 181 },
            ]}
          />

          <div className="relative z-10 flex w-full flex-col gap-8 px-6 pb-12 pt-12 md:px-10 md:pt-14 lg:h-full lg:gap-[48px] lg:px-[152px] lg:py-[112px]">
            <p className="font-lufga text-lg font-semibold leading-8 text-sky md:text-xl lg:text-[24px] lg:leading-[56px]">
              {service.label}
            </p>
            <h1 className="max-w-[666px] font-lufga text-[32px] font-medium leading-[43px] tracking-[-0.05em] text-cream md:text-[44px] md:leading-[54px] lg:text-[48px] lg:leading-[64px]">
              {service.headline}
            </h1>
            <div className="flex max-w-[626px] flex-col gap-[30px] font-general text-base font-medium leading-[27px] text-cream md:text-[17px] md:leading-[28px] lg:text-[18px] lg:leading-[30px]">
              {service.body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <img
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute hidden select-none lg:block"
            style={{ left: service.brushLeft, top: 344, width: 184, height: 12 }}
            src={BRUSH_SRC}
          />
        </div>
      </section>

      <section className="w-full bg-cream">
        <div className="mx-auto w-full max-w-[1440px] px-5 md:px-8 lg:px-12">
          <div className="lg:pt-12">
            <div className="relative mx-auto w-full max-w-[1328px] overflow-hidden rounded-[24px] lg:h-[786px] lg:rounded-[48px]">
              <img
                className={`absolute max-w-none object-cover ${service.bannerImgClass}`}
                src={service.bannerSrc}
                alt={service.bannerAlt}
              />
            </div>
          </div>
        </div>

        <div className={narrow ? "lg:pt-[42px] lg:pb-12" : "lg:pt-12"}>
          <div className="lg:py-12">
            {narrow ? (
              <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-5 pt-10 md:px-8 lg:h-[424px] lg:flex-row lg:items-center lg:justify-center lg:gap-20 lg:px-12 lg:pt-0">
                <div className="flex flex-col gap-6 lg:h-[424px] lg:w-[507px] lg:shrink-0 lg:justify-center lg:gap-[38px]">
                  <h2 className="font-lufga text-[28px] font-semibold leading-[40px] text-coral md:text-[32px] md:leading-[56px] lg:w-[450px]">
                    What we can help with:
                  </h2>
                  <p
                    className={`whitespace-pre-line font-general text-base font-medium leading-[27px] text-ink md:text-[17px] md:leading-[28px] lg:text-[18px] lg:leading-[30px] ${service.listWidthClass}`}
                  >
                    {service.list}
                  </p>
                </div>
                <div className="relative h-[280px] w-full overflow-hidden rounded-[24px] md:h-[360px] lg:h-[390px] lg:w-[522px] lg:shrink-0">
                  <img
                    className={`absolute max-w-none object-cover ${service.sideImgClass}`}
                    src={service.sideSrc}
                    alt={service.sideAlt}
                  />
                </div>
              </div>
            ) : (
              <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-5 pt-10 md:px-8 lg:h-[494px] lg:flex-row lg:items-start lg:gap-0 lg:px-[148px] lg:pt-0">
                <div className="lg:flex lg:h-[394px] lg:w-[572px] lg:shrink-0 lg:flex-col lg:justify-center lg:gap-[38px]">
                  <h2 className="font-lufga text-[28px] font-semibold leading-[40px] text-coral md:text-[32px] md:leading-[56px] lg:w-[450px]">
                    What we can help with:
                  </h2>
                  <p
                    className={`whitespace-pre-line font-general text-base font-medium leading-[27px] text-ink md:text-[17px] md:leading-[28px] lg:text-[18px] lg:leading-[30px] ${service.listWidthClass}`}
                  >
                    {service.list}
                  </p>
                </div>
                <div className="relative h-[280px] w-full overflow-hidden rounded-[24px] md:h-[360px] lg:h-[494px] lg:w-[572px] lg:shrink-0">
                  <img
                    className={`absolute max-w-none object-cover ${service.sideImgClass}`}
                    src={service.sideSrc}
                    alt={service.sideAlt}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};
