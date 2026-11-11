import { Navbar } from "../components/site/Navbar";
import { Footer } from "../components/site/Footer";
import { ServicesHeroSection } from "./services/sections/ServicesHeroSection/ServicesHeroSection";
import { ServiceGridSection } from "./services/sections/ServiceGridSection/ServiceGridSection";
import { ServicesCtaSection } from "./services/sections/ServicesCtaSection/ServicesCtaSection";
import { ServicesFaqSection } from "./services/sections/ServicesFaqSection/ServicesFaqSection";

export const ServicesPage = (): JSX.Element => {
  return (
    <main className="relative flex min-h-screen w-full flex-col items-center overflow-x-clip bg-cream">
      <Navbar />
      <ServicesHeroSection />
      <ServiceGridSection />
      <ServicesCtaSection />
      <ServicesFaqSection />
      <Footer />
    </main>
  );
};
