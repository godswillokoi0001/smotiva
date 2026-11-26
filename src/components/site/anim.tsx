import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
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
  const revealed = useRevealFallback();
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      animate={revealed ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.75, delay, ease: EASE }}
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

/**
 * Some embedded or minimised surfaces never report intersection, which would
 * leave scroll reveals stuck at opacity 0. Probe once: if nothing ever reports,
 * reveal the content anyway.
 */
let intersectionReports = false;
if (typeof IntersectionObserver !== "undefined") {
  const probe = new IntersectionObserver((entries) => {
    if (entries.length) {
      intersectionReports = true;
      probe.disconnect();
    }
  });
  probe.observe(document.body);
}

const useRevealFallback = () => {
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    if (intersectionReports) return;
    const timer = setTimeout(() => {
      if (!intersectionReports) setRevealed(true);
    }, 1600);
    return () => clearTimeout(timer);
  }, []);
  return revealed;
};

export const Stagger = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}): JSX.Element => {
  const revealed = useRevealFallback();
  return (
    <motion.div
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      animate={revealed ? "show" : undefined}
      viewport={{ once: true, margin: "-60px" }}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem = ({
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
      variants={
        reduce
          ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.5, ease: EASE } } }
          : item
      }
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
    const tween = gsap.fromTo(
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
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [strength, reduce]);

  return ref;
};
