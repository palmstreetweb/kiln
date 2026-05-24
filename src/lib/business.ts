export interface SocialLink { name: string; href: string }
export interface BrandPalette {
  accent: string;
  onAccent: string;
  bg: string;
  ink: string;
  inkMuted: string;
}
export interface BusinessDetails {
  name: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  url: string;
  socials: SocialLink[];
  brand: BrandPalette;
}

export const business: BusinessDetails = {
  name: "Kiln",
  tagline: "A wood-fired ceramics studio in Detroit's Eastern Market. Wholesale, shop, and Saturday workshops since 2018.",
  email: "studio@kiln.palmstreetweb.design",
  phone: "(313) 555-0179",
  address: "2401 Riopelle St, Detroit, MI 48207",
  url: "https://kiln.palmstreetweb.design",
  socials: [
    { name: "Instagram", href: "https://instagram.com/kiln.detroit" },
    { name: "Are.na", href: "https://are.na/kiln" },
    { name: "Newsletter", href: "https://kiln.substack.com" },
  ],
  brand: {
    accent: "#C4421E",
    onAccent: "#F0EDE8",
    bg: "#F0EDE8",
    ink: "#0E0E0D",
    inkMuted: "#58524A",
  },
};
