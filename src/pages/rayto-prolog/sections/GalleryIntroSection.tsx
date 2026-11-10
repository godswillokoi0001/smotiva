import { RingCluster } from "../../services/components/RingCluster";

const ringOffsets = [
  { left: 198, top: 0 },
  { left: 140, top: 76 },
  { left: 70, top: 167 },
  { left: 0, top: 258 },
];

/** Sky "Bringing the pieces together" block that introduces the gallery. */
export const GalleryIntroSection = (): JSX.Element => (
  <section className="relative w-full overflow-hidden bg-cream">
    <div className="relative flex h-[400px] w-full flex-col items-center justify-center gap-6 overflow-hidden rounded-[20px] bg-sky px-5 pt-12 text-center md:h-[380px] lg:h-[357px] lg:gap-[30px] lg:px-[250px] lg:py-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[80px] top-[-38px] h-[69px] w-[69px] rounded-full bg-ink blur-[200px]"
      />
      <RingCluster
        tone="#0053FA"
        className="left-[36.32vw] top-[299px] hidden lg:block"
        width={1090}
        height={1150}
        ringWidth={892}
        ringHeight={892}
        rings={ringOffsets}
      />
      <h2 className="relative z-10 max-w-[940px] font-lufga text-[32px] font-semibold leading-10 text-ink md:text-[40px] md:leading-[56px] lg:text-[48px] lg:leading-[72px]">
        Bringing the pieces together
      </h2>
      <p className="relative z-10 max-w-[784px] font-general text-base font-normal leading-[27px] text-ink md:text-[18px]">
        The project brought the visual identity and website into one body of work. Instead of
        presenting the branding and digital experience as unrelated deliverables, the case study
        shows how they were approached as parts of the same brand.
      </p>
      <span className="relative z-10 font-lufga text-lg font-semibold leading-8 text-[#47494d] lg:text-2xl">
        Project gallery
      </span>
    </div>
  </section>
);
