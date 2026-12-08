import type { IconName } from "@/components/icons/Icon";

export type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: Extract<IconName, "facebook" | "instagram" | "linkedin" | "x" | "youtube">;
};

export const footerContent = {
  brand: {
    name: ["UTMT", "Society"],
    tagline: "Supporting rural livelihoods through indigenous beekeeping.",
  },
  location: {
    heading: "Our Location",
    lines: [
      "318, 3rd Floor, Unique Industrial",
      "Estate, Bombay Dyeing Compound,",
      "Twin Tower Lane, Prabhadevi,",
      "Mumbai 400025",
    ],
  },
  reports: {
    heading: "Reports & Resources",
    links: [
      {
        label: "Annual Reports",
        href: "/reports/annual-reports",
        external: false,
      },
      {
        label: "FCRA Reports",
        href: "/reports/fcra-reports",
        external: false,
      },
      {
        label: "Registrations",
        href: "/reports/registrations",
        external: false,
      },
    ] satisfies FooterLink[],
  },
  contact: {
    heading: "Contact Us",
    phone: {
      display: "+91 8104580799",
      href: "tel:+918104580799",
    },
    email: {
      display: "info@utmtsociety.org",
      href: "mailto:info@utmtsociety.org",
    },
  },
  social: {
    heading: "Connect With Us",
    links: [
      {
        label: "UTMT Society on Facebook",
        href: "https://www.facebook.com/utmtsociety",
        icon: "facebook",
      },
      {
        label: "UTMT Society on Instagram",
        href: "https://www.instagram.com/utmt.society/",
        icon: "instagram",
      },
      {
        label: "UTMT Society on LinkedIn",
        href: "https://www.linkedin.com/company/utmtsociety/",
        icon: "linkedin",
      },
      {
        label: "UTMT Society on X",
        href: "https://twitter.com/societyutmt",
        icon: "x",
      },
      {
        label: "UTMT Society on YouTube",
        href: "https://www.youtube.com/@utmtsociety3167",
        icon: "youtube",
      },
    ] satisfies SocialLink[],
  },
  closingTagline: "Healthy Bees. Thriving Communities.",
  legal: {
    copyright: "© UTMT Society. All rights reserved.",
    privacy: {
      label: "Privacy Policy",
      href: "https://www.utmtsociety.org/privacy-policy/",
      external: true,
    } satisfies FooterLink,
  },
};
