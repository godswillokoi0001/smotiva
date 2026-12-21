import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../../lib/utils";
import { Button } from "../ui/button";
import { contactHref, primaryNav } from "../../lib/navigation";
import { captureCtaClick } from "../../lib/posthog";
import { Link, useRouter } from "../../lib/router";

/** desktopFromLg: use the literal 1440 desktop bar from lg up (About scaled canvas). */
export const Navbar = ({ desktopFromLg = false }: { desktopFromLg?: boolean } = {}): JSX.Element => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { path } = useRouter();

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="relative z-50 w-full bg-cream">
      {/* Literal Figma: mobile 390x58 padding 11px 20px, logo 94x20,
          hamburger 36; desktop 1440x78 padding 24px 80px, logo 175x37,
          nav padding 10px 58px gap 50, right side gap 32. */}
      <div className={cn("mx-auto flex h-[58px] w-full max-w-[1440px] items-center justify-between gap-6 px-5 py-[11px] md:h-auto md:px-8 lg:px-12 xl:h-[78px] xl:px-20 xl:py-6", desktopFromLg && "lg:h-[78px] lg:px-20 lg:py-6")}>
        <Link
          className="flex shrink-0 items-center"
          href="/"
          aria-label="Smotiva home"
        >
          <img
            className={cn("h-5 w-[94px] object-contain object-left md:h-[30px] md:w-auto xl:h-[37px] xl:w-[175px]", desktopFromLg && "lg:h-[37px] lg:w-[175px]")}
            alt="Smotiva"
            src="/images/v2/logo-primary.png"
          />
        </Link>

        <div className="flex items-center gap-8">
          <nav aria-label="Main navigation" className={cn("hidden xl:block xl:px-[58px] xl:py-[10px]", desktopFromLg && "lg:block lg:px-[58px] lg:py-[10px]")}>
            <ul className="flex items-center gap-[50px]">
              {primaryNav.map((item) => (
                <li key={item.path}>
                  <Link
                    className={cn(
                      "whitespace-nowrap font-lufga text-lg font-medium leading-[30px] text-[#292828] transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-cream",
                    )}
                    href={item.path}
                    aria-current={path === item.path ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Button
            className={cn("hidden h-[60px] w-[141px] shrink-0 rounded-[12px] px-7 text-base font-semibold leading-7 shadow-[0px_2px_8px_rgba(0,0,0,0.08)] xl:inline-flex", desktopFromLg && "lg:inline-flex")}
            href={contactHref}
            onClick={() => captureCtaClick("contact_us", "navbar")}
          >
            Contact Us
          </Button>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className={cn("relative flex h-9 w-9 shrink-0 items-center justify-center text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand xl:hidden", desktopFromLg && "lg:hidden")}
          >
            <span className="sr-only">Menu</span>
            {/* Figma nav icon 36x36: top bar 22x2 at left 5 top 10,
                bottom bar 16x2 at left 5 bottom 10, radius 10. */}
            <span
              aria-hidden="true"
              className={cn(
                "absolute left-[5px] h-[2px] w-[22px] rounded-[10px] bg-ink transition-all duration-300",
                menuOpen ? "top-1/2 w-[20px] -translate-y-1/2 rotate-45" : "top-[10px]",
              )}
            />
            <span
              aria-hidden="true"
              className={cn(
                "absolute left-[5px] h-[2px] rounded-[10px] bg-ink transition-all duration-300",
                menuOpen
                  ? "top-1/2 w-[20px] -translate-y-1/2 -rotate-45"
                  : "bottom-[10px] w-[16px]",
              )}
            />
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className={cn("absolute left-0 top-full z-50 w-full border-t border-ink/10 bg-cream px-5 pb-8 pt-4 shadow-[0_16px_40px_rgba(6,16,38,0.12)] md:px-8 lg:px-12 xl:hidden", desktopFromLg && "lg:hidden")}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="flex flex-col">
              {primaryNav.map((item) => (
                <li key={item.path}>
                  <Link
                    className={cn(
                      "block border-b border-ink/5 py-3 font-lufga text-lg font-medium leading-[30px] text-[#292828] transition-opacity hover:opacity-70",
                      path === item.path && "text-brand",
                    )}
                    href={item.path}
                    aria-current={path === item.path ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Button
              fullWidth
              className="mt-6 md:hidden"
              href={contactHref}
              onClick={() => {
                captureCtaClick("contact_us", "navbar_mobile");
                setMenuOpen(false);
              }}
            >
              Contact Us
            </Button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
