import type { StaticImageData } from "next/image";

import workingWithUtmtHero from "@/assets/images/blog/working-with-utmt-1.jpg";
import workingWithUtmtOrchard from "@/assets/images/blog/working-with-utmt-2.jpg";
import workingWithUtmtRiver from "@/assets/images/blog/working-with-utmt-3.jpg";
import atarSinghHero from "@/assets/images/blog/atar-singh-ji.jpg";
import beeCauseHero from "@/assets/images/blog/bee-cause.png";
import beeCauseCouple from "@/assets/images/blog/bee-cause-couple.jpg";
import workerBeeHero from "@/assets/images/blog/worker-bee.jpg";
import workerBeeComb from "@/assets/images/home/step-05-honeycomb.jpg";

export type BlogSection = {
  heading?: string;
  paragraphs: string[];
};

export type BlogArticle = {
  number: string;
  slug: string;
  dateLabel: string;
  datePublished: string;
  region: string;
  title: string;
  author: string;
  cohort: string;
  preview: string;
  lead: string;
  introNote: string;
  quote: string;
  sections: BlogSection[];
  image: {
    src: StaticImageData;
    alt: string;
    position?: string;
  };
  firstBlockImage?: {
    src: StaticImageData;
    alt: string;
    position?: string;
  };
  secondaryImage?: {
    src: StaticImageData;
    alt: string;
  };
  officialUrl: string;
};

export const blogPageContent = {
  eyebrow: "Our Blog",
  title: "Stories from the Field",
  subtitle:
    "Discover experiences, insights and stories from the people and communities behind our work with indigenous bees.",
  callout: {
    title: "Curious about the world of bees?",
    description: "Discover how indigenous bees are helping communities and nature thrive together.",
    ctaLabel: "Explore Our Work",
    ctaHref: "/#approach",
  },
};

export const blogArticles: BlogArticle[] = [
  {
    number: "01",
    slug: "working-with-utmt-society",
    dateLabel: "AUGUST 6TH, 2019",
    datePublished: "August 6, 2019",
    region: "FIELD STORIES · GUJARAT",
    title: "Working with UTMT Society",
    author: "Anushree",
    cohort: "India Fellow 2019",
    preview:
      "Today in such a fast increasing chaotic world, there is no dearth of issues and problems around us...",
    lead: "I joined UTMT Society in 2019 with a simple curiosity — to understand how beekeeping could create meaningful change in rural communities.",
    introNote:
      "What began as an interest in bees soon opened up a much larger world — of farmers, forests, and resilient communities. Over the next few months, I got to see how indigenous beekeeping connects livelihoods, biodiversity and people’s everyday lives in the most inspiring ways.",
    quote: "“the answer to your questions, lies on the other side of chaos.”",
    sections: [
      {
        paragraphs: [
          "I spent time with farmers who are at the heart of UTMT’s work. Their deep knowledge, quiet resilience and openness to new ideas showed me what grassroots change truly looks like.",
          "Living in the villages was a learning experience in itself. From long field visits and community meetings to sharing simple meals with families, these moments helped me see the bigger picture — how beekeeping can complement farming, diversify incomes and keep local ecosystems healthy.",
        ],
      },
      {
        paragraphs: [
          "As the days went by, I found myself slowing down, observing more and listening better. The landscape, the forests and the rivers here have a way of putting things in perspective and teaching you to be patient.",
          "This journey with UTMT Society has been more than just a fellowship. It has been a lesson in empathy, gratitude and the power of working alongside communities — and it continues to shape the way I think and work today.",
        ],
      },
    ],
    image: {
      src: workingWithUtmtHero,
      alt: "A traditional mud-walled village home in Gujarat adorned with a white Warli mural",
      position: "74% 42%",
    },
    firstBlockImage: {
      src: workingWithUtmtOrchard,
      alt: "A smiling young boy holding two fresh green mangoes beside crates under a mango tree in Gujarat",
      position: "50% 22%",
    },
    secondaryImage: {
      src: workingWithUtmtRiver,
      alt: "A quiet river winding through lush green forested hills in the project landscape",
    },
    officialUrl: "https://www.utmtsociety.org/working-with-utmt-society/",
  },
  {
    number: "02",
    slug: "a-day-spent-with-atar-singh-ji",
    dateLabel: "APRIL 5TH, 2019",
    datePublished: "April 5, 2019",
    region: "MAHARASHTRA",
    title: "A Day Spent with Atar Singh Ji",
    author: "Karan Sethi",
    cohort: "India Fellow 2018",
    preview:
      "Atar Singh Ji has chief involvement in the inception of UTMT Society with his extraordinary understanding in bee science...",
    lead: "With more than two decades of experience in bee science, Atar Singh ji helped establish UTMT Society and brought a remarkable depth of knowledge to a day of field visits.",
    introNote:
      "Along with Atar Singh ji, I and our technical head Tukaram ji visited trained beekeepers, seeking feedback on colony division during the growth season.",
    quote: "“It is very important to understand honey bees likes and dislikes being a master beekeeper.”",
    sections: [
      {
        heading: "In the field",
        paragraphs: [
          "At a farmer’s house, Atar Singh ji carefully inspected the comb frames, observing the colony’s growth and health. He shared his observations with patience and explained the science behind colony division in a simple and accessible way.",
        ],
      },
      {
        heading: "The value of observation",
        paragraphs: [
          "His approach was deeply practical. He encouraged us to look at beekeeping from the bees’ perspective, reminding us that understanding their behaviour, needs and seasonal cycles is essential to become a successful beekeeper.",
        ],
      },
      {
        heading: "Learning beyond theory",
        paragraphs: [
          "The day reinforced a simple but powerful lesson — practical experience and careful observation matter as much as theory. Spending time with experienced beekeepers like Atar Singh ji showed me how field knowledge builds confidence and leads to better beekeeping practices.",
        ],
      },
      {
        heading: "Passing on the knowledge",
        paragraphs: [
          "At the end of the day, we met at the Bee Resource Centre to discuss improvements to the project. Atar Singh ji spoke about the importance of passing beekeeping knowledge from one generation to the next, and encouraged us to work towards the conservation of all bee species.",
        ],
      },
    ],
    image: {
      src: atarSinghHero,
      alt: "Atar Singh ji demonstrating a wooden hive frame to UTMT team members and a farmer",
      position: "50% 18%",
    },
    officialUrl: "https://www.utmtsociety.org/a-day-spent-with-atar-singh-ji/",
  },
  {
    number: "03",
    slug: "bee-cause",
    dateLabel: "MARCH 29TH, 2019",
    datePublished: "March 29, 2019",
    region: "SOUTHERN GUJARAT",
    title: "Bee Cause",
    author: "Karan Sethi",
    cohort: "Cohort (2017–18)",
    preview:
      "Chintabhai Dhakalbhai Kakar, 55, lives with his wife Girjaben, 55. The couple has two sons and a daughter...",
    lead: "In Painkhed, southern Gujarat, Chintabhai Dhakalbhai Kakar and his wife Girjaben show how beekeeping can strengthen a family’s livelihood, improve farms and open new opportunities.",
    introNote:
      "The couple live in a small village in the uplands of the Western Ghats, where farming sustains everyday life but rarely brings enough cash income. After training with UTMT Society, Chintabhai began beekeeping and gradually turned it into an important support for the family’s future.",
    quote: "“bees are a blessing to us”",
    sections: [
      {
        heading: "Life in Painkhed",
        paragraphs: [
          "Chintabhai and Girjaben are subsistence farmers. Their village is small, remote and dependent on the monsoon. Like many families in the area, they were looking for a way to make farming more stable and productive.",
        ],
      },
      {
        heading: "A difficult beginning",
        paragraphs: [
          "When Chintabhai first started beekeeping, some neighbours doubted the practice and even damaged his bee boxes. But with proper training, persistence and family support, he continued and saw the benefits of pollination, honey and added income.",
        ],
      },
      {
        heading: "Working together",
        paragraphs: [
          "Girjaben plays a key role in managing the bees. She monitors and feeds the colonies when needed and has also learnt skills such as colony transfer and honey extraction. Together, the couple have grown their beekeeping work and seen a clear improvement in crop yields.",
        ],
      },
      {
        heading: "Looking ahead",
        paragraphs: [
          "Beekeeping has brought extra income and recognition to the family. Chintabhai now hopes to expand the number of bee boxes and pass the practice on, so that younger members of the family can build a more secure future closer to home.",
        ],
      },
    ],
    image: {
      src: beeCauseHero,
      alt: "Chintabhai Dhakalbhai Kakar, his wife Girjaben, and their granddaughters seated on their porch",
      position: "50% 24%",
    },
    secondaryImage: {
      src: beeCauseCouple,
      alt: "Chintabhai and Girjaben standing beside their UTMT bee box in Painkhed",
    },
    officialUrl: "https://www.utmtsociety.org/bee-cause/",
  },
  {
    number: "04",
    slug: "worker-bee-a-mentor",
    dateLabel: "MARCH 11TH, 2019",
    datePublished: "March 11, 2019",
    region: "MAHARASHTRA",
    title: "Worker Bee: A Mentor",
    author: "Karan Sethi",
    cohort: "Cohort (2017–18)",
    preview:
      "Never did I imagine that a flying insect can illuminate me on life lessons with its working capabilities...",
    lead: "Never did I imagine that a flying insect could illuminate me on life lessons through its working capabilities and ethics.",
    introNote:
      "The worker bee is the hardest-working member of the honeybee colony, an epitome of industriousness. Its remarkable life — defined by tireless work, discipline and selfless contribution — inspired me deeply and left me with powerful lessons for my own life.",
    quote: "“I take them as a mentor considering the scope of learning and unalterable ethics.”",
    sections: [
      {
        heading: "Inside the hive",
        paragraphs: [
          "A honeybee colony has three kinds of members — a queen, drones and worker bees.",
          "Worker bees are female but infertile, and as they age, they take up different responsibilities, beginning with house tasks inside the hive and later progressing to field tasks outside it. Their lives may be short, but their contribution to the colony is enormous.",
        ],
      },
      {
        heading: "A life of purpose",
        paragraphs: [
          "In the first three days, worker bees clean hive cells. From days 4 to 12, they nurse the larvae and tend to the queen.",
          "Between days 12 and 17, they build comb, fan the hive and handle nectar. From day 18 onward, they become scouts, foragers, guard bees, or continue with queen-related work inside the hive.",
          "Their organization, discipline and perfection are astonishing and inspiring.",
        ],
      },
    ],
    image: {
      src: workerBeeHero,
      alt: "Close-up of a golden natural honeycomb frame with glistening droplets of honey",
      position: "50% 45%",
    },
    firstBlockImage: {
      src: workerBeeHero,
      alt: "Close-up of golden honeycomb cells with glistening droplets of natural honey",
      position: "48% 58%",
    },
    secondaryImage: {
      src: workerBeeComb,
      alt: "Close-up of natural golden honeycomb cells inside a hive frame",
    },
    officialUrl: "https://www.utmtsociety.org/worker-bee-a-mentor/",
  },
];
