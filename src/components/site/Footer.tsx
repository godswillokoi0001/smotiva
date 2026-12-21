import { footerNavGroups } from "../../lib/navigation";
import { Link } from "../../lib/router";
import { SocialLinks } from "./SocialLinks";
import { cn } from "../../lib/utils";

/**
 * Literal Figma CSS.
 * Desktop: footer 1440x773 bg #061026; content absolute left/right 132
 * top 70 height 683; separator #2A3839; logo frame top 78 padding 10,
 * logo 582x123; content row top 281 height 232 — blurb column 512,
 * blurb 450 DM Sans 400 18/32, socials 36px #03203E at top 196;
 * links left 699 width 446 gap 46, DM Sans 400 16/24, rows at
 * 26/106/186; copyright top 615 height 67.59, border #02305F,
 * Inter 400 14/20 #BFBEBE centered; brand pattern 2100x1200 at
 * left -195 top -48 opacity .04.
 * Mobile: 390x865.59, padding 64px 20px; content 350 gap 32;
 * logo frame padding 10px 20px, logo 293x62; blurb 264 DM 18/32;
 * link columns padding 26px 24px gap 32; copyright padding
 * 50px 61px 41px 48px gap 24, border-top rgba(255,253,240,.26),
 * socials above copyright.
 */
/** desktopFromLg: literal 1440 desktop footer from lg up (About scaled canvas). */
export const Footer = ({ desktopFromLg = false }: { desktopFromLg?: boolean } = {}): JSX.Element => {
  return (
    <footer className={cn("relative w-full overflow-hidden bg-ink min-[390px]:max-[767px]:h-[865.59px] xl:h-[773px]", desktopFromLg && "lg:h-[773px]")}>
      <img
        className={cn("pointer-events-none absolute -left-[195px] -top-[48px] h-[1200px] w-[2100px] max-w-none select-none opacity-[0.04] max-xl:left-[-782px] max-xl:top-0 max-xl:h-[1117px] max-xl:w-[1954px]", desktopFromLg && "lg:!-left-[195px] lg:!-top-[48px] lg:!h-[1200px] lg:!w-[2100px]")}
        alt=""
        aria-hidden="true"
        src="/images/v2/brand-pattern.png"
      />

      <div className={cn("relative z-[1] mx-auto flex w-full max-w-[390px] flex-col gap-8 px-5 py-16 md:max-w-[720px] xl:absolute xl:left-[132px] xl:right-[132px] xl:top-[70px] xl:mx-0 xl:block xl:h-[683px] xl:max-w-none xl:p-0 min-[1440px]:left-[132px] min-[1440px]:right-[132px]", desktopFromLg && "lg:absolute lg:left-[132px] lg:right-[132px] lg:top-[70px] lg:mx-0 lg:block lg:h-[683px] lg:max-w-none lg:p-0")}>
        <div aria-hidden="true" className={cn("absolute left-0 right-0 top-0 hidden h-px bg-[#2a3839] xl:block", desktopFromLg && "lg:block")} />

        <div className={cn("flex px-5 py-[10px] xl:absolute xl:left-[-10px] xl:top-[78px] xl:h-[143px] xl:w-[1195.57px] xl:p-[10px]", desktopFromLg && "lg:absolute lg:left-[-10px] lg:top-[78px] lg:h-[143px] lg:w-[1195.57px] lg:p-[10px]")}>
          <img
            className={cn("h-[62px] w-[293px] max-w-full object-contain object-left md:h-[80px] md:w-auto xl:h-[123px] xl:w-[582px]", desktopFromLg && "lg:h-[123px] lg:w-[582px]")}
            alt="Smotiva"
            src="/images/v2/logo-light.png"
          />
        </div>

        <div className={cn("flex flex-col xl:absolute xl:left-0 xl:right-0 xl:top-[281px] xl:block xl:h-[232px]", desktopFromLg && "lg:absolute lg:left-0 lg:right-0 lg:top-[281px] lg:block lg:h-[232px]")}>
          <div className={cn("flex flex-col items-center px-5 xl:absolute xl:left-0 xl:top-0 xl:h-[232px] xl:w-[512px] xl:items-start xl:p-0", desktopFromLg && "lg:absolute lg:left-0 lg:top-0 lg:h-[232px] lg:w-[512px] lg:items-start lg:p-0")}>
            <p className={cn("w-[264px] max-w-full font-['DM_Sans',Helvetica] text-[18px] font-normal leading-8 text-white md:w-[450px] xl:absolute xl:left-0 xl:top-[2px] xl:w-[450px]", desktopFromLg && "lg:absolute lg:left-0 lg:top-[2px] lg:w-[450px]")}>
              Smotiva Digital Ltd helps businesses bring their branding,
              digital presence and communication into one clear direction—so
              more customers can find them and connect with them easily.
            </p>
            <SocialLinks className={cn("absolute left-0 top-[196px] hidden xl:flex", desktopFromLg && "lg:flex")} />
          </div>

          <nav
            aria-label="Footer navigation"
            className={cn("relative left-1/2 mt-2 grid w-[404px] max-w-none -translate-x-1/2 grid-cols-[112.5px_143.83px_143.83px] md:left-auto md:mx-auto md:translate-x-0 xl:absolute xl:left-[699px] xl:top-0 xl:mt-0 xl:flex xl:h-[232px] xl:w-[446px] xl:translate-x-0 xl:gap-[46px]", desktopFromLg && "lg:absolute lg:left-[699px] lg:top-0 lg:mt-0 lg:flex lg:h-[232px] lg:w-[446px] lg:translate-x-0 lg:gap-[46px]")}
          >
            {footerNavGroups.map((group) => (
              <div
                key={group.id}
                className={cn("flex flex-col gap-8 px-6 py-[26px] xl:gap-[60px] xl:p-0 xl:pt-[26px]", desktopFromLg && "lg:gap-[60px] lg:p-0 lg:pt-[26px]")}
              >
                {group.items.map((item) => (
                  <Link
                    key={item.path}
                    href={item.path}
                    className="flex h-5 items-center whitespace-nowrap font-['DM_Sans',Helvetica] text-base font-normal leading-6 text-white transition-colors hover:text-white/70"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            ))}
          </nav>
        </div>

        <div className={cn("flex flex-col items-center gap-6 border-t border-[rgba(255,253,240,0.26)] pb-[41px] pl-12 pr-[61px] pt-[50px] xl:absolute xl:left-0 xl:right-0 xl:top-[615px] xl:h-[67.59px] xl:justify-center xl:border-b xl:border-t xl:border-[#02305f] xl:p-0", desktopFromLg && "lg:absolute lg:left-0 lg:right-0 lg:top-[615px] lg:h-[67.59px] lg:justify-center lg:border-b lg:border-t lg:border-[#02305f] lg:p-0")}>
          <SocialLinks className={cn("xl:hidden", desktopFromLg && "lg:hidden")} />
          <p className="text-center font-['Inter',Helvetica] text-sm font-normal leading-5 text-[#bfbebe]">
            © 2026 Smotiva. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
