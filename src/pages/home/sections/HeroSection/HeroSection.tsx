import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "../../../../lib/router";
import { contactHref } from "../../../../lib/navigation";

gsap.registerPlugin(ScrollTrigger);

const EASE = [0.22, 1, 0.36, 1] as const;

const headline = ["Get", "discovered", "by", "the", "people", "who", "matter", "most."];

export const HeroSection = (): JSX.Element => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const photoRef = useRef<HTMLImageElement | null>(null);
  const ringRef = useRef<HTMLImageElement | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const photo = photoRef.current;
    const ring = ringRef.current;
    const card = cardRef.current;
    if (!photo || !ring || !card || reduce) return;

    const context = gsap.context(() => {
      gsap.fromTo(photo, { scale: 1.12 }, { scale: 1, duration: 2.4, ease: "power3.out" });
      gsap.to(ring, { rotation: 360, duration: 26, repeat: -1, ease: "none" });
      gsap.fromTo(
        photo,
        { yPercent: -2 },
        {
          yPercent: 2,
          ease: "none",
          scrollTrigger: { trigger: card, start: "top top", end: "bottom top", scrub: true },
        },
      );
      gsap.fromTo(
        ring,
        { y: 0 },
        {
          y: -40,
          ease: "none",
          scrollTrigger: { trigger: card, start: "top top", end: "bottom top", scrub: true },
        },
      );
    }, card);

    return () => context.revert();
  }, [reduce]);

  return (
    <section className="w-full bg-cream lg:pb-0">
      <div className="mx-auto w-full max-w-[1440px] lg:px-12">
        <div
          ref={cardRef}
          className="relative mx-auto flex w-full max-w-[1344px] flex-col overflow-hidden bg-ink lg:h-[1104px] lg:rounded-[48px]"
        >
          <img
            className="absolute left-[-20.77%] top-[-23.94%] h-[87.53%] w-[131.79%] max-w-none object-cover lg:hidden"
            alt=""
            aria-hidden="true"
            src="/images/v2/hero-mobile.jpg"
          />
          <img
            ref={photoRef}
            className="absolute left-[-12.8%] top-[-42.75%] hidden h-[191.85%] w-[117.71%] max-w-none object-cover lg:block"
            alt="Business professionals reviewing work together"
            src="/images/v2/hero-desktop.jpg"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[-201.79%] top-[-134.06%] z-[1] h-[245.53%] w-[625.38%] rotate-[-3.13deg] lg:left-[-3.42%] lg:top-[-37.95%] lg:h-[158.6%] lg:w-[104.84%]"
            style={{
              background:
                "linear-gradient(180.2deg, rgba(2,5,13,0.17) 0%, #061026 84%)",
            }}
          />

          <img
            ref={ringRef}
            aria-hidden="true"
            alt=""
            className="pointer-events-none absolute left-[67.95%] top-[18%] w-[77px] select-none lg:left-[76.8%] lg:top-[64.4%] lg:w-[168px]"
            src="/images/v2/badge.png"
          />

          <div className="relative z-10 flex w-full flex-col items-start px-10 pb-12 pt-[341px] text-left md:pb-[120px] lg:px-[124px] lg:pb-[15px] lg:pt-[448px]">
            <motion.h1
              className="max-w-[895px] font-lufga text-[32px] font-medium leading-[43px] tracking-[-0.05em] text-cream md:text-[64px] md:leading-[76px] lg:text-[96px] lg:leading-[108px]"
              initial={reduce ? false : "hidden"}
              animate="show"
              variants={{ show: { transition: { staggerChildren: reduce ? 0 : 0.055 } } }}
            >
              {headline.map((word) => (
                <motion.span
                  key={word}
                  className="inline-block"
                  variants={{
                    hidden: {
                      opacity: 0,
                      y: reduce ? 0 : 38,
                      rotate: reduce ? 0 : 2,
                      filter: reduce ? "blur(0px)" : "blur(10px)",
                    },
                    show: {
                      opacity: 1,
                      y: 0,
                      rotate: 0,
                      filter: "blur(0px)",
                      transition: { duration: reduce ? 0 : 0.85, ease: EASE },
                    },
                  }}
                >
                  {word}&nbsp;
                </motion.span>
              ))}
            </motion.h1>

            <motion.p
              className="mt-6 max-w-[647px] font-general text-base font-medium leading-7 text-cream md:text-[18px] md:leading-[30px] lg:mt-[43px]"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduce ? 0 : 0.65, duration: reduce ? 0 : 0.8, ease: EASE }}
            >
              You&apos;ve built something valuable. Smotiva aligns your branding,
              website, and content to communicate your value clearly, strengthen
              your online presence, and make it easier for potential customers
              to connect with your business.
            </motion.p>

            <motion.div
              className="mt-10 flex w-full flex-col items-stretch gap-4 md:flex-row md:items-start md:gap-12 lg:mt-[43px]"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduce ? 0 : 0.8, duration: reduce ? 0 : 0.8, ease: EASE }}
            >
              <Link
                className="inline-flex h-[60px] w-full items-center justify-center rounded-xl bg-coral px-7 font-lufga text-base font-semibold leading-7 text-white shadow-effect-shadow-small transition-transform duration-300 hover:-translate-y-0.5 hover:bg-coral/90 md:w-[285px]"
                href={contactHref}
              >
                Let&apos;s Talk About Your Business
              </Link>
              <Link
                className="inline-flex h-[63px] w-full items-center justify-center rounded-xl border-[1.5px] border-cream px-7 font-lufga text-base font-semibold leading-7 text-cream transition-colors duration-300 hover:bg-cream hover:text-ink md:w-[192px]"
                href="/case-studies"
              >
                Explore Our Work
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
