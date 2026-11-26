import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "../../lib/utils";

/**
 * The hand-drawn arrow Figma pairs with "Does any of this sound familiar?"
 * (layer "Blinking brush arrow"). It draws itself on, then keeps a slow bob with
 * the occasional blink so it reads as a live annotation.
 */
export const BrushArrow = ({ className }: { className?: string }): JSX.Element => {
  const ref = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hidden = "inset(-20% 100% -20% -8%)";
    const shown = "inset(-20% -20% -20% -8%)";

    // Drawn by scroll position, so it draws and un-draws with the page.
    const draw = gsap.fromTo(
      element,
      { clipPath: hidden },
      {
        clipPath: shown,
        ease: "none",
        scrollTrigger: {
          trigger: element,
          start: "top bottom-=20",
          end: "top 66%",
          scrub: reduce ? 0.2 : 0.4,
        },
      },
    );

    const loop = gsap
      .timeline({ repeat: -1, yoyo: true, defaults: { ease: "sine.inOut" } })
      .to(element, { y: -7, x: 3, rotation: 2, duration: 1.7 })
      .to(
        element,
        {
          keyframes: [{ opacity: 1 }, { opacity: 0.15, duration: 0.14 }, { opacity: 1, duration: 0.14 }],
          duration: 0.28,
          ease: "power2.inOut",
        },
        "+=1.5",
      );

    return () => {
      draw.scrollTrigger?.kill();
      draw.kill();
      loop.kill();
      gsap.killTweensOf(element);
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
