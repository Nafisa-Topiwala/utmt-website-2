import type { StaticImageData } from "next/image";
import type { IconName } from "@/components/icons/Icon";

// Source: utmtsociety.org homepage slider (assets-source/official-site/slider-2.jpg, 1920×1080)
import heroImage from "@/assets/images/home/hero-honeycomb-training.jpg";
// Purpose: honeybee on a white flower (original: public/images/purpose/bee-white-flower-original.png,
// 1672×941). Frame = crop at the brand silhouette's 698:384 ratio. Wing = forewing cut from the same
// photo with the green bokeh unmixed out, so outside the frame it is a true translucent wing.
import purposeImage from "@/assets/images/home/purpose-bee-white-flower.jpg";
import purposeWing from "@/assets/images/home/purpose-bee-white-flower-wing.png";
import step01 from "@/assets/images/home/step-01-beekeeper.jpg";
import step02 from "@/assets/images/home/step-02-community.jpg";
import step03 from "@/assets/images/home/step-03-training.jpg";
import step04 from "@/assets/images/home/step-04-biodiversity.jpg";
import step05 from "@/assets/images/home/step-05-honeycomb.jpg";
import step06 from "@/assets/images/home/step-06-farmer.jpg";

/* --------------------------------------------------------------------------
   Homepage content. Copy follows the approved landing page reference
   (Images of our website/Landing page.jpg). Images come from the UTMT
   folders in the workspace; originals are untouched — processed copies
   live in src/assets/images/home.
   -------------------------------------------------------------------------- */

export type ContentImage = {
  src: StaticImageData;
  alt: string;
  /** Focal point (CSS position) — used for object-position and as the zoom origin */
  position?: string;
  /** Optional reframing inside the silhouette (e.g. 1.1 = 10% tighter crop around `position`) */
  zoom?: number;
};

/**
 * A transparent cutout cropped from the same photo as its ShapeImage, shown only
 * where it extends beyond the silhouette. `box` is its position/size as
 * percentages of the silhouette frame (may be negative / exceed 100%).
 */
export type ShapeBreakout = {
  src: StaticImageData;
  box: { left: number; top: number; width: number; height: number };
  /** Responsive sizes hint for the cutout (it is only a fraction of the frame) */
  sizes: string;
  /** Delay (ms) before the cutout fades in after the frame reveals */
  revealDelay?: number;
};

export const hero = {
  eyebrow: "Under the Mango Tree Society",
  title: { before: "Together for a", emphasis: "sweeter", after: "tomorrow." },
  lead: "Supporting people, nature and communities — one hive at a time.",
  cta: { label: "Explore Our Work", href: "#approach" },
  scrollLabel: "Scroll to explore",
  image: {
    src: heroImage,
    alt: "A woman beekeeper in a protective veil fixing golden honeycomb into a hive frame with a UTMT trainer",
    position: "38% 22%",
  } satisfies ContentImage,
};

export const purpose = {
  eyebrow: "Our Purpose",
  title: { before: "Growing Livelihoods,", emphasis: "One Bee", after: "at a Time." },
  body: "We work with indigenous bees to strengthen rural communities, support sustainable agriculture, and protect biodiversity.",
  image: {
    src: purposeImage,
    alt: "A honey bee feeding on a small white flower, its wings raised against a soft green meadow",
  } satisfies ContentImage,
  /** Forewing cutout — % of the frame; extends past the top-right corner of the silhouette. */
  breakout: {
    src: purposeWing,
    box: { left: 76.2712, top: -13.5635, width: 29.1525, height: 32.0592 },
    sizes: "(max-width: 900px) 30vw, 180px",
  } satisfies ShapeBreakout,
};

export type ApproachStep = {
  number: string;
  title: string;
  description: string;
  icon: IconName;
  /** Which side of the journey lane the photo sits on (alternates). */
  imageSide: "left" | "right";
  image: ContentImage;
};

export const approach = {
  eyebrow: "Our Approach",
  title: ["Growing", "Together,", "Naturally."],
  body: "A connected approach that supports people, pollinators and the planet — one step at a time.",
  steps: [
    {
      number: "01",
      title: "Local Beekeepers",
      description:
        "Equipping rural farmers with practical beekeeping skills and ongoing support. Helping them build sustainable livelihoods through the power of indigenous bees.",
      icon: "people",
      imageSide: "left",
      image: {
        src: step01,
        alt: "A smiling woman beekeeper holding up a wooden hive frame",
        position: "58% 52%",
        zoom: 1.12,
      },
    },
    {
      number: "02",
      title: "Community Impact",
      description:
        "Creating opportunities for rural families to earn additional incomes, strengthen their independence and build a more resilient future together.",
      icon: "community",
      imageSide: "right",
      image: {
        src: step02,
        alt: "A rural family sitting together on the step outside their home",
        position: "60% 70%",
        zoom: 1.06,
      },
    },
    {
      number: "03",
      title: "Education & Awareness",
      description:
        "Sharing knowledge about indigenous bees, pollination and sustainable farming. Empowering communities to become active protectors of their natural environment.",
      icon: "book",
      imageSide: "left",
      image: {
        src: step03,
        alt: "A UTMT trainer demonstrating a hive frame to two farmers",
        position: "55% 40%",
      },
    },
    {
      number: "04",
      title: "Biodiversity",
      description:
        "Protecting native pollinators and encouraging bee-friendly agricultural practices that help restore the delicate balance between farming and nature.",
      icon: "sprout",
      imageSide: "right",
      image: {
        src: step04,
        alt: "A bee foraging among bright yellow mustard flowers",
        position: "42% 45%",
        zoom: 1.06,
      },
    },
    {
      number: "05",
      title: "Pure, Natural Honey",
      description:
        "Encouraging responsible honey harvesting from indigenous bees, creating additional livelihood opportunities while respecting the natural ecosystems that sustain them.",
      icon: "honeycomb",
      imageSide: "left",
      image: {
        src: step05,
        alt: "A frame of fresh honeycomb lifted from a hive",
        position: "47% 52%",
        zoom: 1.1,
      },
    },
    {
      number: "06",
      title: "A Healthier Planet",
      description:
        "Nurturing a future where thriving pollinators, resilient farming communities and healthy ecosystems grow together, benefiting generations to come.",
      icon: "globe",
      imageSide: "right",
      image: {
        src: step06,
        alt: "A smiling farmer holding a hive frame of honeycomb under a tree",
        position: "74% 40%",
        zoom: 1.08,
      },
    },
  ] satisfies ApproachStep[],
};
