import { Navbar } from "../components/site/Navbar";
import { Footer } from "../components/site/Footer";
import { ContactHeroSection } from "./contact/sections/ContactHeroSection/ContactHeroSection";
import { ContactChannelsSection } from "./contact/sections/ContactChannelsSection/ContactChannelsSection";
import { ContactFormSection } from "./contact/sections/ContactFormSection/ContactFormSection";
import { ContactSocialSection } from "./contact/sections/ContactSocialSection/ContactSocialSection";
import { ContactCtaSection } from "./contact/sections/ContactCtaSection/ContactCtaSection";

export const ContactPage = (): JSX.Element => {
  return (
    <main className="relative flex min-h-screen w-full flex-col items-center overflow-x-clip bg-cream">
      <Navbar />
      <ContactHeroSection />
      <ContactChannelsSection />
      <ContactFormSection />
      <ContactSocialSection />
      <ContactCtaSection />
      <Footer />
    </main>
  );
};
