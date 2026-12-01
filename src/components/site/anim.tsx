import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";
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
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.18, margin: "0px 0px -72px 0px" }}
      variants={{
        hidden: reduce ? {} : { opacity: 0, y, filter: "blur(5px)" },
        visible: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: reduce ? 0 : 0.8, delay: reduce ? 0 : delay, ease: EASE },
        },
      }}
    >
      {children}
    </motion.div>
  );
};

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export const Stagger = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}): JSX.Element => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={reduce ? { hidden: {}, show: { transition: { duration: 0 } } } : container}
      initial={reduce ? false : "hidden"}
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
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={
        reduce
          ? {
              hidden: { opacity: 1, y: 0 },
              show: { opacity: 1, y: 0, transition: { duration: 0 } },
            }
          : item
      }
      whileHover={
        interactive && !reduce
          ? { y: -3, scale: 1.006, transition: { duration: 0.25, ease: EASE } }
          : undefined
      }
      whileTap={interactive && !reduce ? { scale: 0.99 } : undefined}
    >
      {children}
    </motion.div>
  );
};

/** Slow vertical drift for the oversized ring artwork as the page scrolls. */
export const useParallax = <T extends HTMLElement>(strength = 70) => {
  const ref = useRef<T | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element || reduce) return;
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
  }, [strength, reduce]);

  return ref;
};
