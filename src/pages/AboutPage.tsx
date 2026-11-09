import { Navbar } from "../components/site/Navbar";
import { Footer } from "../components/site/Footer";
import { AboutHeroSection } from "./about/sections/AboutHeroSection/AboutHeroSection";
import { WhySmotivaExistsSection } from "./about/sections/WhySmotivaExistsSection/WhySmotivaExistsSection";
import { WhatWeBelieveSection } from "./about/sections/WhatWeBelieveSection/WhatWeBelieveSection";
import { MissionVisionSection } from "./about/sections/MissionVisionSection/MissionVisionSection";
import { WhatGuidesUsSection } from "./about/sections/WhatGuidesUsSection/WhatGuidesUsSection";
import { AboutCtaSection } from "./about/sections/AboutCtaSection/AboutCtaSection";

export const AboutPage = (): JSX.Element => {
  return (
    <main className="relative flex min-h-screen w-full flex-col items-center overflow-x-clip bg-cream">
      <Navbar />
      <AboutHeroSection />
      <WhySmotivaExistsSection />
      <WhatWeBelieveSection />
      <MissionVisionSection />
      <WhatGuidesUsSection />
      <WhySmotivaExistsSection variant="blue" />
      <AboutCtaSection />
      <Footer />
    </main>
  );
};
