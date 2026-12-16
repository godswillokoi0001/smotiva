import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "../../lib/utils";

gsap.registerPlugin(ScrollTrigger);

const HIDDEN = "inset(-20% 100% -20% -8%)";

export const BrushArrow = ({ className }: { className?: string }): JSX.Element => {
  const ref = useRef<HTMLImageElement | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element || reduceMotion) return;

    const context = gsap.context(() => {
      gsap.set(element, { clipPath: HIDDEN });

      const draw = gsap
        .timeline({
          repeat: -1,
          delay: 0.35,
          scrollTrigger: {
            trigger: element.parentElement ?? element,
            start: "top 82%",
            once: true,
          },
        })
        .to(element, { clipPath: "inset(-20% -20% -20% -8%)", duration: 0.95, ease: "power2.inOut" })
        .to(element, { opacity: 0.24, duration: 0.14, yoyo: true, repeat: 1, ease: "power1.inOut" }, "+=1.1")
        .to(element, { opacity: 0.24, duration: 0.14, yoyo: true, repeat: 1, ease: "power1.inOut" }, "+=0.65")
        .to(element, { clipPath: HIDDEN, duration: 0.7, ease: "power2.inOut" }, "+=1.1")
        .set(element, { opacity: 1 });

      const drift = gsap.to(element, {
        x: 3,
        y: -5,
        rotation: 1.5,
        duration: 2.4,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        paused: true,
      });

      draw.eventCallback("onStart", () => drift.play());
    }, element);

    return () => context.revert();
  }, [reduceMotion]);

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
