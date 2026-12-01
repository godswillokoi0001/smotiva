import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BackToTop } from "../components/site/BackToTop";
import { usePageSectionMotion } from "../components/site/anim";
import { useRouter, type RoutePath } from "../lib/router";
import { HomePage } from "./HomePage";
import { AboutPage } from "./AboutPage";
import { ServicesPage } from "./ServicesPage";
import { ServiceDetailPage } from "./services/detail/ServiceDetailPage";
import { serviceDetails } from "./services/detail/serviceDetailData";
import { WhoWeWorkWithPage } from "./who-we-work-with/WhoWeWorkWithPage";
import { ContactPage } from "./ContactPage";
import { CaseStudiesPage } from "./CaseStudiesPage";
import { RaytoPrologPage } from "./rayto-prolog/RaytoPrologPage";
import { BlogPage } from "./blog/BlogPage";
import { PlaceholderPage } from "./PlaceholderPage";

type RouteDefinition = {
  path: RoutePath;
  title: string;
  render: () => JSX.Element;
};

const pageTitles: Record<RoutePath, string> = {
  "/": "Smotiva — Branding & Web Agency",
  "/about": "About — Smotiva",
  "/services": "Services — Smotiva",
  "/services/brand-strategy": "Brand Strategy — Smotiva",
  "/services/brand-identity-design": "Brand Identity & Design — Smotiva",
  "/services/website-design-development": "Website Design & Development — Smotiva",
  "/services/content-creation-video-production": "Content Creation & Video Production — Smotiva",
  "/services/content-brand-communication": "Content & Brand Communication — Smotiva",
  "/services/social-media-digital-marketing": "Social Media & Digital Marketing — Smotiva",
  "/who-we-work-with": "Who We Work With — Smotiva",
  "/case-studies": "Case Studies — Smotiva",
  "/case-studies/rayto-prolog": "Rayto Prolog Case Study — Smotiva",
  "/blog": "Blog — Smotiva",
  "/contact": "Contact — Smotiva",
  "/support": "Support — Smotiva",
  "/privacy": "Privacy — Smotiva",
  "/terms": "Terms — Smotiva",
};

const placeholder = (title: string) => () => <PlaceholderPage title={title} />;

/** The route table. Add a page here and it is routable everywhere. */
export const routeTable: RouteDefinition[] = [
  { path: "/", title: pageTitles["/"], render: () => <HomePage /> },
  { path: "/about", title: pageTitles["/about"], render: () => <AboutPage /> },
  { path: "/services", title: pageTitles["/services"], render: () => <ServicesPage /> },
  ...serviceDetails.map((service) => {
    const path = `/services/${service.slug}` as RoutePath;
    return { path, title: pageTitles[path], render: () => <ServiceDetailPage service={service} /> };
  }),
  {
    path: "/who-we-work-with",
    title: pageTitles["/who-we-work-with"],
    render: () => <WhoWeWorkWithPage />,
  },
  {
    path: "/case-studies",
    title: pageTitles["/case-studies"],
    render: () => <CaseStudiesPage />,
  },
  {
    path: "/case-studies/rayto-prolog",
    title: pageTitles["/case-studies/rayto-prolog"],
    render: () => <RaytoPrologPage />,
  },
  { path: "/blog", title: pageTitles["/blog"], render: () => <BlogPage /> },
  { path: "/contact", title: pageTitles["/contact"], render: () => <ContactPage /> },
  { path: "/support", title: pageTitles["/support"], render: placeholder("Support") },
  { path: "/privacy", title: pageTitles["/privacy"], render: placeholder("Privacy") },
  { path: "/terms", title: pageTitles["/terms"], render: placeholder("Terms") },
];

const setMeta = (selector: string, attribute: string, value: string) => {
  const element = document.head.querySelector(selector);
  if (element) element.setAttribute(attribute, value);
};

const AnimatedRoute = ({
  path,
  reduce,
  children,
}: {
  path: string;
  reduce: boolean | null;
  children: JSX.Element;
}): JSX.Element => {
  const pageMotionRef = usePageSectionMotion<HTMLDivElement>(path !== "/", path);

  return (
    <motion.div
      ref={pageMotionRef}
      initial={reduce ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? undefined : { opacity: 0, y: -4 }}
      transition={{ duration: reduce ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

export const Router = (): JSX.Element => {
  const { path } = useRouter();
  const match = routeTable.find((route) => route.path === path);
  const reduce = useReducedMotion();

  useEffect(() => {
    const title = match?.title ?? "Page not found — Smotiva";
    document.title = title;
    setMeta('link[rel="canonical"]', "href", window.location.pathname);
  }, [match, path]);

  const pageContent = match ? match.render() : <PlaceholderPage title="Page not found" />;

  return (
    <>
      <AnimatePresence mode="wait">
        <AnimatedRoute key={path} path={path} reduce={reduce}>
          {pageContent}
        </AnimatedRoute>
      </AnimatePresence>
      <BackToTop />
    </>
  );
};
