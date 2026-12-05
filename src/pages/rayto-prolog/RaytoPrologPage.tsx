import { Brush } from "../../components/site/Brush";
import { EditorialCta } from "../../components/site/EditorialCta";
import { EditorialHero } from "../../components/site/EditorialHero";
import { Footer } from "../../components/site/Footer";
import { Navbar } from "../../components/site/Navbar";
import { BannerSection } from "./sections/BannerSection";
import { GalleryIntroSection } from "./sections/GalleryIntroSection";
import { MockGridSection } from "./sections/MockGridSection";
import {
  RaytoBrandingRings,
  RaytoProjectRing,
  SplitFeatureSection,
} from "./sections/SplitFeatureSection";

const brandMocks = [
  { src: "/images/rayto/project.jpg", alt: "Rayto Prolog brand presentation mockup" },
  { src: "/images/rayto/brand-1.jpg", alt: "Rayto Prolog brand collateral mockup" },
  { src: "/images/rayto/brand-2.jpg", alt: "Rayto Prolog stationery mockup" },
  { src: "/images/rayto/brand-3.jpg", alt: "Rayto Prolog logo mockup" },
];

const websiteMocks = [
  { src: "/images/rayto/website-1.jpg", alt: "Rayto Prolog homepage with a truck hero image", className: "object-top" },
  { src: "/images/rayto/website-2.jpg", alt: "Rayto Prolog website about section", className: "object-top" },
  { src: "/images/rayto/website-3.jpg", alt: "Rayto Prolog website services section", className: "object-top" },
  { src: "/images/rayto/website-4.jpg", alt: "Rayto Prolog website advantages section", className: "object-top" },
];

const galleryImages = [
  { src: "/images/rayto/gallery-1.jpg", alt: "Rayto Prolog brand asset" },
  { src: "/images/rayto/gallery-2.jpg", alt: "Rayto Prolog brand asset" },
  { src: "/images/rayto/gallery-3.jpg", alt: "Rayto Prolog brand asset" },
  { src: "/images/rayto/gallery-4.jpg", alt: "Rayto Prolog brand asset" },
  { src: "/images/rayto/gallery-5.jpg", alt: "Rayto Prolog brand asset" },
  { src: "/images/rayto/gallery-6.jpg", alt: "Rayto Prolog brand asset" },
  { src: "/images/rayto/brand-2.jpg", alt: "Rayto Prolog stationery mockup" },
  { src: "/images/rayto/gallery-7.jpg", alt: "Rayto Prolog brand asset" },
];

export const RaytoPrologPage = (): JSX.Element => (
  <main className="w-full overflow-x-clip bg-cream text-ink">
    <Navbar />

    <EditorialHero
      image="/images/hero-rayto.jpg"
      imageAlt="A woman working at a desk"
      imageClassName="left-[-28.35%] top-[-73.15%] h-[181.03%] w-[150.07%]"
      headingClassName="lg:max-w-[800px]"
      bodyClassName="lg:max-w-[662px]"
      heading={
        <>
          Rayto Prolog: <br />
          Bringing the brand <span className="relative inline-block">together.
            <Brush className=" w-[150px] md:w-[190px] lg:w-[217px]" size="lg" />
          </span>
        </>
      }
      body={
        <p>
          A business&apos;s identity is more than its logo. It&apos;s the overall impression people
          get from the way the business presents itself, communicates and shows up online. For Rayto
          Prolog, Smotiva worked on the visual branding and website, with the aim of creating a more
          consistent presentation for the business.
        </p>
      }
    />

    <SplitFeatureSection
      tone="cream"
      title="The project"
      image="/images/rayto/project.jpg"
      imageAlt="A woman reviewing a laptop at a desk"
      imageSide="left"
      sectionClassName="lg:h-[534px]"
      textGapClassName="gap-6 lg:gap-[37px]"
      bodyClassName="font-general text-base font-normal leading-[27px] md:text-[18px] md:leading-[30px]"
      decor={<RaytoProjectRing />}
    >
      <p>
        Rayto Prolog operates in the logistics space, where a clear and professional presentation can
        help customers understand who they&apos;re dealing with. The project gave us an opportunity to
        work on the brand&apos;s visual identity and digital presence as connected parts of the same
        business.
      </p>
    </SplitFeatureSection>

    <SplitFeatureSection
      tone="sky"
      title="The branding"
      image="/images/rayto/branding.jpg"
      imageAlt="Rayto Prolog branding presentation"
      imageSide="right"
      sectionClassName="lg:h-[584px]"
      textGapClassName="gap-6"
      bodyClassName="max-w-[468px] gap-[30px] font-general text-base font-normal leading-[27px] md:text-[18px] md:leading-[30px]"
      decor={<RaytoBrandingRings />}
    >
      <p>
        The Rayto Prolog logo is built around a custom monogram that combines the initials R and P,
        creating a distinctive symbol unique to the brand. Its forward-leaning form represents
        movement, progress, and efficiency, reflecting Rayto Prolog&apos;s commitment to delivering
        reliable logistics solutions with speed and precision.
      </p>
      <p>
        At the same time, the balanced geometric construction communicates stability, trust, and
        professionalism, reinforcing the confidence clients place in the company.
      </p>
    </SplitFeatureSection>

    <BannerSection
      title="Project deliverables included:"
      className="lg:h-[236px]"
      titleClassName="lg:w-[679px]"
      textClassName="lg:w-[446px]"
    >
      <p>• Logo and visual identity</p>
      <p>• Brand presentation and supporting visual direction</p>
      <p>• Brand guide</p>
      <p>• Related branding assets</p>
    </BannerSection>

    <MockGridSection
      images={brandMocks}
      sectionClassName="pt-12 md:pt-16 lg:h-[1034px] lg:pt-[58px] lg:pb-0"
      gridClassName="lg:gap-x-[32px] lg:gap-y-[20px]"
    />

    <BannerSection
      title="The website"
      className="lg:h-[206px]"
      titleClassName="lg:w-[280px]"
      textClassName="lg:w-[754px]"
    >
      <p>
        The website was another part of the project&apos;s digital presence, giving the brand a
        dedicated online space. The design needed to work alongside the visual identity so the overall
        presentation felt connected rather than like separate pieces produced at different times.
      </p>
    </BannerSection>

    <MockGridSection
      images={websiteMocks}
      sectionClassName="pt-12 md:pt-16 lg:h-[1034px] lg:pt-[58px] lg:pb-0"
      gridClassName="lg:gap-x-[32px] lg:gap-y-[20px]"
    />

    <GalleryIntroSection />

    <MockGridSection
      images={galleryImages}
      sectionClassName="pt-10 md:pt-14 lg:h-[2190px] lg:pt-[90px] lg:pb-0"
      gridClassName="lg:gap-x-[32px] lg:gap-y-[50px]"
    />

    <EditorialCta
      heading={
        <>
          Have a project of your <span className="relative inline-block">own?
            <Brush className="hidden w-[208px] md:block" size="md" />
          </span>
        </>
      }
      body={
        <p>
          Whether you&apos;re starting a new business or improving an existing brand, Smotiva can help
          you work out what needs attention and how to move forward.
        </p>
      }
    />

    <Footer />
  </main>
);
