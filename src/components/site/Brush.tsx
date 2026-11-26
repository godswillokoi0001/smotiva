import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../../lib/utils";

/**
 * Figma's gold brush underline is a 5px #E6AD00 stroke. Each of these files is
 * an export of the exact vector at that length, so an instance uses its own
 * artwork instead of stretching one shape to every size.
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

export const Brush = ({ className, size = "lg", still }: BrushProps): JSX.Element => {
  const reduce = useReducedMotion();
  const src = `/images/brushes/${files[String(size)] ?? "brush-170"}.svg`;
  const base =
    "pointer-events-none absolute left-1/2 top-[calc(100%+2px)] block max-w-none -translate-x-1/2 select-none";

  if (still || reduce) {
    return <img alt="" aria-hidden="true" className={cn(base, className)} src={src} />;
  }

  return (
    <motion.img
      alt=""
      aria-hidden="true"
      className={cn(base, className)}
      src={src}
      initial={{ clipPath: "inset(-20% 100% -20% 0%)" }}
      whileInView={{ clipPath: "inset(-20% 0% -20% 0%)" }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
    />
  );
};
