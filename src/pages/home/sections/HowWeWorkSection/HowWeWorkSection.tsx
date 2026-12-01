import { Reveal, Stagger, StaggerItem, TextReveal } from "../../../../components/site/anim";

const steps = [
  {
    number: "01",
    title: "Understand",
    description:
      "We learn about your business, your audience and what you want to achieve.",
  },
  {
    number: "02",
    title: "Direct:",
    description:
      "We establish a clear direction for the work, so decisions are based on your goals rather than guesswork.",
  },
  {
    number: "03",
    title: "Connect:",
    description:
      "We bring the relevant parts of your brand, website and communication together.",
  },
  {
    number: "04",
    title: "Execute:",
    description:
      "We turn the plan into practical deliverables your business can use.",
  },
];

export const HowWeWorkSection = (): JSX.Element => {
  return (
    <section className="relative w-full overflow-hidden bg-ink py-10 md:py-16 lg:py-[128px]">
      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col items-center px-5 md:px-8 lg:px-0">
        <Reveal className="flex flex-col items-center text-center">
          <h2 className="font-lufga text-[32px] font-semibold leading-10 text-cream lg:text-[48px] lg:leading-[56px]">
            <TextReveal text="How we work" />
          </h2>
          <p className="mt-3 font-general text-base font-normal leading-7 text-sky lg:mt-[8px] lg:text-[18px] lg:leading-[30px]">
            Understand. Direct. Connect. Execute.
          </p>
        </Reveal>

        <div className="relative mt-10 w-full md:mt-14 lg:mt-[32px] lg:min-h-[240px] lg:px-[10px] lg:pt-4">
          <div className="absolute left-[45px] top-6 hidden h-0.5 w-[calc(100%-90px)] bg-cream/35 lg:top-10 lg:block lg:w-[905px]" />
          <div className="absolute left-[45px] top-6 hidden h-0.5 w-[calc(100%-90px)] origin-left animate-rail bg-cream/35 lg:top-10 lg:block lg:w-[905px]" />
          <Stagger className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 md:gap-10 lg:grid-cols-4 lg:gap-[32px]">
            {steps.map((step) => (
              <StaggerItem
                key={step.number}
                className="flex flex-col items-center text-center md:items-start md:text-left"
              >
                <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-ink font-lufga text-[20px] font-semibold leading-10 text-white">
                  {step.number}
                </span>
                <h3 className="mt-6 font-lufga text-[20px] font-semibold leading-8 text-cream lg:mt-3">
                  {step.title}
                </h3>
                <p className="mt-3 font-general text-base font-normal leading-6 text-sky lg:mt-4">
                  {step.description}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <Reveal delay={0.15}>
          <p className="mt-7 max-w-[556px] text-center font-general text-base font-normal leading-7 text-sky md:mt-14 lg:mt-[32px] lg:text-[18px] lg:leading-[30px]">
            The process may vary depending on the project, but the aim stays the
            same: work that has a clear purpose.
          </p>
        </Reveal>
      </div>
    </section>
  );
};
