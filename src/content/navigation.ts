export type NavSubItem = {
  label: string;
  href: string;
  external?: boolean;
};

export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
  children?: NavSubItem[];
};

export const navigation = {
  brand: {
    lines: ["UTMT", "Society"],
    homeHref: "/",
    ariaLabel: "UTMT Society — Back to homepage",
  },
  items: [
    {
      label: "About Us",
      href: "/about-us/our-story",
      external: false,
      children: [
        { label: "Our Story", href: "/about-us/our-story", external: false },
        { label: "Our Team", href: "/about-us/our-team", external: false },
      ],
    },
    {
      label: "Our Programmes",
      href: "/our-programmes",
      external: false,
      children: [
        { label: "Gujarat", href: "/our-programmes#gujarat", external: false },
        { label: "Madhya Pradesh", href: "/our-programmes#madhya-pradesh", external: false },
        { label: "Maharashtra", href: "/our-programmes#maharashtra", external: false },
      ],
    },
    {
      label: "Case Studies",
      href: "/case-studies",
      external: false,
    },
    {
      label: "Media",
      href: "/media",
      external: false,
    },
    {
      label: "Blog",
      href: "/blog",
      external: false,
    },
    {
      label: "Contact Us",
      href: "/contact-us",
      external: false,
    },
  ] satisfies NavItem[],
  cta: {
    label: "Donate Now",
    href: "/donate-now",
    external: false,
  },
};
