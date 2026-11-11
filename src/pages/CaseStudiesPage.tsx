import { Brush } from "../components/site/Brush";
import { Footer } from "../components/site/Footer";
import { HeroScrim } from "../components/site/HeroScrim";
import { Navbar } from "../components/site/Navbar";
import { Link } from "../lib/router";
import { RingCluster } from "./services/components/RingCluster";

const heroRings = [
  { left: 46, top: 0 },
  { left: 79, top: 53 },
  { left: 118, top: 117 },
  { left: 158, top: 181 },
];

/** 1090x1150 ring clusters used behind the two content sections. */
const rings = [
  { left: 198, top: 0 },
  { left: 140, top: 76 },
  { left: 70, top: 167 },
  { left: 0, top: 258 },
];

/** The oversized 1480x1448 cluster that overlaps the featured-case-study text. */
const featuredRings = [
  { left: 76, top: 0 },
  { left: 124, top: 83 },
  { left: 181, top: 182 },
  { left: 238, top: 282 },
];

const caseImages = [
  {
    src: "/images/case/case-featured-1.jpg",
    alt: "A designer reviewing a brand and website on a laptop",
    imageClassName:
      "lg:left-[-3.45%] lg:top-[-3.59%] lg:h-[107.18%] lg:w-[107.28%]",
  },
  {
    src: "/images/case/case-featured-2.jpg",
    alt: "A team discussing the Rayto Prolog brand direction",
    imageClassName: "",
  },
];

export const CaseStudiesPage = (): JSX.Element => (
  <main className="w-full overflow-x-clip bg-cream text-ink">
    <Navbar />

    <section className="w-full bg-cream px-0 pb-6 pt-3 md:px-8 md:pb-12 md:pt-3 lg:px-12">
      <div className="relative mx-auto flex h-[724px] w-full max-w-[1344px] overflow-hidden rounded-none bg-ink md:rounded-[32px] lg:h-[622px] lg:rounded-[48px]">
        <img
          className="absolute left-[-56.92%] top-[-13.26%] h-[79.56%] w-[264.62%] max-w-none object-cover lg:left-[-26.34%] lg:top-[-49.52%] lg:h-[181.03%] lg:w-[150.07%]"
          src="/images/hero-case.jpg"
          alt="A team discussing a project"
        />
        <HeroScrim
          top="-73.15%"
          height="281.51%"
          mobile={{ left: "-32.31%", top: "-117.68%", width: "177.69%", height: "226.66%" }}
        />
        <RingCluster
          tone="#0053FA"
          className="hidden lg:block lg:left-[64.36%] lg:top-[70.26%]"
          width={957}
          height={935}
          ringWidth={754}
          ringHeight={754}
          rings={heroRings}
          rotation="rotate(-1.21deg)"
        />
        <div className="relative z-10 mx-auto mt-[128px] flex h-[468px] w-[370px] max-w-full flex-col justify-center gap-12 px-5 py-12 lg:h-[366px] lg:w-[1040px] lg:max-w-[1040px] lg:px-0 lg:py-12">
          <h1 className="w-[264px] max-w-[264px] font-lufga text-[30px] font-medium leading-8 tracking-[-0.05em] text-cream md:text-[48px] md:leading-[56px] lg:w-[1040px] lg:max-w-none lg:text-[64px] lg:leading-[72px]">
            The thinking behind the <span className="relative inline-block">work.<Brush className=" w-[140px] md:w-[180px] lg:w-[217px]" size="lg" /></span>
          </h1>
          <p className="w-[291px] max-w-[291px] font-general text-[15px] font-normal leading-[26px] text-cream md:text-[17px] lg:w-[616px] lg:max-w-[616px] lg:text-[18px] lg:font-medium lg:leading-[30px]">
            Every project starts with a need. A business wants to present itself better, communicate more clearly or build a stronger digital presence. Our job is to understand that need and turn it into work that makes sense for the business. Explore our projects to see the thinking, creative decisions and deliverables behind the finished work.
          </p>
        </div>
      </div>
    </section>

    <section className="relative w-full overflow-hidden bg-cream px-5 py-16 md:px-8 lg:h-[966px] lg:px-12 lg:py-0">
      <RingCluster
        tone="#FF5757"
        className="left-[-47.99vw] top-[11.74vw] hidden lg:block"
        width={1090}
        height={1150}
        ringWidth={892}
        ringHeight={892}
        rings={rings}
      />
      <RingCluster
        tone="#FF5757"
        className="left-[46.11vw] top-[35.49vw] hidden lg:block"
        width={1480}
        height={1448}
        ringWidth={1166}
        ringHeight={1166}
        rings={featuredRings}
        rotation="rotate(-1.18deg)"
      />
      <div className="relative z-10 mx-auto grid w-full max-w-[1136px] gap-12 lg:grid-cols-[522px_542px] lg:gap-[72px] lg:pt-[72px]">
        <div className="order-2 flex flex-col gap-6 lg:order-1 lg:gap-[42px]">
          {caseImages.map((image) => (
            <div
              key={image.src}
              className="relative w-full overflow-hidden rounded-[24px] lg:h-[390px]"
            >
              <img
                className={`h-full w-full object-cover ${image.imageClassName}`}
                src={image.src}
                alt={image.alt}
              />
            </div>
          ))}
        </div>
        <div className="order-1 flex flex-col gap-7 lg:order-2 lg:pt-[10px]">
          <h2 className="font-lufga text-[32px] font-semibold leading-9 md:text-[44px] md:leading-[52px] lg:w-[450px] lg:text-[48px] lg:leading-[56px]">
            Featured case study: <span className="text-coral">Rayto Prolog</span>
          </h2>
          <h3 className="font-lufga text-xl font-semibold leading-8 md:text-2xl lg:w-[450px]">
            Building a clearer brand and digital presence for a logistics business.
          </h3>
          <p className="font-general text-base leading-[27px] md:text-lg md:leading-[30px] lg:w-[542px]">
            Rayto Prolog gave Smotiva an opportunity to work on its visual identity and website, bringing the business&apos;s presentation into a more coherent direction. This case study explores the branding, design decisions and website work completed for the project.
          </p>
          <h3 className="font-lufga text-xl font-semibold leading-8 md:text-2xl">Project details:</h3>
          <ul className="font-general text-base font-semibold leading-[27px] md:text-lg md:leading-[30px] lg:w-[542px]">
            <li>• Client: <span className="font-normal">Rayto Prolog</span></li>
            <li>• Industry: <span className="font-normal">Logistics</span></li>
            <li>• Scope: <span className="font-normal">Branding, visual identity and website design</span></li>
            <li>• Project focus: <span className="font-normal">Creating a more consistent brand presentation and digital presence</span></li>
          </ul>
          <Link className="inline-flex h-[60px] w-fit items-center justify-center rounded-xl bg-brand px-7 font-lufga text-base font-semibold leading-7 text-white shadow-effect-shadow-small" href="/case-studies/rayto-prolog">
            Explore the Rayto Prolog Case Study
          </Link>
        </div>
      </div>
    </section>

    <section className="relative w-full overflow-hidden bg-sky px-5 py-16 md:px-8 lg:h-[534px] lg:px-12 lg:py-0">
      <RingCluster
        tone="#0053FA"
        className="left-[31.94vw] top-[25.42vw] hidden lg:block"
        width={1090}
        height={1150}
        ringWidth={892}
        ringHeight={892}
        rings={rings}
      />
      <RingCluster
        tone="#FF5757"
        className="left-[59.375vw] top-[40.07vw] hidden lg:block"
        width={1090}
        height={1150}
        ringWidth={892}
        ringHeight={892}
        rings={rings}
      />
      <div className="relative z-10 mx-auto grid w-full max-w-[1136px] items-start gap-12 lg:grid-cols-[542px_522px] lg:gap-[72px] lg:pt-[72px]">
        <div className="flex flex-col items-start gap-6">
          <h2 className="font-lufga text-[32px] font-semibold leading-9 md:text-[44px] md:leading-[52px] lg:w-[450px] lg:text-[48px] lg:leading-[56px]">More than a finished design</h2>
          <p className="max-w-[468px] font-general text-base leading-[27px] md:text-lg md:leading-[30px]">A finished design shows you what the work looks like. A case study should also help you understand why the work was done, what the project needed and how the different pieces came together. That&apos;s why we aim to share the thinking behind our projects, not just the final visuals.</p>
          <Link className="inline-flex h-[63px] items-center justify-center rounded-xl border-[1.5px] border-ink px-7 font-lufga text-base font-semibold leading-7 shadow-effect-shadow-small" href="/contact">Bring Your Brand Up to Date</Link>
        </div>
        <div className="relative w-full overflow-hidden rounded-[24px] lg:h-[390px]">
          <img className="h-full w-full object-cover" src="/images/case/case-thinking.jpg" alt="A designer reviewing a website layout on a laptop" />
        </div>
      </div>
    </section>

    <section className="flex w-full items-center justify-center bg-cream px-3 py-[18px] md:px-8 md:py-5 lg:h-[596px] lg:px-[42px]">
      <div className="relative mx-auto flex min-h-[234px] w-full max-w-[1356px] items-center justify-center overflow-hidden rounded-[24px] bg-ink text-center md:min-h-[400px] md:rounded-[32px] lg:h-[500px] lg:rounded-[48px]">
        <img
          className="absolute left-0 top-0 h-full w-full max-w-none object-cover lg:left-[-4.42%] lg:top-[-8%] lg:h-[164.8%] lg:w-[108.85%]"
          src="/images/cta-warehouse.jpg"
          alt="Illustration of people talking about a business"
        />
        <div className="absolute inset-0 bg-ink/45" aria-hidden="true" />
        <div className="relative z-10 flex max-w-[708px] flex-col items-center gap-10 px-5 text-white">
          <h2 className="font-lufga text-[32px] font-medium leading-[48px] md:text-[44px] lg:text-[56px] lg:leading-[72px]">
            Have a project in <span className="relative inline-block">mind?<Brush className="hidden w-[208px] md:block" size="md" /></span>
          </h2>
          <p className="max-w-[570px] font-general text-base leading-[27px] md:text-lg">You don&apos;t need to have the perfect brief or know all the right technical terms. You just need to tell us what you&apos;re trying to do.</p>
          <Link className="inline-flex h-[60px] items-center justify-center rounded-xl bg-coral px-7 font-lufga text-base font-semibold leading-7 text-white" href="/contact">Let&apos;s start there</Link>
        </div>
      </div>
    </section>

    <Footer />
  </main>
);
