import type { ReactNode } from "react";
import { Link } from "../../../../lib/router";
import { RingCluster } from "../../components/RingCluster";

type Service = {
  title: ReactNode;
  description: string;
  icon: string;
  slug: string;
};

const services: Service[] = [
  {
    title: "Brand Strategy",
    description:
      "Before deciding how your brand should look, let's get clear on what it stands for, who it serves and what makes it worth choosing.",
    icon: "/images/icons/brand-building%201.svg",
    slug: "brand-strategy",
  },
  {
    title: "Brand Identity & Design",
    description:
      "Build a visual identity that reflects your business and gives people something clear and recognisable to remember.",
    icon: "/images/icons/print%201.svg",
    slug: "brand-identity-design",
  },
  {
    title: (
      <>
        Website Design &amp;
        <br />
        Development
      </>
    ),
    description:
      "Give your business a website that explains what you do, presents your value clearly and makes the next step easy for visitors.",
    icon: "/images/icons/coding%201.svg",
    slug: "website-design-development",
  },
  {
    title: (
      <>
        Content Creation
        <br />
        &amp; Video Production
      </>
    ),
    description:
      "Give people more ways to understand your business through graphics, videos and other content that communicates what you offer.",
    icon: "/images/icons/creative%20(1)%201.svg",
    slug: "content-creation-video-production",
  },
  {
    title: (
      <>
        Content &amp; Brand
        <br />
        Communication
      </>
    ),
    description:
      "Make sure your business sounds like itself wherever people encounter it, from your website to your social media and marketing materials.",
    icon: "/images/icons/content-creator%201.svg",
    slug: "content-brand-communication",
  },
  {
    title: (
      <>
        Social Media
        <br />
        &amp; Digital Marketing
      </>
    ),
    description:
      "Help more of the right people discover your business through thoughtful content and relevant digital marketing.",
    icon: "/images/icons/promotion%201.svg",
    slug: "social-media-digital-marketing",
  },
];

const rings = [
  { left: 279, top: 52 },
  { left: 197, top: 108 },
  { left: 99, top: 174 },
  { left: 0, top: 241 },
];

export const ServiceGridSection = (): JSX.Element => {
  return (
    <section className="relative w-full overflow-hidden bg-cream">
      <div className="relative mx-auto flex w-full flex-col justify-center py-14 md:py-20 lg:h-[1008px] lg:w-[1514px] lg:max-w-none lg:shrink-0 lg:rounded-[48px] lg:bg-ink lg:px-[42px] lg:py-0">
        <RingCluster
          tone="#0053FA"
          className="left-[-88vw] top-[19.4vw] hidden lg:block"
          rotation="rotate(13.09deg)"
          width={1031}
          height={856}
          ringWidth={1031}
          ringHeight={856}
          rings={rings}
        />
        <RingCluster
          tone="#0053FA"
          className="left-[98vw] top-[8.35vw] hidden lg:block"
          rotation="rotate(-91.82deg)"
          width={1031}
          height={856}
          ringWidth={1031}
          ringHeight={856}
          rings={[
            { left: 0, top: 8 },
            { left: 75, top: 73 },
            { left: 165, top: 151 },
            { left: 255, top: 229 },
          ]}
        />

        <div className="relative z-10 mx-auto grid w-full max-w-[1356px] grid-cols-1 justify-items-center gap-8 px-5 sm:grid-cols-2 md:px-8 lg:flex lg:max-w-none lg:flex-wrap lg:justify-center lg:gap-x-[40px] lg:gap-y-[30px] lg:px-0">
          {services.map((service, index) => (
            <article
              key={index}
              className="flex h-full min-h-[383px] w-full max-w-[352px] flex-col items-start gap-6 rounded-[11px] border border-solid border-[#d8d8d8] bg-sky p-8 lg:h-[365px] lg:min-h-0 lg:w-[340px]"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-sky">
                <img
                  className="h-[42px] w-[42px] object-contain"
                  src={service.icon}
                  alt=""
                  aria-hidden="true"
                />
              </span>
              <h3 className="font-lufga text-xl font-semibold leading-6 text-ink">
                {service.title}
              </h3>
              <p className="font-general text-base font-normal leading-6 text-ink">
                {service.description}
              </p>
              <Link
                className="font-lufga text-base font-medium leading-6 text-ink transition-opacity hover:opacity-70"
                href={`/services/${service.slug}`}
              >
                Learn More&rarr;
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
