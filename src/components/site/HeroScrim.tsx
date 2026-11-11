type HeroScrimProps = {
  /** Top of the gradient rectangle, as a percentage of the hero card height. */
  top: string;
  /** Height of the gradient rectangle, as a percentage of the hero card height. */
  height: string;
};

/**
 * The navy gradient Figma lays over every hero photo. It is a 1409x1751
 * rectangle rotated -3.13deg that is transparent at the top and fades into
 * solid #02050d towards the bottom, so the photo reads at the top of the card
 * and the headline sits on the dark end.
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
        "linear-gradient(180.2deg, rgba(6,16,38,0) 8.9%, #02050d 84.42%)",
    }}
  />
);
