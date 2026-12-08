export type ProgrammeImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  place?: { left: number; top: number };
};

export type ProgrammeStory = {
  label: string;
  title: string;
  byline: string;
  image: { src: string; alt: string; focus: string };
  highlights: { icon: string; text: string }[];
  columns: { title: string; text: string[] }[];
  quote: { lead: string; text: string; by: string };
  journey: { title: string; text: string };
  closing: { title: string; crops: string[]; text: string[] };
};

export type ProgrammeState = {
  id: "maharashtra" | "gujarat" | "madhya-pradesh";
  label: string;
  hero: {
    eyebrow: string;
    title: string;
    text: string;
    cta: { label: string; href: string };
    image: ProgrammeImage;
  };
  initiatives: {
    title: string;
    items: { icon: string; label: string }[];
  };
  featured: {
    title: string;
    images: ProgrammeImage[];
    dots: {
      honey: { left: number; top: number };
      leaf: { left: number; top: number };
    };
    items: {
      title: string;
      text: string;
      link: { label: string; href: string };
    }[];
  };
  impactBanner?: {
    eyebrow?: string;
    title: string;
    text: string;
    image: ProgrammeImage;
    points: { icon: string; label: string }[];
  };
  impactStory?: {
    eyebrow: string;
    title: string;
    text: string;
    linkLabel: string;
    story: ProgrammeStory;
    image: ProgrammeImage;
    impact: {
      title: string;
      items: { icon: string; label: string }[];
    };
  };
  highlights: {
    title: string;
    items: { icon: string; label: string }[];
  };
};

const IMG = "/images/programmes/";

export const programmeStates: ProgrammeState[] = [
  {
    id: "maharashtra",
    label: "Maharashtra",
    hero: {
      eyebrow: "Beekeeping livelihoods, stronger communities",
      title: "Empowering rural communities through sustainable beekeeping",
      text: "Uplift rural livelihoods in India through beekeeping, promote biodiversity, and build a greener, healthier planet.",
      cta: { label: "Support Our Mission", href: "/donate-now" },
      image: {
        src: `${IMG}maharashtra/hero-maharashtra-map.png`,
        alt: "A honey bee feeding on white flowers, framed in the shape of the map of Maharashtra",
        width: 420,
        height: 314,
      },
    },
    initiatives: {
      title: "Programme Highlights",
      items: [
        { icon: "people", label: "400+ Beekeepers" },
        { icon: "woman", label: "Women Beekeepers" },
        { icon: "cap", label: "Master Trainers (MTs)" },
        { icon: "people", label: "Self-Help Groups (SHGs)" },
        { icon: "house", label: "Village Resource Centres" },
      ],
    },
    featured: {
      title: "Key Programme Initiatives",
      images: [
        {
          src: `${IMG}maharashtra/hex-women-large.png`,
          alt: "Women beekeepers smiling as they tend a kitchen garden together",
          width: 261,
          height: 217,
          place: { left: 0, top: 5.7 },
        },
        {
          src: `${IMG}maharashtra/hex-women-small.png`,
          alt: "",
          width: 154,
          height: 109,
          place: { left: 60.6, top: 0 },
        },
      ],
      dots: { honey: { left: 4.6, top: 5 }, leaf: { left: 64.1, top: 75.3 } },
      items: [
        {
          title: "Women in Beekeeping",
          text: "Empowering rural women to drive livelihoods for families and communities.",
          link: { label: "Read more", href: "/case-studies#story/cs-04" },
        },
        {
          title: "Kitchen Gardens – Grey Water – Bees",
          text: "A holistic approach to sustaining gardening, water reuse and beekeeping for healthier households.",
          link: { label: "Read more", href: "/case-studies#story/cs-01" },
        },
      ],
    },
    impactBanner: {
      title: "Bee = Coexist:",
      text: "Conservation + A Healthier Planet",
      image: {
        src: `${IMG}maharashtra/impact-honeycomb-bee.png`,
        alt: "A bee resting on golden honeycomb",
        width: 145,
        height: 134,
      },
      points: [
        { icon: "sprout", label: "Conserve Biodiversity" },
        { icon: "seedling", label: "Enhance Sustainable Livelihoods" },
        { icon: "globe", label: "Build a Healthier Future" },
      ],
    },
    highlights: {
      title: "Impact highlights",
      items: [
        { icon: "sprout", label: "Increased Biodiversity and Pollination" },
        { icon: "chart", label: "Additional Income for Rural Families" },
        { icon: "people", label: "Community Resilience" },
      ],
    },
  },
  {
    id: "gujarat",
    label: "Gujarat",
    hero: {
      eyebrow: "Sustainable communities, greener tomorrows",
      title: "Promoting sustainable beekeeping and improving farmers’ livelihoods",
      text: "The Green Society Foundation (GSF) helps farmers generate sustainable beekeeping, creating additional income opportunities, improving biodiversity, and leading to healthier ecosystems.",
      cta: { label: "Explore Our Programmes", href: "#initiatives" },
      image: {
        src: `${IMG}gujarat/hero-gujarat-map.png`,
        alt: "A honey bee feeding on white flowers, framed in the shape of the map of Gujarat",
        width: 444,
        height: 328,
      },
    },
    initiatives: {
      title: "Key Programme Initiatives",
      items: [
        { icon: "bee", label: "Bee Conservation Awareness" },
        { icon: "house", label: "Bee Keeping Training Centres" },
        { icon: "sprout", label: "Local Farmer Training" },
        { icon: "tools", label: "Capacity Building" },
        { icon: "people", label: "Women in Beekeeping" },
      ],
    },
    featured: {
      title: "Key Programme Initiatives",
      images: [
        {
          src: `${IMG}gujarat/hex-bee-large.png`,
          alt: "Close-up of an indigenous bee resting on a mound of soil",
          width: 262,
          height: 214,
          place: { left: 2.5, top: 6 },
        },
        {
          src: `${IMG}gujarat/hex-bee-small.png`,
          alt: "",
          width: 155,
          height: 129,
          place: { left: 60, top: 0 },
        },
      ],
      dots: { honey: { left: 4.4, top: 7.4 }, leaf: { left: 66.3, top: 72.4 } },
      items: [
        {
          title: "Women in Beekeeping",
          text: "Empowering rural women in beekeeping for sustainable independence.",
          link: { label: "Read more", href: "/case-studies#story/cs-05" },
        },
        {
          title: "Kitchen Gardens – Grey Water – Bees",
          text: "A holistic approach combining gardening, water reuse and beekeeping for healthier households.",
          link: { label: "Read more", href: "/case-studies#story/cs-03" },
        },
      ],
    },
    impactBanner: {
      eyebrow: "Our Impact",
      title: "Beekeeping – Saving the Soil!",
      text: "A small step for bees, a big leap for a greener planet.",
      image: {
        src: `${IMG}gujarat/impact-farmer.png`,
        alt: "A smiling farmer holding up a honeycomb frame",
        width: 188,
        height: 158,
      },
      points: [
        { icon: "bee", label: "Support Biodiversity" },
        { icon: "sprout", label: "Increase Sustainable Livelihoods" },
        { icon: "house", label: "Build a Greener Future" },
      ],
    },
    highlights: {
      title: "Impact highlights",
      items: [
        { icon: "sprout", label: "Increased Biodiversity and Pollination" },
        { icon: "chart", label: "Additional Income for Rural Families" },
        { icon: "people", label: "Community Resilience" },
      ],
    },
  },
  {
    id: "madhya-pradesh",
    label: "Madhya Pradesh",
    hero: {
      eyebrow: "Bees for Poverty Reduction (BPR)",
      title: "Promoting indigenous beekeeping and strengthening rural livelihoods",
      text: "UTMF Society’s work in Madhya Pradesh since 2015 to promote indigenous bee species, including *Apis cerana indica* and Trigona, to support rural livelihoods.",
      cta: { label: "Explore the Programmes", href: "#initiatives" },
      image: {
        src: `${IMG}madhya-pradesh/hero-madhya-pradesh-map.png`,
        alt: "A honey bee feeding on white flowers, framed in the shape of the map of Madhya Pradesh",
        width: 475,
        height: 332,
      },
    },
    initiatives: {
      title: "Programme Highlights",
      items: [
        { icon: "people", label: "Tribal Beekeepers" },
        { icon: "hexagons", label: "Trigona Beekeeping" },
        { icon: "house", label: "Beekeeping Resource Centres" },
        { icon: "trainer", label: "Farmer Training" },
        { icon: "people", label: "Women in Beekeeping" },
      ],
    },
    featured: {
      title: "Key Programme Initiatives",
      images: [
        {
          src: `${IMG}madhya-pradesh/hex-trigona-large.png`,
          alt: "Close-up of an indigenous bee resting on a mound of soil",
          width: 243,
          height: 214,
          place: { left: 0, top: 6.5 },
        },
        {
          src: `${IMG}madhya-pradesh/hex-trigona-small.png`,
          alt: "",
          width: 145,
          height: 123,
          place: { left: 56.4, top: 0 },
        },
      ],
      dots: { honey: { left: 0.8, top: 6.6 }, leaf: { left: 60, top: 70.2 } },
      items: [
        {
          title: "Promoting Trigona Beekeeping",
          text: "Research, preparation and multiplication of indigenous Trigona bees in Madhya Pradesh.",
          link: { label: "Read more", href: "/case-studies#story/cs-06" },
        },
        {
          title: "Beekeeping Resource Centre (BRC)",
          text: "A central hub in Jabalpur, Madhya Pradesh, for training, awareness and knowledge sharing.",
          link: { label: "Read more", href: "/case-studies#story/cs-02" },
        },
      ],
    },
    impactStory: {
      eyebrow: "Impact Story",
      title: "From Fear of Bees to Becoming a Beekeeper",
      text: "A woman with a traditional fear for bees, now a beekeeper with unwavering will for her farms.",
      linkLabel: "Read Her Story",
      story: {
        label: "Impact Story",
        title: "From Fear of Bees to Becoming a Beekeeper",
        byline: "Kavita · Umradi village, Jamai block",
        image: {
          src: "/images/case-studies/cs-02/hero.jpg",
          alt: "Kavita standing beside her bee boxes under a green shade net",
          focus: "47% 22%",
        },
        highlights: [
          { icon: "woman", text: "First woman beekeeper in her block" },
          { icon: "hive", text: "Three bee boxes" },
          { icon: "sprout", text: "Improved crop quality and quantity" },
        ],
        columns: [
          {
            title: "From Fear to Confidence",
            text: [
              "Kavita, a 28-year-old beekeeper from Umradi village in Jamai block, is the first woman to take up beekeeping in the block. She lives with her husband, three children and extended family.",
              "Before UTMT Society’s awareness programme in 2017, she knew little about beekeeping. Watching Sanju, a local master trainer, handle bees inspired her to attend the training.",
            ],
          },
          {
            title: "Overcoming Fear",
            text: [
              "As a child, Kavita was once stung by bees while honey hunting, leaving her with a deep fear of them.",
              "Today, she is happy to have overcome that fear and understands that bees sting only when threatened.",
            ],
          },
        ],
        quote: {
          lead: "When asked if she feels completely confident around bees, she laughs:",
          text: "I have a bee veil to protect myself if I ever feel scared.",
          by: "Kavita",
        },
        journey: {
          title: "Her Beekeeping Journey",
          text: "Within months of placing her first bee box in 2017, Kavita successfully added two more through colony division. Today, she owns *three bee boxes*.",
        },
        closing: {
          title: "The Impact on Her Farm",
          crops: ["Bottle gourd", "Ladies’ finger", "Tomatoes", "Potatoes", "Bitter gourd", "Mustard", "Sesame", "Green peas"],
          text: [
            "Her farm grows bottle gourd, ladies’ finger, tomatoes, potatoes, bitter gourd, mustard, sesame and green peas.",
            "Beekeeping has improved both the quality and quantity of her crops. In 2017–18 and 2018–19, her family earned approximately *₹15,000 annually* from crop sales. Increased self-consumption has also improved household nutrition.",
          ],
        },
      },
      image: {
        src: `${IMG}madhya-pradesh/story-woman-beekeeper.png`,
        alt: "A smiling woman beekeeper standing beside her wooden beehive",
        width: 209,
        height: 176,
      },
      impact: {
        title: "The Impact",
        items: [
          { icon: "bee", label: "Overcoming Fear" },
          { icon: "hive", label: "Saving Bee Colonies" },
          { icon: "plantHand", label: "Increase Crop Production" },
          { icon: "house", label: "Additional Income for Households" },
        ],
      },
    },
    highlights: {
      title: "Impact highlights",
      items: [
        { icon: "sprout", label: "Overcoming Fear & Saving Bee Colonies" },
        { icon: "chart", label: "Increased Crop Production" },
        { icon: "people", label: "Additional Income for Households" },
      ],
    },
  },
];
