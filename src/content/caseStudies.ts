export type CaseStudySection =
  | {
      type: "farmStats";
      title: string;
      text: string;
      stats: { icon: string; value: string; label: string }[];
      chart: {
        title: string;
        unit: string;
        bars: { value: string; label: string }[];
      };
    }
  | {
      type: "farmIncome";
      title: string;
      text: string;
      income: {
        label: string;
        from: { value: string; period: string };
        to: { value: string; period: string };
      };
      image: { src: string; width: number; height: number; alt: string };
      lookingAhead?: { icon?: string; text: string };
    }
  | {
      type: "statsCard";
      title: string;
      text: string;
      stats: { icon: string; value: string; label: string }[];
      note?: { icon: string; text: string };
    }
  | {
      type: "iconList";
      title: string;
      text: string;
      items: { icon: string; label: string }[];
    }
  | {
      type: "statCards";
      title: string;
      text: string;
      cards: { icon: string; label: string; value: string; sub: string }[];
    }
  | {
      type: "compare";
      title: string;
      text: string;
      compare: {
        icon: string;
        label: string;
        from: { value: string; unit: string; note: string };
        to: { value: string; unit: string; note: string };
      };
      note?: { icon: string; text: string };
    };

export type CaseStudy = {
  id: string;
  state: string;
  title: string;
  summary: string;
  cardImage: { src: string; alt: string };
  hero: { src: string; width: number; height: number; focus: string; alt: string };
  meta: { icon: string; text: string }[];
  headline: string;
  intro: string;
  highlights: { icon: string; title: string; text: string }[];
  quote: { text: string; by?: string };
  sections: CaseStudySection[];
  lookingAhead: { style: "plain" | "pill"; icon?: string; text: string } | null;
  footer: { name: string; sub: string };
};

const IMG = "/images/case-studies/";

export const caseStudies: CaseStudy[] = [
  {
    id: "cs-01",
    state: "Maharashtra",
    title: "Bhaskar Jiva Rajad",
    summary: "A traditional farmer who helped bring beekeeping to Vassa.",
    cardImage: {
      src: `${IMG}cs-01/card-portrait.jpg`,
      alt: "Bhaskar Jiva Rajad holding a plate of honeycomb, with two children beside him",
    },
    hero: {
      src: `${IMG}cs-01/hero.jpg`,
      width: 998,
      height: 370,
      focus: "56% 30%",
      alt: "Bhaskar Jiva Rajad holding a plate of honeycomb on his farm, with two children beside him",
    },
    meta: [
      { icon: "person", text: "Age: 71" },
      { icon: "pin", text: "Patilpada, Vassa Village, Talasari Block" },
      { icon: "calendar", text: "Bees for Poverty Reduction (BPR) Programme" },
    ],
    headline: "A traditional farmer who helped bring beekeeping to Vassa.",
    intro:
      "Bhaskar Jiva Rajad, 71, is a farmer from Vassa village, Maharashtra. He joined UTMT Society’s BPR Programme and became the first farmer in the village to take it up.",
    highlights: [
      { icon: "pair", title: "First to join", text: "Enrolled after a village awareness session." },
      { icon: "hive", title: "5 bee boxes", text: "Five filled boxes on his farm." },
      { icon: "group", title: "Village impact", text: "Encouraged other farmers; eight now practise beekeeping in Vassa." },
    ],
    quote: {
      text: "During these 70 years of my life I have grown up hunting bee colonies for honey. Now, having understood the significance of honeybees, I wish someone would have intervened earlier in my life. We could have saved a number of colonies.",
      by: "Bhaskar Jiva Rajad",
    },
    sections: [
      {
        type: "farmStats",
        title: "On the Farm",
        text: "Four harvests produced 5 kg of honey. He observed improved pollination and stronger crop yields.",
        stats: [
          { icon: "jar", value: "5 kg", label: "honey harvested" },
          { icon: "coconut", value: "800", label: "coconuts this season" },
          { icon: "coconutHalf", value: "500", label: "average coconuts previously" },
          { icon: "guava", value: "+15%", label: "guava production" },
        ],
        chart: {
          title: "Coconut Production",
          unit: "(units)",
          bars: [
            { value: "500", label: "Previously (average)" },
            { value: "800", label: "This season" },
          ],
        },
      },
    ],
    lookingAhead: { style: "plain", text: "Bhaskar’s initiative encouraged eight farmers in Vassa to take up beekeeping." },
    footer: { name: "Bhaskar Jiva Rajad", sub: "BPR Programme, Vassa" },
  },
  {
    id: "cs-02",
    state: "Madhya Pradesh",
    title: "Kavita Yaduvanshi",
    summary: "A pioneer woman beekeeper from Umradi, Chhindwara.",
    cardImage: {
      src: `${IMG}cs-02/card-portrait.jpg`,
      alt: "Kavita Yaduvanshi smiling beside her bee boxes",
    },
    hero: {
      src: `${IMG}cs-02/hero.jpg`,
      width: 992,
      height: 350,
      focus: "48% 25%",
      alt: "Kavita Yaduvanshi in a red sari standing beside her white bee boxes under a green shade net",
    },
    meta: [
      { icon: "person", text: "28 years" },
      { icon: "pin", text: "Umradi Village, Jamai Block" },
      { icon: "calendar", text: "BPR Programme" },
    ],
    headline: "A pioneer woman beekeeper from Umradi, Chhindwara.",
    intro:
      "Kavita, 28, is a beekeeper from Umradi village. She joined UTMT’s training in 2017 after a live demo sparked her interest in beekeeping.",
    highlights: [
      { icon: "bee", title: "Her Journey", text: "Started with one bee box in 2017, faced early setbacks but kept going." },
      { icon: "hive", title: "Today", text: "Now manages three bee boxes through colony division." },
      { icon: "leaf", title: "Impact", text: "Sees better yield and quality in vegetables after beekeeping." },
    ],
    quote: { text: "Beekeeping has given me confidence and an opportunity to improve my farm." },
    sections: [
      {
        type: "farmIncome",
        title: "On the Farm",
        text: "Grows Bottle Gourd, Lady Fingers, Tomatoes, Potatoes, Bitter Gourd, Mustard, Sesame and Green Peas.",
        income: {
          label: "Income from crops",
          from: { value: "₹15,070", period: "(2017–18)" },
          to: { value: "₹15,057", period: "(2018–19)" },
        },
        image: {
          src: `${IMG}cs-02/farm.jpg`,
          width: 354,
          height: 292,
          alt: "Bottle gourds hanging from a leafy vine trellis",
        },
        lookingAhead: { icon: "sprout", text: "Plans to add more bee boxes and continue beekeeping as a steady income." },
      },
    ],
    lookingAhead: null,
    footer: { name: "Kavita Yaduvanshi", sub: "BPR Programme, Umradi" },
  },
  {
    id: "cs-03",
    state: "Gujarat",
    title: "Madhubhai Bhoya",
    summary: "A beekeeper whose experiments revealed the power of pollination.",
    cardImage: {
      src: `${IMG}cs-03/card-portrait.jpg`,
      alt: "Madhubhai Bhoya demonstrating a bee frame to a group of farmers",
    },
    hero: {
      src: `${IMG}cs-03/hero.jpg`,
      width: 985,
      height: 340,
      focus: "40% 25%",
      alt: "Madhubhai Bhoya in a white hat showing a bee frame to farmers gathered around him",
    },
    meta: [
      { icon: "person", text: "43 years" },
      { icon: "pin", text: "Tutarkhed, Valsad" },
      { icon: "calendar", text: "BPR Programme" },
    ],
    headline: "A beekeeper whose experiments revealed the power of pollination.",
    intro:
      "Madhubhai, 43, is a Technical Assistant with Under the Mango Tree Society, living in Tutarkhed, Valsad. He owns three acres of farmland.",
    highlights: [
      { icon: "mango", title: "2012", text: "His mango orchard produced fruit, while others failed." },
      { icon: "hive", title: "10 bee boxes", text: "Used for a sesame pollination experiment." },
      { icon: "seeds", title: "135 kg sesame", text: "Harvested in the 2013–14 trial." },
    ],
    quote: {
      text: "I am devoted to beekeeping for the rest of my life. Beekeeping has given me a direction in life and financial stability.",
      by: "Madhubhai Bhoya",
    },
    sections: [
      {
        type: "statsCard",
        title: "The Sesame Experiment",
        text: "In 2013–14, he sowed 1 kg of sesame on one acre with ten bee boxes and no pesticides, harvesting 135 kg.",
        stats: [
          { icon: "jar", value: "95 kg", label: "honey harvested" },
          { icon: "coins", value: "₹280/kg", label: "sold to UTMT" },
          { icon: "seeds", value: "100 kg", label: "sesame sold (at ₹80/kg)" },
          { icon: "bag", value: "35 kg", label: "kept for family use" },
        ],
        note: { icon: "info", text: "He used the sesame income to buy an electric motor." },
      },
    ],
    lookingAhead: {
      style: "plain",
      text: "Madhubhai plans to add more bee boxes, earn from selling bee colonies, and continue beekeeping for life.",
    },
    footer: { name: "Madhubhai Bhoya", sub: "BPR Programme, Gujarat" },
  },
  {
    id: "cs-04",
    state: "Maharashtra",
    title: "Sangeeta Bahiram",
    summary: "From struggle to stability through beekeeping.",
    cardImage: {
      src: `${IMG}cs-04/card-portrait.jpg`,
      alt: "Sangeeta Bahiram holding up a honeycomb frame above a bee box",
    },
    hero: {
      src: `${IMG}cs-04/hero.jpg`,
      width: 993,
      height: 354,
      focus: "78% 30%",
      alt: "Sangeeta Bahiram holding a honeycomb frame outside her home, with a bee box at her feet",
    },
    meta: [
      { icon: "person", text: "30 years" },
      { icon: "pin", text: "Varpada, Dhule" },
      { icon: "calendar", text: "Beekeeper" },
    ],
    headline: "From struggle to stability through beekeeping.",
    intro:
      "Sangeeta Bahiram, 30, lives in Varpada, Dhule, with her husband, three children and in-laws. Her family depends on 1.5 acres of land, with an annual income of around ₹20,000.",
    highlights: [
      { icon: "cap", title: "Trained in 2014", text: "Attended a two-day beekeeping training." },
      { icon: "bee", title: "Early setback", text: "Lost two colonies, but didn’t give up." },
      { icon: "hive", title: "Today", text: "Manages bee boxes and sees better yields and income." },
    ],
    quote: {
      text: "Beekeeping has given me multiple benefits — income from honey and colonies, and higher crop yields due to better pollination.",
    },
    sections: [
      {
        type: "iconList",
        title: "Impact",
        text: "Earns from honey and colonies, and gets higher yields of crops due to better pollination.",
        items: [
          { icon: "coins", label: "Income from honey & colonies" },
          { icon: "sprout", label: "Higher crop yields" },
          { icon: "leaf", label: "Bee flora support from UTMT" },
        ],
      },
    ],
    lookingAhead: {
      style: "pill",
      icon: "sprout",
      text: "Plans to continue beekeeping, expand bee flora (like drumsticks and vegetables) and increase her family’s income.",
    },
    footer: { name: "Sangeeta Bahiram", sub: "Beekeeper, Varpada" },
  },
  {
    id: "cs-05",
    state: "Gujarat",
    title: "Deshmukh Sarojben",
    summary: "A woman Master Trainer empowering farmers through beekeeping.",
    cardImage: {
      src: `${IMG}cs-05/card-portrait.jpg`,
      alt: "Deshmukh Sarojben and her husband standing in their maize field",
    },
    hero: {
      src: `${IMG}cs-05/hero.jpg`,
      width: 992,
      height: 358,
      focus: "60% 30%",
      alt: "Deshmukh Sarojben and her husband standing among tall maize plants on their land",
    },
    meta: [
      { icon: "person", text: "28 years" },
      { icon: "pin", text: "Supdahad, Dang" },
      { icon: "cap", text: "Up to 9th grade" },
      { icon: "calendar", text: "Master Trainer" },
    ],
    headline: "A woman Master Trainer empowering farmers through beekeeping.",
    intro:
      "Deshmukh Sarojben, 28, lives in Supdahad, Dang with her husband and two children. The family owns 3 hectares of rain-fed land, with an annual income of around ₹12,000.",
    highlights: [
      { icon: "cap", title: "The Beginning", text: "Trained in beekeeping in 2014, initially unsure but quickly gained confidence." },
      { icon: "group", title: "Master Trainer", text: "Completed advanced training and now supports 13 farmers in her village." },
      { icon: "hive", title: "Today", text: "Manages three filled bee boxes and continues to guide other farmers." },
    ],
    quote: {
      text: "Beekeeping has chased away my anguish of my future. It has given me new opportunities and confidence.",
      by: "Deshmukh Sarojben",
    },
    sections: [
      {
        type: "statCards",
        title: "The Impact",
        text: "Noted a major improvement in the yield and quality of mango, cashew and custard-apple, with higher income from sales.",
        cards: [
          { icon: "cashew", label: "Cashew income", value: "₹7,000", sub: "(earlier ₹3,000)" },
          { icon: "mango", label: "Mango income", value: "₹10,000", sub: "(earlier ₹4,000)" },
          { icon: "jar", label: "Honey sold", value: "8 kg", sub: "@ ₹700/kg" },
        ],
      },
    ],
    lookingAhead: {
      style: "pill",
      icon: "sprout",
      text: "Plans to continue beekeeping and expand livelihood opportunities for her family and other farmers.",
    },
    footer: { name: "Deshmukh Sarojben", sub: "Master Trainer, Supdahad" },
  },
  {
    id: "cs-06",
    state: "Madhya Pradesh",
    title: "Tulsiram",
    summary: "A small farmer seeing big changes with beekeeping.",
    cardImage: {
      src: `${IMG}cs-06/card-portrait.jpg`,
      alt: "Tulsiram standing beside his bee box under a thatched shelter",
    },
    hero: {
      src: `${IMG}cs-06/hero.jpg`,
      width: 992,
      height: 357,
      focus: "52% 30%",
      alt: "Tulsiram standing in his wadi beside a covered bee box under a shelter of branches",
    },
    meta: [
      { icon: "person", text: "Small farmer" },
      { icon: "pin", text: "Umradi Village, Jamai Block" },
      { icon: "calendar", text: "Beekeeper (1 bee box)" },
    ],
    headline: "A small farmer seeing big changes with beekeeping.",
    intro:
      "Tulsiram lives in Umradi village with his wife and two children. He owns 3 acres of land and keeps one bee box in his wadi.",
    highlights: [
      { icon: "bee", title: "The Beginning", text: "Didn’t know bees could be kept in a box." },
      { icon: "sprout", title: "The Change", text: "Now confident and sees better crop yield and quality." },
      { icon: "coins", title: "The Result", text: "Sells surplus produce earning ₹200–250 daily." },
    ],
    quote: {
      text: "The additional income has helped me save for my family and my children’s better education.",
    },
    sections: [
      {
        type: "compare",
        title: "Impact on Crops",
        text: "Noticed a significant rise in quantity and quality of his produce without using fertilizers.",
        compare: {
          icon: "pea",
          label: "Green pea (Batana) yield",
          from: { value: "0.5", unit: "quintal", note: "(before)" },
          to: { value: "3", unit: "quintals", note: "(now)" },
        },
        note: {
          icon: "pumpkin",
          text: "Also sees more bee activity on pumpkin and sponge gourd, with better fruits and flowers.",
        },
      },
    ],
    lookingAhead: {
      style: "plain",
      text: "Plans to continue beekeeping, save more, and invest in his children’s education.",
    },
    footer: { name: "Tulsiram", sub: "Beekeeper, Umradi" },
  },
];
