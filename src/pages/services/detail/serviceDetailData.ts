/**
 * Content and geometry for the dedicated service pages, taken from the Figma
 * frames named "Smotiva-Services-<service>-Desktop".
 *
 * The frames share one layout: a blue hero card, a full-width photo banner and
 * a "What we can help with" row. Brand Strategy uses a slightly narrower row,
 * which is why `layout` exists.
 */
export type ServiceDetailLayout = "wide" | "narrow";

export type ServiceDetail = {
  slug: string;
  /** Document title suffix, e.g. "Brand Strategy — Smotiva". */
  title: string;
  label: string;
  headline: string;
  body: string[];
  /** Hero card height at lg, from the Figma frame. */
  heroHeightClass: string;
  /** Gold brush position inside the hero card, in design pixels. */
  brushLeft: number;
  bannerSrc: string;
  bannerAlt: string;
  bannerImgClass: string;
  sideSrc: string;
  sideAlt: string;
  sideImgClass: string;
  list: string;
  /** Bullet list width at lg, from the Figma text box. */
  listWidthClass: string;
  layout: ServiceDetailLayout;
};

export const serviceDetails: ServiceDetail[] = [
  {
    slug: "brand-strategy",
    title: "Brand Strategy — Smotiva",
    label: "Brand Strategy",
    headline: "Get clear on what makes your business worth choosing.",
    body: [
      "Before deciding how your brand should look or sound, it's important to understand what it stands for, who it serves and what makes it different. Brand strategy helps establish that direction, giving your business a clearer foundation for its identity, communication and future decisions.",
    ],
    heroHeightClass: "lg:h-[624px]",
    brushLeft: 485,
    bannerSrc: "/images/services/brand-strategy-banner.jpg",
    bannerAlt: "Two colleagues reviewing brand strategy notes at a table",
    bannerImgClass: "left-[-61.52%] top-[-24.3%] h-[184.22%] w-[195.41%]",
    sideSrc: "/images/services/brand-strategy-side.jpg",
    sideAlt: "A woman reviewing work on a laptop",
    sideImgClass: "left-0 top-0 h-full w-full",
    list: `• Brand positioning and differentiation
• Target audience definition
• Brand purpose and direction
• Brand personality and tone of voice
• Core messaging
• Strategic direction for branding and communication

A good fit for:
New businesses establishing their position, existing brands that have outgrown their original direction, and businesses preparing for their next stage of growth.`,
    listWidthClass: "lg:w-[507px]",
    layout: "narrow",
  },
  {
    slug: "brand-identity-design",
    title: "Brand Identity & Design — Smotiva",
    label: "Brand Identity & Design",
    headline: "Make the way your business looks match what it stands for.",
    body: [
      "Your visual identity is often one of the first things people notice about your business. It should do more than look attractive; it should help people recognise your brand and understand the impression you're trying to create. We develop visual identities that give your business a recognisable appearance across the places people encounter it.",
    ],
    heroHeightClass: "lg:h-[654px]",
    brushLeft: 538,
    bannerSrc: "/images/services/brand-identity-banner.jpg",
    bannerAlt: "Brand identity materials laid out on a studio table",
    bannerImgClass: "left-[-73.42%] top-[-26.34%] h-[184.22%] w-[195.41%]",
    sideSrc: "/images/services/brand-identity-side.jpg",
    sideAlt: "Printed brand collateral being reviewed",
    sideImgClass: "left-[-15.38%] top-[-13.97%] h-[127.94%] w-[197.9%] rotate-3",
    list: `• Logo design and variations
• Colour palette and typography
• Imagery direction
• Brand patterns and graphic elements
• Brand guidelines
• Flyers, brochures and promotional designs
• Business stationery and other brand materials

The final deliverables depend on the needs and scope of your project.`,
    listWidthClass: "lg:w-[428px]",
    layout: "wide",
  },
  {
    slug: "website-design-development",
    title: "Website Design & Development — Smotiva",
    label: "Website Design & Development",
    headline: "Give people a clearer reason to choose your business.",
    body: [
      "When someone visits your website, they should be able to understand what you do, who you help and what they can do next without having to figure everything out themselves. We design and build websites around your brand, your audience and your business goals, bringing together clear messaging, thoughtful layouts and useful functionality.",
    ],
    heroHeightClass: "lg:h-[654px]",
    brushLeft: 152,
    bannerSrc: "/images/services/website-banner.jpg",
    bannerAlt: "A website design in progress on a laptop",
    bannerImgClass: "left-[-13.48%] top-[-9.41%] h-[132.06%] w-[139.99%]",
    sideSrc: "/images/services/website-side.jpg",
    sideAlt: "A team reviewing website layouts together",
    sideImgClass: "left-[-30.07%] top-[-13.97%] h-[127.94%] w-[197.9%] rotate-3",
    list: `• Business and company websites
• Landing pages
• E-commerce websites and online stores
• Website structure and page layouts
• Responsive design for different screen sizes
• Website content and calls to action
• Website updates and maintenance

The scope, features and technical requirements are agreed upon based on the project`,
    listWidthClass: "lg:w-[428px]",
    layout: "wide",
  },
  {
    slug: "content-creation-video-production",
    title: "Content Creation & Video Production — Smotiva",
    label: "Content Creation & Video Production",
    headline: "Give people more ways to understand and connect with your business.",
    body: [
      "Good content helps you explain what you offer, show what makes your business different and give people a reason to pay attention. We create visual content that helps businesses communicate their message across social media, websites and other digital platforms.",
    ],
    heroHeightClass: "lg:h-[688px]",
    brushLeft: 152,
    bannerSrc: "/images/services/content-creation-banner.jpg",
    bannerAlt: "A film crew setting up a product shoot",
    bannerImgClass: "left-[-25.98%] top-[-10.43%] h-[132.06%] w-[139.99%]",
    sideSrc: "/images/services/content-creation-side.jpg",
    sideAlt: "A camera operator filming content",
    sideImgClass: "left-[-33.57%] top-[-4.05%] h-[108.1%] w-[167.13%] rotate-3",
    list: `• Promotional and marketing videos
• Social media videos and reels
• Video editing
• Motion graphics and animated content
• Graphics for digital platforms
• Campaign and promotional creatives

The type of content we create depends on your goals and the needs of your business.`,
    listWidthClass: "lg:w-[428px]",
    layout: "wide",
  },
  {
    slug: "content-brand-communication",
    title: "Content & Brand Communication — Smotiva",
    label: "Content & Brand Communication",
    headline: "Make it easier for people to understand what your business offers.",
    body: [
      "Your website might explain your business one way, while your social media tells a different story. When that happens, people can struggle to understand what your brand stands for.",
      "We help businesses develop clearer messaging and content so their communication feels consistent, relevant and recognisable.",
    ],
    heroHeightClass: "lg:h-[748px]",
    brushLeft: 152,
    bannerSrc: "/images/services/brand-communication-banner.jpg",
    bannerAlt: "Colleagues discussing brand messaging in a meeting",
    bannerImgClass: "left-[-42.24%] top-[-6.36%] h-[132.06%] w-[139.99%]",
    sideSrc: "/images/services/brand-communication-side.jpg",
    sideAlt: "A person writing brand messaging notes",
    sideImgClass: "left-[-36.71%] top-[-4.05%] h-[108.1%] w-[167.13%] rotate-3",
    list: `• Brand voice and tone
• Core brand messages
• Website copy
• Marketing and promotional copy
• Social media content direction
• Content planning
• Communication guidelines for your team`,
    listWidthClass: "lg:w-[428px]",
    layout: "wide",
  },
  {
    slug: "social-media-digital-marketing",
    title: "Social Media & Digital Marketing — Smotiva",
    label: "Social Media & Digital Marketing",
    headline: "Help more of the right people discover your business.",
    body: [
      "Having a social media page is one thing; using it to reach the people who need what you offer is another. We help businesses improve how they show up online, plan their content and communicate with their audience across relevant digital platforms.",
    ],
    heroHeightClass: "lg:h-[624px]",
    brushLeft: 152,
    bannerSrc: "/images/services/social-media-banner.jpg",
    bannerAlt: "A team planning social media content",
    bannerImgClass: "left-[-28.69%] top-[-6.36%] h-[132.06%] w-[139.99%]",
    sideSrc: "/images/services/social-media-side.jpg",
    sideAlt: "A person scheduling social media posts",
    sideImgClass: "left-[-42.31%] top-[-1.42%] h-[104.05%] w-[160.84%] rotate-3",
    list: `• Social media strategy and management
• Content planning and publishing
• Social media graphics and videos
• Social media page optimisation
• Digital marketing campaigns
• Paid advertising support
• Audience engagement and performance reporting

The approach depends on your business goals, audience and the support you need.`,
    listWidthClass: "lg:w-[468px]",
    layout: "wide",
  },
];

export const serviceDetailBySlug = (slug: string): ServiceDetail | undefined =>
  serviceDetails.find((service) => service.slug === slug);
