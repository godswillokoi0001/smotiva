import { useEffect, useRef } from "react";
import { Navbar } from "../components/site/Navbar";
import { Footer } from "../components/site/Footer";
import { AboutHeroSection } from "./about/sections/AboutHeroSection/AboutHeroSection";
import { OurStorySection } from "./about/sections/OurStorySection/OurStorySection";
import { WhatWeDoSection } from "./about/sections/WhatWeDoSection/WhatWeDoSection";
import { MissionVisionSection } from "./about/sections/MissionVisionSection/MissionVisionSection";
import { WhatGuidesUsSection } from "./about/sections/WhatGuidesUsSection/WhatGuidesUsSection";
import { WhyChooseSection } from "./about/sections/WhyChooseSection/WhyChooseSection";
import { MoreThanDesignSection } from "./about/sections/MoreThanDesignSection/MoreThanDesignSection";
import { AboutCtaSection } from "./about/sections/AboutCtaSection/AboutCtaSection";

/**
 * The About page is built to the literal 1440px Figma artboard (desktop)
 * and 390px artboard (mobile). Between 1024px and 1439px the desktop
 * geometry is scaled proportionally (CSS zoom = viewport / 1440) so type,
 * margins and section proportions match Figma at every width instead of
 * the fixed-px layout overflowing a narrower viewport. At >=1440px and
 * below 1024px no scaling is applied: 1440 and 390 stay pixel-exact.
 */
export const AboutPage = (): JSX.Element => {
  const mainRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;
    const apply = () => {
      // innerWidth, not clientWidth: clientWidth excludes the scrollbar,
      // which made a 1440 viewport zoom to 1425/1440 (total height 7353
      // instead of the exact 7430) and a 1309 viewport scale by 1294/1440
      // instead of 1309/1440.
      const width = window.innerWidth;
      main.style.zoom =
        width >= 1024 && width < 1440 ? String(width / 1440) : "";
    };
    apply();
    window.addEventListener("resize", apply);
    return () => {
      window.removeEventListener("resize", apply);
      main.style.zoom = "";
    };
  }, []);

  return (
    <main
      ref={mainRef}
      className="relative flex min-h-screen w-full flex-col items-center overflow-x-clip bg-cream"
    >
      <Navbar desktopFromLg />
      <AboutHeroSection />
      <OurStorySection />
      <WhatWeDoSection />
      <MissionVisionSection />
      <WhatGuidesUsSection />
      <WhyChooseSection />
      <MoreThanDesignSection />
      <AboutCtaSection />
      <Footer desktopFromLg />
    </main>
  );
};
