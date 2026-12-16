import { footerNavGroups } from "../../lib/navigation";
import { Link } from "../../lib/router";
import { SocialLinks } from "./SocialLinks";

export const Footer = (): JSX.Element => {
  return (
    <footer className="relative w-full overflow-hidden bg-ink">
      {/* Figma places the transparent pattern at its natural 2100x1200 size,
          starting 195px left of and 48px above the footer edge. */}
      <img
        className="pointer-events-none absolute -left-[195px] -top-[48px] h-[1200px] w-[2100px] max-w-none animate-drift select-none opacity-[0.07]"
        alt=""
        aria-hidden="true"
        src="/images/v2/brand-pattern.png"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-16 pt-16 md:px-8 lg:px-12 xl:min-h-[773px] xl:px-[132px] xl:pb-0 xl:pt-[62px]">
        <div className="mx-auto flex w-full max-w-[1176px] flex-col xl:min-h-[683px]">
          <div className="hidden h-px w-full bg-[#2a3839] xl:block" />

          <div className="flex w-full items-start border-b border-[#a4a9a9]/60 pb-6 md:pb-8 xl:mt-[112px] xl:border-none xl:pb-0">
            <img
              className="h-[62px] w-auto max-w-full md:h-[80px] xl:h-[84px]"
              alt="Smotiva"
              src="/images/v2/logo-light.png"
            />
          </div>

          <div className="mt-8 flex w-full flex-col gap-10 md:flex-row md:items-start md:gap-10 xl:mt-[87px] xl:gap-[187px]">
            <div className="flex min-w-0 flex-1 flex-col gap-8 xl:max-w-[512px] xl:gap-[100px]">
              <p className="w-full max-w-[300px] font-['DM_Sans',Helvetica] text-base font-normal leading-8 text-white md:max-w-[350px] xl:text-[16px] xl:leading-6">
                Smotiva Digital Ltd helps businesses bring their branding,
                digital presence and communication into one clear direction—so
                more customers can find them and connect with them easily.
              </p>
              <SocialLinks className="hidden xl:flex" />
            </div>

            <nav
              aria-label="Footer navigation"
              className="grid w-full grid-cols-3 gap-x-4 gap-y-6 md:w-[446px] md:shrink-0 md:gap-8 xl:gap-[46px] xl:pt-[26px]"
            >
              {footerNavGroups.map((group) => (
                <div key={group.id} className="flex min-w-0 flex-col gap-8 xl:gap-[60px]">
                  {group.items.map((item) => (
                    <Link
                      key={item.path}
                      href={item.path}
                      className="whitespace-nowrap font-['DM_Sans',Helvetica] text-base font-normal leading-6 text-white transition-colors hover:text-white/70 xl:leading-5"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              ))}
            </nav>
          </div>

          <div className="mt-10 border-t border-[#02305f] pt-8 md:mt-14 xl:mt-auto xl:flex xl:h-[68px] xl:items-center xl:justify-center xl:border-b xl:pt-0">
            <div className="flex flex-col items-center gap-6 xl:gap-0">
              <SocialLinks className="xl:hidden" />
              <p className="text-center font-['Inter',Helvetica] text-sm font-normal leading-5 text-[#bfbebe]">
                © 2026 Smotiva. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
