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
      "Positioning, messaging and visual identity that make your business clear, credible and memorable.",
  },
  {
    title: "Website Design & Development",
    icon: MonitorSmartphone,
    description:
      "Fast, accessible websites designed around your customers — easy to understand, easy to use, easy to choose.",
  },
  {
    title: "Search Engine Optimization (SEO)",
    icon: Search,
    description:
      "Technical and content SEO that helps the right people find you when they are ready to buy.",
  },
  {
    title: "Content Creation",
    icon: PenTool,
    description:
      "Words, visuals and video that explain your value and keep your brand present where your audience is.",
  },
  {
    title: "Brand Communication",
    icon: FileText,
    description:
      "A consistent voice and message across every touchpoint, so people always know what you stand for.",
  },
  {
    title: "Digital Marketing",
    icon: Megaphone,
    description:
      "Campaigns and channels working together to turn attention into enquiries, sales and loyalty.",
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
          We help businesses build a consistent, strategic and results-driven
          presence by bringing branding, design, technology and marketing into
          one clear direction.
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
          Our services work together to create a cohesive presence — clear
          communication, the right audience, and growth you can be confident in.
        </p>
      </div>
    </div>
  </section>
);
