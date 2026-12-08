import { Brush } from "../../components/site/Brush";
import { EditorialCta } from "../../components/site/EditorialCta";
import { EditorialHero } from "../../components/site/EditorialHero";
import { Footer } from "../../components/site/Footer";
import { Navbar } from "../../components/site/Navbar";
import { articles, featuredArticle } from "./articles";
import { FeaturedSection } from "./sections/FeaturedSection";
import { LatestSection } from "./sections/LatestSection";
import { SectionBanner } from "./sections/SectionBanner";
import { TopicGridSection } from "./sections/TopicGridSection";

export const BlogPage = (): JSX.Element => {
  // Only one article is published, so it leads the page and there is no
  // "latest articles" row yet. Both parts reuse the shared section layouts.
  const latestArticles = articles.filter((article) => article !== featuredArticle);

  return (
    <main className="w-full overflow-x-clip bg-cream text-ink">
      <Navbar />

      <EditorialHero
        image="/images/hero-blog.jpg"
        imageAlt="A woman working at a desk"
        imageClassName="left-[-1.41%] top-[-9.32%] h-[134.08%] w-[111.24%]"
        headingClassName="lg:max-w-[612px]"
        bodyClassName="lg:max-w-[662px] lg:gap-[30px]"
        heading={
          <>
            Ideas to help you build with <span className="relative inline-block">direction
              <Brush className=" w-[150px] md:w-[190px] lg:w-[217px]" size="lg" />
            </span>
          </>
        }
        body={
          <>
            <p>
              Running a business already comes with enough decisions. Understanding your brand,
              improving your website and communicating your value shouldn&apos;t have to feel like
              guesswork.
            </p>
            <p>
              Here, we share practical ideas to help you make better decisions about how your business
              presents itself and connects with people online.
            </p>
          </>
        }
      />

      {featuredArticle ? <FeaturedSection article={featuredArticle} /> : null}

      <SectionBanner title="Explore our topics" />

      <TopicGridSection />

      {/* Hidden until a second article is published; the section itself stays
          reusable and simply renders nothing for an empty list. */}
      {latestArticles.length > 0 ? (
        <>
          <SectionBanner title="Latest articles" />

          <LatestSection articles={latestArticles} />
        </>
      ) : null}

      <EditorialCta
        cardClassName="lg:min-h-[572px]"
        sectionClassName="lg:h-[668px]"
        headingClassName="max-w-[306px] md:max-w-[688px]"
        bodyClassName="max-w-[306px] md:max-w-[688px]"
        heading={
          <>
            Have a question about your <span className="relative inline-block">business?
              <Brush className="hidden w-[208px] md:block" size="md" />
            </span>
          </>
        }
        body={
          <p>
            Our articles are here to help you think things through. If you need support putting those
            ideas into practice, we&apos;re happy to talk.
          </p>
        }
      />

      <Footer />
    </main>
  );
};
