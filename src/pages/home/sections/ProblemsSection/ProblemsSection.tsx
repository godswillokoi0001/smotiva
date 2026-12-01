import { BrushArrow } from "../../../../components/site/BrushArrow";
import { Reveal, TextReveal } from "../../../../components/site/anim";

const copy = [
  "Your business has grown, but your brand still looks like it did when you started. Your website, social media and other materials don’t feel like they belong to the same business.",
  "You’ve paid for designs or a website, but you’re still the one explaining what makes your business different. People come across your business, but they don’t quite understand what you do or why they should choose you. And even when they do, reaching you isn’t always easy.",
  "You know something needs to change, but you’re not sure where to start. These problems don’t always mean you need to start over. Sometimes, your business simply needs a clearer direction and a better way to connect with the people you want to reach. That’s where Smotiva comes in.",
];

export const ProblemsSection = (): JSX.Element => {
  return (
    <section
      aria-labelledby="familiar-heading"
      className="relative w-full overflow-hidden bg-cream"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 py-[60px] md:px-8 md:py-12 lg:max-w-[1120px] lg:px-0 lg:py-[58px]">
        <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-[450px_minmax(0,500px)] lg:justify-between lg:gap-10">
          <div className="relative">
            <Reveal>
              <h2
                id="familiar-heading"
                className="max-w-[450px] font-lufga text-[32px] font-semibold leading-10 text-ink lg:text-[48px] lg:leading-[56px]"
              >
                <TextReveal text="Does any of this sound familiar?" />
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
