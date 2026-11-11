import { ArrowRight, Mail, Phone } from "lucide-react";
import { RingCluster } from "../../../services/components/RingCluster";

const ringOffsets = [
  { left: 198, top: 0 },
  { left: 140, top: 76 },
  { left: 70, top: 167 },
  { left: 0, top: 258 },
];

const channels = [
  {
    label: "For General Inquiries",
    value: "info@smotivadigital.com",
    href: "mailto:info@smotivadigital.com",
    icon: Mail,
  },
  {
    label: "Phone Number",
    value: "+234 81 5658 4987, +234 81 3703 8180",
    href: "tel:+2348156584987",
    icon: Phone,
  },
];

const ChannelRow = ({
  label,
  value,
  href,
  icon: Icon,
}: (typeof channels)[number]): JSX.Element => (
  <div>
    <p className="font-general text-base font-normal leading-[27px] text-ink lg:text-[18px]">
      {label}
    </p>
    <a
      className="mt-5 flex w-full min-w-0 max-w-full items-center gap-2 rounded-full py-[9px] pl-3 pr-[6px] ring-1 ring-inset ring-ink transition-colors hover:bg-ink/5 lg:w-fit lg:gap-3 lg:pl-6 lg:pr-[9px]"
      href={href}
    >
      <Icon className="h-4 w-4 shrink-0 text-ink lg:h-5 lg:w-5" aria-hidden="true" />
      <span className="min-w-0 flex-1 truncate font-general text-[10px] font-normal leading-5 text-ink sm:text-xs md:text-base lg:flex-none lg:leading-7">
        {value}
      </span>
      <span className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-white lg:ml-2 lg:h-[50px] lg:w-[50px]">
        <ArrowRight className="h-4 w-4 lg:h-5 lg:w-5" aria-hidden="true" />
      </span>
    </a>
  </div>
);

export const ContactChannelsSection = (): JSX.Element => {
  return (
    <section className="flex w-full justify-center bg-cream px-5 pt-5 md:px-8 lg:px-12">
      <div className="flex w-full max-w-[1280px] flex-col items-center">
        <div className="relative w-full overflow-hidden rounded-[20px] bg-sky px-6 py-16 text-center md:px-16 lg:px-[250px] lg:py-[150px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.85)_0%,rgba(255,255,255,0)_45%)]"
          />
          <RingCluster
            tone="#0053FA"
            className="left-[41%] top-[58%] hidden lg:block"
            width={1090}
            height={1150}
            ringWidth={892}
            ringHeight={892}
            rings={ringOffsets}
          />
          <h2 className="relative font-lufga text-[32px] font-semibold leading-[44px] text-ink md:text-[40px] md:leading-[56px] lg:text-[48px] lg:leading-[72px]">
            Get in Touch with Us Today!
          </h2>
          <p className="relative mx-auto mt-[30px] max-w-[780px] font-general text-base font-normal leading-[27px] text-ink lg:text-[18px]">
            At Smotiva, we&apos;re always open to conversations about your
            business, ideas, and goals. Whether you need help with your brand,
            website, content, or digital marketing, or you&apos;re exploring a
            potential collaboration, we&apos;re ready to listen. Reach out
            through any of the channels below, and let&apos;s discuss how we can
            help you move your business forward with clarity and direction.
          </p>
        </div>

        <p className="mt-8 inline-flex items-center justify-center rounded-full bg-[#0f0f0f] px-6 py-[14px] text-center font-lufga text-sm font-normal leading-[27px] text-cream md:mt-[63px] md:px-[50px] md:text-[18px]">
          Feel free to contact us through any of the following channels
        </p>

        <div className="relative mt-10 w-full overflow-hidden rounded-[20px] bg-blush px-6 pb-[58px] pt-[58px] md:px-10 lg:mt-[80px] lg:px-[50px]">
          <RingCluster
            tone="#FF5757"
            className="left-[20%] top-[70%] hidden lg:block"
            width={1090}
            height={1150}
            ringWidth={892}
            ringHeight={892}
            rings={ringOffsets}
          />
          <h2 className="relative text-center font-lufga text-xl font-semibold leading-9 text-ink lg:text-[24px]">
            Ways to Reach Us
          </h2>

          <div className="relative mt-[50px] rounded-[12px] px-6 py-10 ring-1 ring-inset ring-ink/60 lg:px-[50px] lg:py-[50px]">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-[50px]">
              {channels.map((channel) => (
                <ChannelRow key={channel.label} {...channel} />
              ))}
            </div>
          </div>

          <div className="relative mt-[50px] flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-[41px]">
            <p className="font-general text-base font-normal leading-[27px] text-ink lg:text-[18px]">
              Office Address
            </p>
            <a
              className="flex w-full max-w-full items-center gap-2 rounded-full py-[9px] pl-3 pr-[6px] ring-1 ring-inset ring-ink transition-colors hover:bg-ink/5 lg:w-fit lg:gap-3 lg:pl-6 lg:pr-[9px]"
              href="https://maps.google.com/?q=Imo,Nigeria"
            >
              <Mail className="h-5 w-5 shrink-0 text-ink" aria-hidden="true" />
              <span className="font-general text-[10px] font-normal leading-5 text-ink sm:text-xs md:text-base lg:leading-7">
                Imo, Nigeria
              </span>
              <span className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-white lg:ml-2 lg:h-[50px] lg:w-[50px]">
                <ArrowRight className="h-4 w-4 lg:h-5 lg:w-5" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
