import { useEffect, useRef, type CSSProperties } from "react";
import { gsap } from "gsap";
import { cn } from "../../lib/utils";

/**
 * Figma's gold brush underline is a 5px #E6AD00 stroke. Each of these files is
 * the vector exactly as Figma exports it at that length, so an instance uses its
 * own artwork instead of stretching one shape to every size.
 *
 * The artwork masks a gold gradient that paints in from the left on a loop: the
 * stroke draws, holds, fades out and draws again, so it is always alive whether
 * or not the page is being scrolled. Each instance starts at a slightly
 * different point in the loop.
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
  /**
   * Distance in design pixels from the left edge of the parent heading, as
   * placed in the Figma frame. Applied from lg upwards; below that the stroke
   * stays centred.
   */
  x?: number;
  /** Disable the paint-on loop (e.g. for decorative repeats). */
  still?: boolean;
};

const PAINT =
  "linear-gradient(90deg,#e6ad00 0%,#e6ad00 84%,#f5c94b 94%,rgba(245,201,75,0) 100%)";

export const Brush = ({ className, size = "lg", x, still }: BrushProps): JSX.Element => {
  const boxRef = useRef<HTMLSpanElement | null>(null);
  const paintRef = useRef<HTMLSpanElement | null>(null);
  const src = `/images/brushes/${files[String(size)] ?? "brush-170"}.svg`;
  const box = cn(
    "pointer-events-none absolute left-1/2 top-[calc(100%+2px)] block max-w-none -translate-x-1/2 select-none",
    x !== undefined && "lg:left-[var(--brush-x)] lg:translate-x-0",
    className,
  );
  const style =
    x !== undefined ? ({ ["--brush-x" as string]: `${x}px` } as CSSProperties) : undefined;

  useEffect(() => {
    const boxElement = boxRef.current;
    const paint = paintRef.current;
    if (!boxElement || !paint || still) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const draw = reduce ? 0.55 : 1.05;
    const hold = reduce ? 1.1 : 1.9;

    const loop = gsap
      .timeline({ repeat: -1, delay: gsap.utils.random(0, 1.6) })
      .fromTo(
        paint,
        { width: "0%", opacity: 1 },
        { width: "104%", duration: draw, ease: "power2.inOut" },
      )
      .to(paint, { opacity: 0, duration: 0.35, ease: "power1.out" }, `+=${hold}`)
      .set(paint, { width: "0%", opacity: 1 });

    return () => {
      loop.kill();
    };
  }, [still]);

  if (still) {
    return (
      <span aria-hidden="true" className={box} ref={boxRef} style={style}>
        <img alt="" className="block w-full max-w-none" src={src} />
      </span>
    );
  }

  return (
    <span aria-hidden="true" className={box} ref={boxRef} style={style}>
      {/* Pale base keeps the underline present while the loop repaints it. */}
      <img alt="" className="block w-full max-w-none opacity-40" src={src} />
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
