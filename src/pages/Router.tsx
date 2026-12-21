import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BackToTop } from "../components/site/BackToTop";
import { usePageSectionMotion } from "../components/site/anim";
import { useRouter, type RoutePath } from "../lib/router";
import { applyRouteMeta, type StructuredDataContext } from "../lib/seo";
import { STATIC_PAGE_TITLES } from "../lib/routes";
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
import { ArticlePage } from "./blog/article/ArticlePage";
import { articles } from "./blog/articles";
import {
  buildArticleBreadcrumbJsonLd,
  buildArticleJsonLd,
  buildFaqJsonLd,
} from "./blog/articles/schema";
import { PlaceholderPage } from "./PlaceholderPage";

type RouteDefinition = {
  path: RoutePath;
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  section?: string;
  jsonLd?: (context: StructuredDataContext) => object[];
  render: () => JSX.Element;
};

const placeholder = (title: string) => () => <PlaceholderPage title={title} />;

/** One route per published article, generated from the article registry. */
const articleRoutes: RouteDefinition[] = articles.map((article) => ({
  path: article.path,
  title: article.seo.title,
  description: article.seo.description,
  image: article.featuredImage.src,
  imageAlt: article.featuredImage.alt,
  keywords: article.seo.keywords,
  type: "article",
  publishedTime: article.publishedDate,
  modifiedTime: article.updatedDate ?? article.publishedDate,
  author: article.author,
  section: article.category,
  jsonLd: (context) => {
    const faqJsonLd = buildFaqJsonLd(article, context);
    return [
      buildArticleJsonLd(article, context),
      buildArticleBreadcrumbJsonLd(article, context),
      ...(faqJsonLd ? [faqJsonLd] : []),
    ];
  },
  render: () => <ArticlePage article={article} />,
}));

/** The route table. Paths come from the central registry in lib/routes.ts. */
export const routeTable: RouteDefinition[] = [
  { path: "/", title: STATIC_PAGE_TITLES["/"], render: () => <HomePage /> },
  { path: "/about", title: STATIC_PAGE_TITLES["/about"], render: () => <AboutPage /> },
  { path: "/services", title: STATIC_PAGE_TITLES["/services"], render: () => <ServicesPage /> },
  ...serviceDetails.map((service) => ({
    path: `/services/${service.slug}` as RoutePath,
    title: service.title,
    render: () => <ServiceDetailPage service={service} />,
  })),
  {
    path: "/who-we-work-with",
    title: STATIC_PAGE_TITLES["/who-we-work-with"],
    render: () => <WhoWeWorkWithPage />,
  },
  {
    path: "/case-studies",
    title: STATIC_PAGE_TITLES["/case-studies"],
    render: () => <CaseStudiesPage />,
  },
  {
    path: "/case-studies/rayto-prolog",
    title: STATIC_PAGE_TITLES["/case-studies/rayto-prolog"],
    render: () => <RaytoPrologPage />,
  },
  { path: "/blog", title: STATIC_PAGE_TITLES["/blog"], render: () => <BlogPage /> },
  ...articleRoutes,
  { path: "/contact", title: STATIC_PAGE_TITLES["/contact"], render: () => <ContactPage /> },
  { path: "/support", title: STATIC_PAGE_TITLES["/support"], render: placeholder("Support") },
  { path: "/privacy", title: STATIC_PAGE_TITLES["/privacy"], render: placeholder("Privacy") },
  { path: "/terms", title: STATIC_PAGE_TITLES["/terms"], render: placeholder("Terms") },
];

const AnimatedRoute = ({
  path,
  children,
}: {
  path: string;
  children: JSX.Element;
}): JSX.Element => {
  const pageMotionRef = usePageSectionMotion<HTMLDivElement>(path !== "/", path);
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      ref={pageMotionRef}
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

export const Router = (): JSX.Element => {
  const { path } = useRouter();
  const match = routeTable.find((route) => route.path === path);

  useEffect(() => {
    applyRouteMeta({
      title: match?.title ?? "Page not found — Smotiva",
      description: match?.description,
      canonicalPath: match?.path ?? window.location.pathname,
      image: match?.image,
      imageAlt: match?.imageAlt,
      keywords: match?.keywords,
      type: match?.type,
      publishedTime: match?.publishedTime,
      modifiedTime: match?.modifiedTime,
      author: match?.author,
      section: match?.section,
      noindex: !match,
      jsonLd: match?.jsonLd,
    });
  }, [match, path]);

  const pageContent = match ? match.render() : <PlaceholderPage title="Page not found" />;

  return (
    <>
      <AnimatePresence mode="wait">
        <AnimatedRoute key={path} path={path}>
          {pageContent}
        </AnimatedRoute>
      </AnimatePresence>
      {path !== "/about" && <BackToTop />}
    </>
  );
};
