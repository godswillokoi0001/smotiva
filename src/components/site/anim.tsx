import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;
const ensureGsap = () => {
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
};

const EASE = [0.22, 1, 0.36, 1] as const;

/** Reveal each section once as it enters view; reduced-motion users see it immediately. */
export const Reveal = ({
  children,
  className,
  delay = 0,
  y = 28,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}): JSX.Element => {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <div className={className} data-motion-reveal="">
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      data-motion-reveal=""
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18, margin: "0px 0px -72px 0px" }}
      variants={{
        hidden: { opacity: 0, y, scale: 0.99, filter: "blur(6px)" },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          transition: { duration: 0.85, delay, ease: EASE },
        },
      }}
    >
      {children}
    </motion.div>
  );
};

const wordVariants: Variants = {
  hidden: { opacity: 0, y: "0.65em", filter: "blur(5px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.68, ease: EASE },
  },
};

/** Lift heading words in sequence without changing their inline wrapping. */
export const TextReveal = ({
  text,
  delay = 0,
}: {
  text: string;
  delay?: number;
}): JSX.Element => {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) return <span>{text}</span>;

  const parts = text.split(/(\s+)/);

  return (
    <motion.span
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.8, margin: "0px 0px -24px 0px" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: delay,
            staggerChildren: 0.055,
          },
        },
      }}
    >
      {parts.map((part, index) =>
        /^\s+$/.test(part) ? (
          part
        ) : (
          <motion.span key={`${part}-${index}`} className="inline-block" variants={wordVariants}>
            {part}
          </motion.span>
        ),
      )}
    </motion.span>
  );
};

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.06 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.985, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.78, ease: EASE },
  },
};

export const Stagger = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}): JSX.Element => {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.12, margin: "0px 0px -64px 0px" }}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem = ({
  children,
  className,
  interactive = false,
}: {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}): JSX.Element => {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      variants={item}
      whileHover={
        interactive
          ? { y: -3, scale: 1.006, transition: { duration: 0.25, ease: EASE } }
          : undefined
      }
      whileTap={interactive ? { scale: 0.99 } : undefined}
    >
      {children}
    </motion.div>
  );
};

/** Slow vertical drift for the oversized ring artwork as the page scrolls. */
export const useParallax = <T extends HTMLElement>(strength = 70) => {
  const ref = useRef<T | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element || reduceMotion) return;
    ensureGsap();
    const context = gsap.context(() => {
      gsap.fromTo(
        element,
        { yPercent: -strength / 10 },
        {
          yPercent: strength / 10,
          ease: "none",
          scrollTrigger: {
            trigger: element.parentElement ?? element,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        },
      );
    }, element);
    return () => context.revert();
  }, [strength, reduceMotion]);

  return ref;
};

/** Add a one-time section reveal to routed pages whose sections lack local motion. */
export const usePageSectionMotion = <T extends HTMLElement>(
  enabled: boolean,
  routeKey: string,
) => {
  const ref = useRef<T | null>(null);
  const reduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    const root = ref.current;
    if (!enabled || !root || reduceMotion) return;

    ensureGsap();
    const context = gsap.context(() => {
      const sections = gsap
        .utils
        .toArray<HTMLElement>("section", root)
        .filter((section) => !section.parentElement?.closest("section"));

      sections.forEach((section) => {
        if (section.querySelector("[data-motion-reveal]")) return;

        gsap.fromTo(
          section,
          { autoAlpha: 0, y: 30 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.82,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 88%",
              once: true,
            },
          },
        );
      });
    }, root);

    return () => context.revert();
  }, [enabled, routeKey, reduceMotion]);

  return ref;
};
