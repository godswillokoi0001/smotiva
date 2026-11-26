import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Reveal, Stagger, StaggerItem, useParallax } from "../../../../components/site/anim";
import { SectionBackgroundGraphics } from "../../../../components/site/SectionBackgroundGraphics";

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
  const lineRef = useRef<HTMLDivElement | null>(null);
  const rings = useParallax<HTMLDivElement>(70);

  useEffect(() => {
    const line = lineRef.current;
    if (!line) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const tween = gsap.fromTo(
      line,
      { scaleX: 0 },
      {
        scaleX: 1,
        transformOrigin: "left center",
        ease: "none",
        scrollTrigger: {
          trigger: line,
          start: "top 85%",
          end: "bottom 55%",
          scrub: 0.5,
        },
      },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-ink py-16 lg:py-[128px]">
      <div ref={rings} className="hidden lg:block">
        <SectionBackgroundGraphics
          tone="paleBlue"
          className="left-[56.736vw] top-[-3.958vw]"
          positions={[
            { left: 198, top: 0 },
            { left: 140, top: 76 },
            { left: 70, top: 167 },
            { left: 0, top: 258 },
          ]}
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col items-center px-5 md:px-8">
        <Reveal className="flex flex-col items-center text-center">
          <h2 className="font-lufga text-[32px] font-semibold leading-10 text-cream lg:text-[48px] lg:leading-[56px]">
            How we work
          </h2>
          <p className="mt-3 font-general text-base font-normal leading-7 text-sky lg:mt-[8px] lg:text-[18px] lg:leading-[30px]">
            Understand. Direct. Connect. Execute.
          </p>
        </Reveal>

        <div className="relative mt-14 w-full lg:mt-[32px] lg:min-h-[240px] lg:pt-4">
          <div className="absolute left-[45px] top-6 hidden h-px w-[calc(100%-90px)] bg-cream/25 lg:top-10 lg:block" />
          <div
            ref={lineRef}
            className="absolute left-[45px] top-6 hidden h-px w-[calc(100%-90px)] bg-cream lg:top-10 lg:block"
          />
          <Stagger className="grid w-full grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[32px]">
            {steps.map((step, index) => (
              <StaggerItem key={step.number} className="flex flex-col items-start">
                <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-ink font-lufga text-[20px] font-semibold leading-10 text-white ring-1 ring-cream/30">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 animate-ping rounded-full ring-1 ring-cream/40"
                    style={{ animationDuration: "3.4s", animationDelay: `${index * 0.55}s` }}
                  />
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
          <p className="mt-14 max-w-[556px] text-center font-general text-base font-normal leading-7 text-sky lg:mt-[32px] lg:text-[18px] lg:leading-[30px]">
            The process may vary depending on the project, but the aim stays the
            same: work that has a clear purpose.
          </p>
        </Reveal>
      </div>
    </section>
  );
};
