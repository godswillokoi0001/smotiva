import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "../../lib/utils";

/**
 * Figma's gold brush underline is a 5px #E6AD00 stroke. Each of these files is
 * an export of the exact vector at that length, so an instance uses its own
 * artwork instead of stretching one shape to every size.
 *
 * The artwork is used as a mask over a gold gradient that flows in from the
 * left, so the stroke fills the way a loaded brush would. The fill is tied to
 * scroll, which means it also plays backwards when the page is scrolled up.
 */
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
  /** Disable the paint-on animation (e.g. for decorative repeats). */
  still?: boolean;
};

const PAINT =
  "linear-gradient(90deg,#e6ad00 0%,#e6ad00 84%,#f5c94b 94%,rgba(245,201,75,0) 100%)";

export const Brush = ({ className, size = "lg", still }: BrushProps): JSX.Element => {
  const boxRef = useRef<HTMLSpanElement | null>(null);
  const paintRef = useRef<HTMLSpanElement | null>(null);
  const src = `/images/brushes/${files[String(size)] ?? "brush-170"}.svg`;
  const box = cn(
    "pointer-events-none absolute left-1/2 top-[calc(100%+2px)] block max-w-none -translate-x-1/2 select-none",
    className,
  );

  useEffect(() => {
    const boxElement = boxRef.current;
    const paint = paintRef.current;
    if (!boxElement || !paint || still) return;

    gsap.registerPlugin(ScrollTrigger);
    const tween = gsap.fromTo(
      paint,
      { width: "0%" },
      {
        width: "104%",
        ease: "none",
        scrollTrigger: {
          trigger: boxElement,
          start: "top bottom-=40",
          end: "top 62%",
          scrub: 0.5,
        },
      },
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [still]);

  if (still) {
    return (
      <span aria-hidden="true" className={box} ref={boxRef}>
        <img alt="" className="block w-full max-w-none" src={src} />
      </span>
    );
  }

  return (
    <span aria-hidden="true" className={box} ref={boxRef}>
      {/* Invisible copy gives the box the artwork's exact proportions. */}
      <img alt="" className="block w-full max-w-none opacity-0" src={src} />
      <span
        className="absolute inset-0"
        style={{
          WebkitMaskImage: `url("${src}")`,
          maskImage: `url("${src}")`,
          WebkitMaskSize: "100% 100%",
          maskSize: "100% 100%",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
        }}
      >
        <span
          ref={paintRef}
          className="absolute bottom-0 left-0 top-0 block"
          style={{ background: PAINT, width: "0%" }}
        />
      </span>
    </span>
  );
};
