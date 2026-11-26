import { Brush } from "../../../../components/site/Brush";
import { Reveal, Stagger, StaggerItem, useParallax } from "../../../../components/site/anim";
import { Link } from "../../../../lib/router";

const services = [
  {
    title: "Brand Strategy",
    description:
      "Before deciding how your brand should look, let’s get clear on what it stands for, who it serves and what makes it worth choosing.",
    icon: "/images/v2/icon-brand.png",
    href: "/services/brand-strategy",
  },
  {
    title: "Brand Identity & Design",
    description:
      "Build a visual identity that reflects your business and gives people something clear and recognisable to remember.",
    icon: "/images/v2/icon-print.png",
    href: "/services/brand-identity-design",
  },
  {
    title: "Website Design & Development",
    description:
      "Give your business a website that explains what you do, presents your value clearly and makes the next step easy for visitors.",
    icon: "/images/v2/icon-code.png",
    href: "/services/website-design-development",
  },
  {
    title: "Content Creation & Video Production",
    description:
      "Give people more ways to understand your business through graphics, videos and other content that communicates what you offer.",
    icon: "/images/v2/icon-creative.png",
    href: "/services/content-creation-video-production",
  },
  {
    title: "Content & Brand Communication",
    description:
      "Make sure your business sounds like itself wherever people encounter it, from your website to your social media and marketing materials.",
    icon: "/images/v2/icon-content.png",
    href: "/services/content-brand-communication",
  },
  {
    title: "Social Media & Digital Marketing",
    description:
      "Help more of the right people discover your business through thoughtful content and relevant digital marketing.",
    icon: "/images/v2/icon-promo.png",
    href: "/services/social-media-digital-marketing",
  },
];

const rings = [
  { left: 198, top: 0 },
  { left: 140, top: 76 },
  { left: 70, top: 167 },
  { left: 0, top: 258 },
];

const RingGroup = ({ className }: { className: string }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute hidden h-[min(1558px,108.19vw)] w-[min(1541px,107.01vw)] lg:block ${className}`}
  >
    <div className="absolute inset-0 animate-orbit" style={{ animationDuration: "150s" }}>
      {rings.map((ring, index) => (
        <span
          key={index}
          className="absolute rounded-full border border-[#fff3db] bg-azure"
          style={{
            width: "80.08%",
            height: "79.2%",
            left: `${(ring.left / 1541) * 100}%`,
            top: `${(ring.top / 1558) * 100}%`,
            opacity: index === 0 ? 0.18 : 0.2,
          }}
        />
      ))}
    </div>
  </div>
);

export const ServicesSection = (): JSX.Element => {
  const parallax = useParallax<HTMLDivElement>(40);

  return (
    <section className="relative w-full overflow-hidden bg-cream py-16 lg:py-[96px]">
      <RingGroup className="left-[-55.97vw] top-[-11.94vw]" />
      <RingGroup className="left-[30vw] top-[65.97vw]" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col items-center px-5 md:px-8">
        <Reveal className="flex max-w-[625px] flex-col items-center text-center">
          <h2 className="relative font-lufga text-[32px] font-semibold leading-10 text-ink lg:text-[48px] lg:leading-[56px]">
            What we can help you with
            <Brush size={129} x={294} className="w-[86px] lg:w-[129px]" />
          </h2>
          <p className="mt-6 max-w-[556px] font-general text-base font-normal leading-6 text-ink md:text-[18px] md:leading-[30px] lg:mt-[32px]">
            From branding and web design to content and digital marketing, we
            bring the right pieces together to help your business communicate
            clearly and grow with direction.
          </p>
        </Reveal>

        <div
          ref={parallax}
          className="relative mt-12 w-full max-w-[1514px] lg:mt-[96px] lg:w-[1514px] lg:max-w-none lg:shrink-0"
        >
          <div className="rounded-[32px] bg-ink px-5 py-8 md:px-10 lg:flex lg:h-[1008px] lg:flex-col lg:justify-center lg:rounded-[48px] lg:px-[42px] lg:py-[96px]">
            <Stagger className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-[32px] lg:gap-y-[50px]">
              {services.map((service, index) => (
                <StaggerItem key={service.href}>
                  <Link
                    className="group flex h-full min-h-[300px] flex-col items-start gap-6 rounded-[11px] border border-[#d8d8d8] bg-sky p-8 transition-transform duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(0,0,0,0.18)] lg:min-h-[383px]"
                    href={service.href}
                  >
                    <span
                      className="flex h-14 w-14 shrink-0 animate-float items-center justify-center rounded-full bg-sky"
                      style={{ animationDelay: `${index * 0.45}s` }}
                    >
                      <img
                        className="h-[34px] w-[34px] object-contain"
                        alt=""
                        aria-hidden="true"
                        src={service.icon}
                      />
                    </span>
                    <h3 className="font-lufga text-[20px] font-semibold leading-6 text-ink">
                      {service.title}
                    </h3>
                    <p className="font-general text-[16px] font-normal leading-6 text-ink">
                      {service.description}
                    </p>
                    <span className="inline-flex items-center gap-1 font-general text-[16px] font-medium leading-6 text-ink">
                      Learn More
                      <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </span>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  );
};
