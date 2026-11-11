import { cn } from "../../../lib/utils";

type Ring = {
  /** Horizontal offset inside the cluster, in design pixels. */
  left: number;
  /** Vertical offset inside the cluster, in design pixels. */
  top: number;
};

type RingClusterProps = {
  /** Cluster size in design pixels (1440px-wide artboard). */
  width: number;
  height: number;
  /** Ring size in design pixels. */
  ringWidth: number;
  ringHeight: number;
  tone: string;
  rings: Ring[];
  className?: string;
  rotation?: string;
};

const vw = (px: number) => `${((px / 1440) * 100).toFixed(3)}vw`;
const pct = (value: number, total: number) => `${((value / total) * 100).toFixed(3)}%`;

/**
 * Oversized concentric ring artwork used behind the Services page sections.
 * Sizes are expressed against the 1440px Figma artboard and cap out on very
 * wide screens, so the arcs keep their proportions as the page scales.
 */
export const RingCluster = ({
  width,
  height,
  ringWidth,
  ringHeight,
  tone,
  rings,
  className,
  rotation,
}: RingClusterProps): JSX.Element => (
  <div
    aria-hidden="true"
    className={cn("pointer-events-none absolute", className)}
    style={{
      width: `min(${width}px, ${vw(width)})`,
      height: `min(${height}px, ${vw(height)})`,
      transform: rotation,
    }}
  >
    {rings.map((ring, index) => (
      <div
        key={index}
        className="absolute rounded-full"
        style={{
          width: pct(ringWidth, width),
          height: pct(ringHeight, height),
          left: pct(ring.left, width),
          top: pct(ring.top, height),
          backgroundColor: tone,
          opacity: index === 0 ? 0.18 : 0.2,
          border: "1px solid #FFF3DB",
        }}
      />
    ))}
  </div>
);
