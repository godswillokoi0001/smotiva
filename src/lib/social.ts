export type SocialPlatform = "linkedin" | "facebook" | "instagram" | "x";

export type SocialLink = {
  id: SocialPlatform;
  label: string;
  href: string;
};

/**
 * Official Smotiva profiles. Add a new platform here and in the icon map in
 * SocialLinks.tsx; every SocialLinks instance updates from this list.
 */
export const socialLinks: SocialLink[] = [
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com",
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/share/1EMasvvjQf/",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/smotivadigital",
  },
  {
    id: "x",
    label: "X",
    href: "https://x.com/Smotiva_digital",
  },
];
