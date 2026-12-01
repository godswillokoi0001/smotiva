import { Brush } from "../../../../components/site/Brush";
import {
  Reveal,
  Stagger,
  StaggerItem,
  TextReveal,
  useParallax,
} from "../../../../components/site/anim";

const reasons = [
  {
    title: "We start with your business, not just the brief.",
    body: "A request for a logo, website or social media design may be the starting point. We also want to understand what you need that work to achieve.",
  },
  {
    title: "We look at the bigger picture.",
    body: "Your brand, website and communication influence how people experience your business. We consider how they fit together instead of treating every deliverable as a separate job.",
  },
  {
    title: "We explain things clearly.",
    body: "You shouldn’t need to understand design or technology jargon to make decisions about your own business. We keep the conversation practical and straightforward.",
  },
  {
    title: "We create with purpose.",
    body: "Every project should have a reason behind it. We want the work to make sense for your business, your audience and the direction you’re heading.",
  },
];

const ringPositions = [
  { left: 198, top: 0 },
  { left: 140, top: 76 },
  { left: 70, top: 167 },
  { left: 0, top: 258 },
];

const RingGroup = ({ className }: { className: string }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute hidden h-[min(1521px,105.63vw)] w-[min(1494px,103.75vw)] lg:block ${className}`}
  >
    <div className="absolute inset-0 animate-orbit" style={{ animationDuration: "130s" }}>
      {ringPositions.map((ring, index) => (
        <span
          key={index}
          className="absolute rounded-full bg-[#3f7efd]"
          style={{
            width: "80.39%",
            height: "78.96%",
            left: `${(ring.left / 1494) * 100}%`,
            top: `${(ring.top / 1521) * 100}%`,
            opacity: index === 0 ? 0.18 : 0.2,
          }}
        />
      ))}
    </div>
  </div>
);

export const WhySmotivaSection = (): JSX.Element => {
  const parallax = useParallax<HTMLDivElement>(40);

  return (
    <section className="relative w-full overflow-hidden bg-sky py-14 md:py-16 lg:py-[96px]">
      <RingGroup className="left-[-66.94vw] top-[-9.58vw]" />
      <RingGroup className="left-[61.94vw] top-[-3.19vw]" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col items-center px-5 md:px-8">
        <Reveal className="flex max-w-[700px] flex-col items-start text-left md:items-center md:text-center">
          <h2 className="relative font-lufga text-[32px] font-semibold leading-10 text-ink lg:text-[48px] lg:leading-[56px]">
            <TextReveal text="Why work with Smotiva?" />
            <Brush
              size={188}
              x={360}
              className="left-[80px] w-[126px] translate-x-0 lg:w-[188px]"
            />
          </h2>
          <p className="mt-6 max-w-[556px] font-general text-base font-normal leading-7 text-ink lg:mt-[32px] lg:text-[20px] lg:leading-[30px]">
            We go beyond individual services to bring clarity, strategy, and
            consistency to every part of your brand’s digital presence.
          </p>
        </Reveal>

        <div
          ref={parallax}
          className="relative mt-10 w-full max-w-[1500px] md:mt-12 lg:mt-[96px] lg:w-[1500px] lg:max-w-none lg:shrink-0"
        >
          <div className="rounded-[32px] px-0 py-7 md:px-10 md:py-8 lg:flex lg:h-[406px] lg:flex-col lg:justify-center lg:rounded-[48px] lg:px-[42px] lg:py-[38px]">
            <Stagger className="grid w-full grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 md:gap-5 lg:mx-auto lg:max-w-[1112px] lg:grid-cols-4 lg:gap-[24px]">
              {reasons.map((reason, index) => (
                <StaggerItem key={reason.title}>
                  <article
                    className="flex h-full min-h-0 animate-breathe flex-col gap-6 rounded-[11px] border border-[#d8d8d8] bg-ink p-6 transition-colors duration-300 hover:border-azure/70 md:min-h-[300px] lg:min-h-[330px] lg:p-8"
                    style={{ animationDelay: `${index * 0.7}s` }}
                  >
                    <h3 className="max-w-[270px] font-lufga text-[20px] font-semibold leading-6 text-cream md:max-w-none">
                      {reason.title}
                    </h3>
                    <p className="font-general text-base font-normal leading-7 text-sky md:leading-6">
                      {reason.body}
                    </p>
                  </article>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  );
};
