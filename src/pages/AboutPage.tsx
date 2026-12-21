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

export const AboutPage = (): JSX.Element => {
  return (
    <main className="relative flex min-h-screen w-full flex-col items-center overflow-x-clip bg-cream">
      <Navbar />
      <AboutHeroSection />
      <OurStorySection />
      <WhatWeDoSection />
      <MissionVisionSection />
      <WhatGuidesUsSection />
      <WhyChooseSection />
      <MoreThanDesignSection />
      <AboutCtaSection />
      <Footer />
    </main>
  );
};
