import { Reveal, Stagger, StaggerItem } from "../../../../components/site/anim";
import { Link } from "../../../../lib/router";

const cards = [
  {
    src: "/images/v2/case-1.png",
    alt: "Rayto Prolog branded work vests",
    href: "/case-studies/rayto-prolog",
  },
  {
    src: "/images/v2/case-2.jpg",
    alt: "Editorial brand presentation mockup",
    href: "https://raytoprolog.com",
  },
  {
    src: "/images/v2/case-3.jpg",
    alt: "Packaging and print collateral mockup",
    href: "https://raytoprolog.com",
  },
  {
    src: "/images/v2/case-4.jpg",
    alt: "Website design mockup on a laptop",
    href: "/case-studies/rayto-prolog",
  },
];

export const CaseStudiesSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-cream py-16 md:py-14 lg:py-[72px]">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center px-5 md:px-8 lg:px-[10px]">
        <Stagger className="grid w-full grid-cols-1 gap-x-5 gap-y-[34px] py-0 sm:grid-cols-2 md:gap-y-5 lg:gap-x-[32px] lg:gap-y-[20px] lg:py-[10px]">
          {cards.map((card, index) => (
            <StaggerItem key={card.src} interactive>
              <Link
                className="group relative mx-auto block aspect-square h-auto w-full max-w-[272px] overflow-hidden rounded-[24px] bg-sky md:aspect-auto md:h-[380px] md:max-w-none lg:h-[465px]"
                href={card.href}
                {...(card.href.startsWith("https://") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <img
                  className="h-full w-full animate-kenburns object-cover"
                  style={{ animationDelay: `${index * 1.6}s` }}
                  src={card.src}
                  alt={card.alt}
                  loading="lazy"
                />
              </Link>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal delay={0.1} className="mt-12 flex w-full flex-col items-center gap-4 lg:mt-[48px] lg:gap-[28px]">
          <p className="font-lufga text-[20px] font-medium leading-8 text-ink lg:text-[24px] lg:leading-[32px]">
            Featured project: Rayto Prolog
          </p>
          <Link
            className="inline-flex h-[59px] items-center justify-center rounded-xl border-[1.5px] border-ink px-7 font-general text-base font-medium leading-6 text-ink transition-colors duration-300 hover:bg-ink hover:text-cream"
            href="/case-studies/rayto-prolog"
          >
            View Case Study→
          </Link>
        </Reveal>
      </div>
    </section>
  );
};
