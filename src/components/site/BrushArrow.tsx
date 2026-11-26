import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { cn } from "../../lib/utils";

/**
 * The hand-drawn arrow Figma pairs with "Does any of this sound familiar?"
 * (layer "Blinking brush arrow"). It loops forever: it draws itself on, blinks
 * twice, un-draws, then starts again, while a slow bob keeps it lively.
 */
export const BrushArrow = ({ className }: { className?: string }): JSX.Element => {
  const ref = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hidden = "inset(-20% 100% -20% -8%)";
    const shown = "inset(-20% -20% -20% -8%)";

    const loop = gsap
      .timeline({ repeat: -1, delay: 0.4 })
      .fromTo(
        element,
        { clipPath: hidden, opacity: 1 },
        { clipPath: shown, duration: reduce ? 0.5 : 0.9, ease: "power2.inOut" },
      )
      .to(
        element,
        { opacity: 0.15, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.inOut" },
        "+=1.1",
      )
      .to(
        element,
        { opacity: 0.15, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.inOut" },
        "+=0.7",
      )
      .to(
        element,
        { clipPath: hidden, duration: reduce ? 0.4 : 0.65, ease: "power2.inOut" },
        "+=1",
      )
      .set(element, { opacity: 1 });

    const bob = gsap.to(element, {
      y: -6,
      x: 3,
      rotation: 1.8,
      duration: 2.2,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });

    return () => {
      loop.kill();
      bob.kill();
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
