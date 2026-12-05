import { Navbar } from "../../components/site/Navbar";
import { Footer } from "../../components/site/Footer";
import { WhoWeWorkWithHeroSection } from "./sections/WhoWeWorkWithHeroSection/WhoWeWorkWithHeroSection";
import { WhoWeWorkWithCtaSection } from "./sections/WhoWeWorkWithCtaSection/WhoWeWorkWithCtaSection";
import { StageSection } from "./sections/StageSection/StageSection";

/** The five audience rows from Smotiva-Who We work with-Desktop (238:2409). */
const stages = [
  {
    tone: "cream" as const,
    title: "Startups",
    lead: "Build a strong foundation from the beginning.",
    body: "When you're starting a business, there's already a lot to figure out. Your brand, website and communication shouldn't make things more confusing. We help you establish a clear direction, develop your visual identity and build a digital presence that gives people a better understanding of what you're offering.",
    cta: "Build Your Brand Foundation",
    image: "/images/who-we-work-with/startups.jpg",
    imageAlt: "Illustrator working on a brand identity and website at a desk",
    imageSide: "left" as const,
  },
  {
    tone: "sky" as const,
    title: "Small and growing businesses",
    lead: "Your business has grown. Has your brand kept up?",
    body: "The way you presented your business when you started may no longer reflect what it has become. Your services may have expanded, your audience may have changed, or your website may no longer represent the quality of your work. We help bring your brand and digital presence in line with the business you're building today.",
    cta: "Bring Your Brand Up to Date",
    image: "/images/who-we-work-with/growing.jpg",
    imageAlt: "Business owner reviewing a growing brand and website",
    imageSide: "right" as const,
    bodyClassName: "max-w-[468px]",
  },
  {
    tone: "cream" as const,
    title: "Established businesses",
    lead: "Make sure your digital presence reflects the business you've built.",
    body: "Over time, different people may have handled your website, branding, content and marketing. The result can be a collection of materials that don't quite work together. We help you review what you have, identify the gaps and create a more consistent way to present your business.",
    cta: "Bring the Pieces Together",
    image: "/images/who-we-work-with/established.jpg",
    imageAlt: "Team reviewing brand materials together in a studio",
    imageSide: "left" as const,
    titleClassName: "max-w-[528px]",
    bodyClassName: "max-w-[528px]",
  },
  {
    tone: "sky" as const,
    title: "Personal brands",
    lead: "Make it easier for people to understand what you bring to the table.",
    body: "Your experience and expertise matter, but people still need to understand what you do, what you stand for and why they should pay attention. We help you shape a clearer personal brand through thoughtful positioning, visual identity and digital communication.",
    cta: "Build Your Personal Brand",
    image: "/images/who-we-work-with/personal.jpg",
    imageAlt: "Consultant working on a personal brand at a laptop",
    imageSide: "right" as const,
    leadClassName: "max-w-[542px]",
    bodyClassName: "max-w-[468px]",
  },
  {
    tone: "cream" as const,
    title: "Businesses preparing to scale",
    lead: "Put the right structure in place for what's next.",
    body: "Growth brings new opportunities, but it can also expose gaps in how your business presents itself. More customers, team members and platforms mean more people interacting with your brand. We help establish the direction and guidelines needed to keep your brand clear and consistent as your business grows.",
    cta: "Prepare Your Brand for Growth",
    image: "/images/who-we-work-with/scale.jpg",
    imageAlt: "Founder planning the next stage of a growing business",
    imageSide: "left" as const,
    imageHeightClass: "lg:h-[464px]",
    titleClassName: "max-w-[542px]",
    leadClassName: "max-w-[542px]",
    bodyClassName: "max-w-[528px]",
  },
];

export const WhoWeWorkWithPage = (): JSX.Element => {
  return (
    <main className="relative flex min-h-screen w-full flex-col items-center overflow-x-clip bg-cream">
      <Navbar />
      <WhoWeWorkWithHeroSection />
      {stages.map((stage) => (
        <StageSection key={stage.title} {...stage} />
      ))}
      <WhoWeWorkWithCtaSection />
      <Footer />
    </main>
  );
};
