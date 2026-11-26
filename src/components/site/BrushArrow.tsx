import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { cn } from "../../lib/utils";

/**
 * The hand-drawn arrow Figma pairs with "Does any of this sound familiar?".
 * It is a 130x79 #061026 stroke exported from the design file, nudged in a
 * slow loop so it reads as a live annotation.
 */
export const BrushArrow = ({ className }: { className?: string }): JSX.Element => {
  const ref = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tween = gsap.to(element, {
      y: -8,
      x: 4,
      rotation: 2.5,
      duration: 1.6,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      transformOrigin: "30% 80%",
    });
    return () => {
      tween.kill();
    };
  }, []);

  return (
    <img
      ref={ref}
      alt=""
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
      src="/images/brushes/arrow.svg"
    />
  );
};
