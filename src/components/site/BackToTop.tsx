import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { ArrowUp } from "lucide-react";

const SCROLL_THRESHOLD = 400;
const TOP_DIRECTION_THRESHOLD = 0.15;
const BOTTOM_DIRECTION_THRESHOLD = 0.85;

type ScrollDestination = "top" | "bottom";

export const BackToTop = (): JSX.Element => {
  const [visible, setVisible] = useState(false);
  const [towardTop, setTowardTop] = useState(false);
  const reduce = useReducedMotion();
  const animationFrame = useRef<number | null>(null);
  const previousScrollBehavior = useRef<string | null>(null);

  const cancelScrollAnimation = useCallback(() => {
    if (animationFrame.current !== null) {
      window.cancelAnimationFrame(animationFrame.current);
      animationFrame.current = null;
    }

    if (previousScrollBehavior.current !== null) {
      document.documentElement.style.scrollBehavior = previousScrollBehavior.current;
      previousScrollBehavior.current = null;
    }
  }, []);

  useEffect(() => {
    const updateScrollState = () => {
      const scrollY = window.scrollY;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const progress = maxScroll > 0 ? scrollY / maxScroll : 0;

      if (progress >= BOTTOM_DIRECTION_THRESHOLD) {
        setTowardTop(true);
      } else if (progress <= TOP_DIRECTION_THRESHOLD) {
        setTowardTop(false);
      }

      setVisible(scrollY > SCROLL_THRESHOLD);
    };

    const interruptScroll = () => cancelScrollAnimation();

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    window.addEventListener("wheel", interruptScroll, { passive: true });
    window.addEventListener("touchstart", interruptScroll, { passive: true });
    window.addEventListener("pointerdown", interruptScroll, { passive: true });
    window.addEventListener("keydown", interruptScroll);

    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
      window.removeEventListener("wheel", interruptScroll);
      window.removeEventListener("touchstart", interruptScroll);
      window.removeEventListener("pointerdown", interruptScroll);
      window.removeEventListener("keydown", interruptScroll);
      cancelScrollAnimation();
    };
  }, [cancelScrollAnimation]);

  const scrollTo = (destination: ScrollDestination) => {
    cancelScrollAnimation();

    const startY = window.scrollY;
    const getDestinationY = () =>
      destination === "top"
        ? 0
        : Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const distance = Math.abs(getDestinationY() - startY);

    if (reduce || distance < 1) {
      window.scrollTo({ top: getDestinationY(), behavior: "auto" });
      return;
    }

    const duration = Math.min(1400, Math.max(650, distance * 0.25));
    const root = document.documentElement;
    previousScrollBehavior.current = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";

    let startTime: number | null = null;
    const animate = (time: number) => {
      if (startTime === null) startTime = time;

      const progress = Math.min(1, (time - startTime) / duration);
      const easedProgress =
        progress < 0.5
          ? 4 * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;
      const destinationY = getDestinationY();

      window.scrollTo({
        top: startY + (destinationY - startY) * easedProgress,
        behavior: "auto",
      });

      if (progress < 1) {
        animationFrame.current = window.requestAnimationFrame(animate);
        return;
      }

      window.scrollTo({ top: getDestinationY(), behavior: "auto" });
      animationFrame.current = null;
      if (previousScrollBehavior.current !== null) {
        root.style.scrollBehavior = previousScrollBehavior.current;
        previousScrollBehavior.current = null;
      }
    };

    animationFrame.current = window.requestAnimationFrame(animate);
  };

  return (
    <AnimatePresence initial={false}>
      {visible && (
        <motion.button
          type="button"
          aria-label={towardTop ? "Back to top" : "Scroll to bottom"}
          onClick={() => scrollTo(towardTop ? "top" : "bottom")}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.88 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.9 }}
          transition={{ duration: reduce ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
          whileHover={reduce ? undefined : { y: -2, scale: 1.06 }}
          whileTap={reduce ? undefined : { scale: 0.94 }}
          className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-coral text-ink shadow-effect-shadow-small transition-colors hover:bg-blush-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-cream md:bottom-8 md:right-8"
        >
          <motion.span
            aria-hidden="true"
            className="flex items-center justify-center"
            initial={false}
            animate={{ rotate: towardTop ? 0 : 180 }}
            transition={{
              duration: reduce ? 0 : 0.75,
              ease: [0.4, 0, 0.2, 1],
            }}
          >
            <ArrowUp size={20} strokeWidth={2} />
          </motion.span>
        </motion.button>
      )}
    </AnimatePresence>
  );
};
