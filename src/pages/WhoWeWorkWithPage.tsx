import { Navbar } from "../components/site/Navbar";
import { Footer } from "../components/site/Footer";
import { WhoWeWorkWithHeroSection } from "./who-we-work-with/sections/WhoWeWorkWithHeroSection/WhoWeWorkWithHeroSection";
import { StageSection } from "./who-we-work-with/sections/StageSection/StageSection";
import { WhoWeWorkWithCtaSection } from "./who-we-work-with/sections/WhoWeWorkWithCtaSection/WhoWeWorkWithCtaSection";

export const WhoWeWorkWithPage = (): JSX.Element => {
  return (
    <main className="relative flex min-h-screen w-full flex-col items-center overflow-x-clip bg-cream">
      <Navbar />
      <WhoWeWorkWithHeroSection />

      <StageSection
        tone="cream"
        minHeightClass="lg:min-h-[549px]"
        imageSide="left"
        image="/images/who-we-work-with/startups.jpg"
        imageAlt="Illustration of a founder designing a brand on a laptop"
        title="Startups"
        lead="Build a strong foundation from the beginning."
        body="When you're starting a business, there's already a lot to figure out. Your brand, website and communication shouldn't make things more confusing. We help you establish a clear direction, develop your visual identity and build a digital presence that gives people a better understanding of what you're offering."
        cta="Build Your Brand Foundation"
      />

      <StageSection
        tone="sky"
        minHeightClass="lg:min-h-[635px]"
        imageSide="right"
        image="/images/who-we-work-with/growing.jpg"
        imageAlt="Illustration of a business owner preparing orders beside a laptop"
        title="Small and growing businesses"
        lead="Your business has grown. Has your brand kept up?"
        body="The way you presented your business when you started may no longer reflect what it has become. Your services may have expanded, your audience may have changed, or your website may no longer represent the quality of your work. We help bring your brand and digital presence in line with the business you're building today."
        cta="Bring Your Brand Up to Date"
        bodyClassName="max-w-[468px]"
      />

      <StageSection
        tone="cream"
        minHeightClass="lg:min-h-[549px]"
        imageSide="left"
        image="/images/who-we-work-with/established.jpg"
        imageAlt="Illustration of a team reviewing brand and website designs together"
        title="Established businesses"
        lead="Make sure your digital presence reflects the business you've built."
        body="Over time, different people may have handled your website, branding, content and marketing. The result can be a collection of materials that don't quite work together. We help you review what you have, identify the gaps and create a more consistent way to present your business."
        cta="Bring the Pieces Together"
      />

      <StageSection
        tone="sky"
        minHeightClass="lg:min-h-[549px]"
        imageSide="right"
        image="/images/who-we-work-with/personal.jpg"
        imageAlt="Illustration of a professional developing a personal brand at a desk"
        title="Personal brands"
        lead="Make it easier for people to understand what you bring to the table."
        body="Your experience and expertise matter, but people still need to understand what you do, what you stand for and why they should pay attention. We help you shape a clearer personal brand through thoughtful positioning, visual identity and digital communication."
        cta="Build Your Personal Brand"
        leadClassName="max-w-[542px]"
        bodyClassName="max-w-[468px]"
      />

      <StageSection
        tone="cream"
        minHeightClass="lg:min-h-[608px]"
        imageSide="left"
        image="/images/who-we-work-with/scale.jpg"
        imageAlt="Illustration of a business owner planning the next stage of growth"
        title="Businesses preparing to scale"
        lead="Put the right structure in place for what's next."
        body="Growth brings new opportunities, but it can also expose gaps in how your business presents itself. More customers, team members and platforms mean more people interacting with your brand. We help establish the direction and guidelines needed to keep your brand clear and consistent as your business grows."
        cta="Prepare Your Brand for Growth"
        leadClassName="max-w-[542px]"
        bodyClassName="max-w-[528px]"
      />

      <WhoWeWorkWithCtaSection />
      <Footer />
    </main>
  );
};
