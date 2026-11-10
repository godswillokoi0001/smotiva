import { Link } from "../../../../lib/router";

const projectImages = [
  {
    alt: "Rayto Prolog packaging mockup",
    src: "/images/rayto/gallery-6.jpg",
    imageClass: "left-[-4.23%] top-0 h-full w-[108.47%]",
    cardClass: "bg-sky",
  },
  {
    alt: "Rayto Prolog branded collateral mockup",
    src: "/images/rayto/brand-3.jpg",
    imageClass: "left-[-5.54%] top-[-1.08%] h-[102.37%] w-[111.07%]",
    cardClass: "bg-cream",
  },
  {
    alt: "Rayto Prolog website mockup",
    src: "/images/rayto/project.jpg",
    imageClass: "left-[-6.84%] top-[-2.37%] h-[104.73%] w-[113.68%]",
    cardClass: "",
  },
  {
    alt: "Rayto Prolog brand application mockup",
    src: "/images/rayto/brand-1.jpg",
    imageClass: "left-[-6.84%] top-[-2.37%] h-[104.73%] w-[113.68%]",
    cardClass: "",
  },
];

export const CaseStudiesSection = (): JSX.Element => {
  return (
    <section
      id="case-studies"
      className="relative w-full bg-sky pb-10 pt-2 lg:bg-cream lg:py-12"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-8 lg:px-12">
        <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-x-8 lg:gap-x-[32px] lg:gap-y-[20px] lg:px-[10px] lg:py-[10px]">
          {projectImages.map((project, index) => (
            <figure
              key={index}
              className={`relative aspect-[614/465] w-full overflow-hidden rounded-[24px] ${project.cardClass}`}
            >
              <img
                className={`absolute max-w-none object-cover ${project.imageClass}`}
                src={project.src}
                alt={project.alt}
              />
            </figure>
          ))}
        </div>

        <div className="mx-auto mt-8 flex w-full flex-col items-center justify-center gap-7 text-center lg:mt-[10px] lg:gap-[28px]">
          <p className="w-full max-w-[366px] font-lufga text-xl font-medium leading-8 text-ink lg:text-2xl">
            Featured project: Rayto Prolog
          </p>
          <Link
            className="group relative inline-flex h-[59px] w-fit items-center justify-center rounded-xl border-[1.5px] border-ink px-7 font-general text-base font-medium leading-6 text-ink shadow-effect-shadow-small transition-colors hover:bg-ink hover:text-cream"
            href="/case-studies/rayto-prolog"
          >
            View Case Study→
          </Link>
        </div>
      </div>
    </section>
  );
};
