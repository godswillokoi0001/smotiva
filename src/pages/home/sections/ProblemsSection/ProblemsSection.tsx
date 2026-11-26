import { BrushArrow } from "../../../../components/site/BrushArrow";
import { Reveal, useParallax } from "../../../../components/site/anim";
import { SectionBackgroundGraphics } from "../../../../components/site/SectionBackgroundGraphics";

const copy = [
  "Your business has grown, but your brand still looks like it did when you started. Your website, social media and other materials don’t feel like they belong to the same business.",
  "You’ve paid for designs or a website, but you’re still the one explaining what makes your business different. People come across your business, but they don’t quite understand what you do or why they should choose you. And even when they do, reaching you isn’t always easy.",
  "You know something needs to change, but you’re not sure where to start. These problems don’t always mean you need to start over. Sometimes, your business simply needs a clearer direction and a better way to connect with the people you want to reach. That’s where Smotiva comes in.",
];

export const ProblemsSection = (): JSX.Element => {
  const rings = useParallax<HTMLDivElement>(90);

  return (
    <section
      aria-labelledby="familiar-heading"
      className="relative w-full overflow-hidden bg-cream"
    >
      <div ref={rings} className="hidden lg:block">
        <SectionBackgroundGraphics
          tone="coral"
          className="left-[-33.611vw] top-[14.722vw]"
          positions={[
            { left: 198, top: 0 },
            { left: 140, top: 76 },
            { left: 70, top: 167 },
            { left: 0, top: 258 },
          ]}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 py-12 md:px-8 lg:max-w-[1120px] lg:px-0 lg:py-[58px]">
        <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-[450px_minmax(0,500px)] lg:justify-between lg:gap-10">
          <div className="relative">
            <Reveal>
              <h2
                id="familiar-heading"
                className="max-w-[450px] font-lufga text-[32px] font-semibold leading-10 text-ink lg:text-[48px] lg:leading-[56px]"
              >
                Does any of this sound familiar?
              </h2>
            </Reveal>
            <BrushArrow className="absolute left-[88%] top-[17px] hidden w-[130px] lg:block" />
          </div>
          <Reveal delay={0.1} className="flex flex-col gap-6 text-sm font-medium leading-6 text-ink md:text-base md:leading-7 lg:gap-[30px] lg:text-[18px] lg:leading-[30px]">
            {copy.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
};
