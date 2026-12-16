import { useEffect, useRef, type CSSProperties } from "react";
import { useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "../../lib/utils";

gsap.registerPlugin(ScrollTrigger);

type BrushSize =
  | "sm"
  | "md"
  | "lg"
  | 82
  | 129
  | 133
  | 136
  | 138
  | 152
  | 170
  | 188
  | 289;

const files: Record<string, string> = {
  sm: "brush-129",
  md: "brush-170",
  lg: "brush-289",
  "82": "brush-82",
  "129": "brush-129",
  "133": "brush-133",
  "136": "brush-136",
  "138": "brush-138",
  "152": "brush-152",
  "170": "brush-170",
  "188": "brush-188",
  "289": "brush-289",
};

type BrushProps = {
  className?: string;
  size?: BrushSize;
  /**
   * Distance in design pixels from the left edge of the parent heading, as
   * placed in the Figma frame. Applied from lg upwards; below that the stroke
   * stays centred.
   */
  x?: number;
  /** Skip the entrance reveal when the underline should remain static. */
  still?: boolean;
};

const HIDDEN = "inset(-4px 100% -4px 0)";

export const Brush = ({ className, size = "lg", x, still }: BrushProps): JSX.Element => {
  const revealRef = useRef<HTMLSpanElement | null>(null);
  const reduceMotion = useReducedMotion();
  const src = `/images/brushes/${files[String(size)] ?? "brush-170"}.svg`;
  const box = cn(
    "pointer-events-none absolute left-1/2 top-[calc(100%+2px)] block max-w-none -translate-x-1/2 select-none",
    x !== undefined && "lg:left-[var(--brush-x)] lg:translate-x-0",
    className,
  );
  const style =
    x !== undefined ? ({ ["--brush-x" as string]: `${x}px` } as CSSProperties) : undefined;

  useEffect(() => {
    const element = revealRef.current;
    if (!element || still || reduceMotion) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        element,
        { clipPath: HIDDEN },
        {
          clipPath: "inset(-4px 0% -4px 0)",
          duration: 1.05,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            once: true,
          },
        },
      );
    }, element);

    return () => context.revert();
  }, [still, reduceMotion]);

  return (
    <span aria-hidden="true" className={box} style={style}>
      <span
        ref={revealRef}
        className="block"
        style={!still && !reduceMotion ? { clipPath: HIDDEN } : undefined}
      >
        <img alt="" className="block w-full max-w-none" src={src} />
      </span>
    </span>
  );
};
