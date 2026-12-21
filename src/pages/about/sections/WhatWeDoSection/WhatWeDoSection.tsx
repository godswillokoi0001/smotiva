import {
  Compass,
  FileText,
  Megaphone,
  MonitorSmartphone,
  PenTool,
  Search,
  type LucideIcon,
} from "lucide-react";
import { Brush } from "../../../../components/site/Brush";

type Service = { title: string; icon: LucideIcon; description: string };

const services: Service[] = [
  {
    title: "Brand Strategy & Identity",
    icon: Compass,
    description:
      "Build a strong foundation with a clear brand strategy, positioning, messaging, and visual identity that helps people recognize, trust, and remember your business.",
  },
  {
    title: "Website Design & Development",
    icon: MonitorSmartphone,
    description:
      "Create websites that not only look professional but clearly communicate your value, improve user experience, and encourage visitors to take action.",
  },
  {
    title: "Search Engine Optimization (SEO)",
    icon: Search,
    description:
      "Increase your visibility on search engines and help potential customers discover your business through technical SEO, on-page optimisation, keyword strategy, local SEO, and performance improvements.",
  },
  {
    title: "Content Creation",
    icon: PenTool,
    description:
      "Connect with your audience through engaging graphics, videos, photography, and written content that supports your brand message and marketing goals.",
  },
  {
    title: "Brand Communication",
    icon: FileText,
    description:
      "Maintain a consistent voice across your website, social media, marketing materials, and customer interactions to strengthen trust and recognition.",
  },
  {
    title: "Digital Marketing",
    icon: Megaphone,
    description:
      "Reach the right people through targeted campaigns, social media marketing, paid advertising, and digital strategies designed to generate awareness, leads, and business growth.",
  },
];

export const WhatWeDoSection = (): JSX.Element => (
  <section className="w-full bg-[#ededed] lg:min-h-[1558px]">
    <div className="bg-[#ededed]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center px-5 pb-10 pt-12 text-center md:px-8 md:pt-16 lg:px-12 lg:pb-[96px] lg:pt-[96px]">
        <h2 className="mx-auto w-fit text-center font-lufga text-[32px] font-semibold leading-10 tracking-[-0.05em] text-ink lg:text-[48px] lg:leading-[56px]">
          What We{" "}
          <span className="relative inline-block">
            Do
            <Brush className=" w-[70px] lg:w-[90px]" size="md" />
          </span>
        </h2>
        <p className="mx-auto mt-6 max-w-[760px] text-center font-general text-base font-medium leading-[30px] text-ink lg:text-[18px]">
          We help businesses create a consistent, strategic, and results-driven
          digital presence through a combination of branding, design,
          technology, and marketing.
        </p>
      </div>
    </div>
    <div className="px-5 pb-12 md:px-8 lg:px-12 lg:pb-0">
      <div className="mx-auto w-full max-w-[1344px] rounded-[48px] bg-ink px-5 py-12 md:px-8 md:py-16 lg:px-[112px] lg:py-[96px]">
        <ul className="mx-auto grid max-w-[1120px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {services.map((service) => (
            <li
              key={service.title}
              className="flex flex-col items-start gap-6 rounded-[11px] border border-[#d8d8d8] bg-sky p-6 lg:h-[338px] lg:p-8"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-cream text-ink">
                <service.icon aria-hidden="true" className="h-7 w-7" strokeWidth={1.5} />
              </span>
              <h3 className="font-lufga text-xl font-semibold leading-7 text-ink">
                {service.title}
              </h3>
              <p className="font-general text-base font-medium leading-[30px] lg:text-[18px] text-ink">
                {service.description}
              </p>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-[52px] max-w-[820px] text-center font-general text-base font-medium leading-[30px] text-cream lg:text-[18px]">
          Every service works together to create a stronger, more cohesive brand
          presence. By aligning strategy, design, content, SEO, and digital
          marketing, we help businesses communicate clearly, attract the right
          audience, and grow with confidence.
        </p>
      </div>
    </div>
  </section>
);
