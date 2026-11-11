type HeroScrimProps = {
  /** Top of the gradient rectangle, as a percentage of the hero card height. */
  top: string;
  /** Height of the gradient rectangle, as a percentage of the hero card height. */
  height: string;
};

/**
 * The navy gradient Figma lays over every hero photo. It is a 1409x1751
 * rectangle rotated -3.13deg, running from #02050d to transparent 91.1% down
 * its own height, so it darkens the top of the card and lets the photo show
 * through towards the bottom.
 */
export const HeroScrim = ({ top, height }: HeroScrimProps): JSX.Element => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute z-[1] hidden lg:block"
    style={{
      left: "-1%",
      width: "105%",
      top,
      height,
      transform: "rotate(-3.13deg)",
      background:
        "linear-gradient(180.2deg, #02050d 15.58%, rgba(6,16,38,0) 91.1%)",
    }}
  />
);
