export type CaseStudyMilestone = {
  label: string;
  title: string;
  highlight?: boolean;
  paragraphs: string[];
  statFeature?: {
    value: string;
    label: string;
  };
  statsStrip?: {
    label: string;
    value: string;
  }[];
  paragraphsAfter?: string[];
  quote?: string;
  photo?: {
    src: string;
    alt: string;
    caption?: string;
  };
};

export type CaseStudyStory = {
  id: string;
  lead: string;
  introParagraph: string;
  journeyHeadingPrefix: string;
  journeyHeadingEm: string;
  milestones: CaseStudyMilestone[];
  closingQuote?: {
    text: string;
    by: string;
  };
};

export const caseStudyStories: Record<string, CaseStudyStory> = {
  "cs-01": {
    id: "cs-01",
    lead: "“A traditional farmer who helped bring beekeeping to Vassa.”",
    introParagraph:
      "Bhaskar Jiva Rajad, 71, is a farmer from Patilpada hamlet in Vassa Village, Talasari Block, Maharashtra. He has a family of 5 members and his major source of income is through agriculture. As he learned farming from his ancestors, he has a good knowledge of agriculture and engages in traditional farming. He also owns a provision store selling daily utilities that is run by his son.",
    journeyHeadingPrefix: "His journey with ",
    journeyHeadingEm: "beekeeping.",
    milestones: [
      {
        label: "Milestone 01 — The Beginning",
        title: "A village pioneer steps forward",
        paragraphs: [
          "When UTMT Society was looking to start the Bees for Poverty Reduction (BPR) Programme in Vassa over a year earlier, local farmers referred Bhaskarji as an active person taking initiative in every village activity. The UTMT team approached him with the concept of beekeeping.",
          "Following the awareness session, Bhaskarji became the first person in Vassa to enrol in the BPR Programme. He encouraged other farmers to join as well, and today eight farmers are practising beekeeping in Vassa.",
        ],
        quote:
          "“During these 70 years of my life I have grown up hunting bee colonies for honey; now having understood the significance of honeybees I wish someone would have intervened earlier in my life. We could have saved a number of colonies.”",
      },
      {
        label: "Milestone 02 — On the Farm",
        title: "Honey harvests and pollination impact",
        highlight: true,
        paragraphs: [
          "Bhaskarji has 5 filled bee-boxes placed on his farm. Since starting beekeeping, he has extracted honey 4 times amounting to 5 kg—selling 2 kg of honey for ₹300 and 1 kg of honey for ₹800.",
        ],
        statsStrip: [
          { label: "Filled bee-boxes", value: "5" },
          { label: "Honey across 4 harvests", value: "5 kg" },
          { label: "Coconuts (vs 500 avg.)", value: "800" },
          { label: "Guava production", value: "+15%" },
        ],
        paragraphsAfter: [
          "Apart from extracting honey, he witnessed the pollination impact of bees across his farm. This season he harvested approximately 800 coconuts—his highest production to date, compared with an average of 500 coconuts in previous years—alongside a 15% increase in guava production and improved vegetable harvests near the bee-boxes.",
        ],
      },
    ],
  },

  "cs-02": {
    id: "cs-02",
    lead: "“A pioneer woman beekeeper determined to keep going after early setbacks.”",
    introParagraph:
      "Kavita Yaduvanshi, 28, is a pioneer woman beekeeper from Umradi village in Jamai block, Chhindwara, Madhya Pradesh. She lives with her family of eight consisting of her husband, three children, parents-in-law, brother-in-law, and grandmother-in-law. Before attending UTMT’s awareness programme in 2017, she worked with Saksham Swasth Samiti, a government healthcare scheme.",
    journeyHeadingPrefix: "Her journey with ",
    journeyHeadingEm: "beekeeping.",
    milestones: [
      {
        label: "Milestone 01 — 2017: The Beginning",
        title: "Inspired by a village demonstration",
        paragraphs: [
          "Prior to attending the awareness programme conducted by UTMT in her village in 2017, Kavita had no idea about beekeeping. Watching Sanju, a local Master Trainer, transfer bees into a box during the awareness meeting sparked her interest, and she decided to attend UTMT’s training on Bees for Poverty Reduction.",
        ],
      },
      {
        label: "Milestone 02 — Setbacks & Perseverance",
        title: "Rebuilding her colonies after harsh weather",
        paragraphs: [
          "An enthusiastic and keen learner, Kavita started performing division of her bee colonies after attending just the two-day basic training. In 2017, after placing her first bee-box, she filled two more boxes within a few months through division.",
          "However, the queen in one box died and the other two colonies absconded due to harsh weather conditions. Determined not to give up, Kavita continued maintaining and keeping the box clean until a queen bee settled in again. Since then, she has completed two more divisions and once again manages three bee-boxes.",
        ],
      },
      {
        label: "Milestone 03 — 2017–19: On the Farm",
        title: "Stronger harvests and household nutrition",
        highlight: true,
        paragraphs: [
          "Kavita’s farm grows bottle gourd, lady’s fingers, tomatoes, potatoes, bitter gourd, mustard, sesame, and green peas, and she has seen both quantitative and qualitative improvements in her crops due to beekeeping.",
        ],
        photo: {
          src: "/images/case-studies/cs-02/farm.jpg",
          alt: "Kavita Yaduvanshi tending vegetables on her farm alongside her bee-boxes",
          caption: "Kavita’s farm in Umradi village, where bees pollinate seasonal vegetables and oilseeds.",
        },
        statsStrip: [
          { label: "Active bee-boxes", value: "3" },
          { label: "Crop sales (2017–18)", value: "₹15,070" },
          { label: "Crop sales (2018–19)", value: "₹15,057" },
        ],
        paragraphsAfter: [
          "Although total crop sales income moved only slightly between 2017–18 (₹15,070) and 2018–19 (₹15,057) despite higher yields, the family’s own self-consumption of fresh farm-grown vegetables increased significantly.",
        ],
      },
    ],
  },

  "cs-03": {
    id: "cs-03",
    lead: "“A beekeeper whose experiments revealed the power of pollination.”",
    introParagraph:
      "Madhubhai Bhoya, 43, is a Technical Assistant working with Under the Mango Tree Society, living in Tutarkhed, Valsad with his wife and three adult children. He has a diploma in agriculture and owns 3 acres of agricultural land, from which his family earns an income of ₹60,000 annually.",
    journeyHeadingPrefix: "His journey with ",
    journeyHeadingEm: "beekeeping.",
    milestones: [
      {
        label: "Milestone 01 — The Beginning",
        title: "Learning through experience",
        paragraphs: [
          "Madhubhai knew about beekeeping through word of mouth before he enrolled for the two-day basic training in beekeeping. He recollects that the initial two to three years were full of struggle and puzzlement, as the technical expert visited once in three months. Yet he continued beekeeping for honey.",
        ],
      },
      {
        label: "Milestone 02 — 2012: The Turning Point",
        title: "Discovering the power of pollination",
        statFeature: {
          value: "1 in 145",
          label: "The only mango orchard in his village to produce a harvest that year.",
        },
        paragraphs: [
          "In 2012, he saw first-hand how bees impact crop yields: out of the 145 mango orchards in his village, only his orchard produced mangoes. In every other orchard that year, the flowers had died prematurely and suffered pest attacks.",
        ],
        quote:
          "“I had kept three filled bee-boxes in my orchard and I credit bees for the alchemist role they played in pollination. I also had harvested honey from my bee-boxes that year.”",
      },
      {
        label: "Milestone 03 — 2013–14: The Experiment",
        title: "One acre, ten bee boxes",
        highlight: true,
        paragraphs: [
          "The crux of his journey with beekeeping came in 2013–14, when he experimented with sesame on 1 acre of his land. As he describes it: “It was summer and I decided to sow 1 kilogram of sesame and do an amateur trial research on the pollination impact of bees. I kept ten filled bee-boxes in the 1-acre land and had decided not to spray any pesticides. I regularly watered the land as and when required.”",
          "“I was elated when I harvested 135 kilograms of sesame. That year I observed that the stalks of sesame bent with sesame flowers on it, which I had never seen before. I was so thrilled that I used to invite people to see my sesame plot and feel allured.”",
        ],
        statsStrip: [
          { label: "Sesame harvested", value: "135 kg" },
          { label: "Honey harvested", value: "95 kg" },
          { label: "Sesame selling price", value: "₹80/kg" },
          { label: "Honey selling price to UTMT", value: "₹280/kg" },
        ],
        paragraphsAfter: [
          "That year he harvested 95 kilograms of honey, which he sold to UTMT at ₹280/kg. He also sold 100 kilograms of sesame in the local market at ₹80/kg and kept 35 kilograms for family consumption. Using the income earned from selling sesame, he bought an electric motor.",
          "He recollects: “The results of my own experiment were unanticipated. I wanted everyone in the village to know about the potential spellbinding prosperity beekeeping promised me for future.”",
        ],
      },
      {
        label: "Milestone 04 — Looking Ahead",
        title: "A future built around beekeeping",
        paragraphs: [
          "Discussing his future plans, Madhubhai shares his goal to expand his apiary and build colony propagation as an additional livelihood stream:",
        ],
        quote: "“I aim to increase the number of bee-boxes I possess and generate income from sale of colonies.”",
      },
    ],
    closingQuote: {
      text: "I am devoted to beekeeping for the rest of my life. Beekeeping has given me a direction in life and more importantly financial stability. I feel fulfilled when I can readily provide for all the needs of my family.",
      by: "Madhubhai Bhoya",
    },
  },

  "cs-04": {
    id: "cs-04",
    lead: "“From financial struggle to independent beekeeping and community leadership.”",
    introParagraph:
      "Sangeeta Bahiram, 30, has received education up to grade four and lives in Varpada, Dhule, Maharashtra in a family of seven comprising her mother-in-law, sister-in-law, her husband, and the couple’s three school-going children. The family depends on 1.5 acres of agricultural land for subsistence, with an annual income of ₹20,000, while her husband farms and works as an occasional farm labourer.",
    journeyHeadingPrefix: "Her journey with ",
    journeyHeadingEm: "beekeeping.",
    milestones: [
      {
        label: "Milestone 01 — Life Before Beekeeping",
        title: "Carrying the weight of a single income",
        paragraphs: [
          "Reflecting on her family’s earlier economic circumstances, Sangeeta remembers how hard it was for six family members to rely solely on her husband’s farm labour:",
        ],
        quote:
          "“A thought that lingers my mind continuously is, how we all can be less strenuous and burdensome on my husband, as he is the sole breadwinner and six of us are dependent on him. My husband works as a farm laborer and does the most arduous work to provide the family with two-time meal. We are amongst those under-privileged families who cannot even afford visiting a doctor during illness.”",
      },
      {
        label: "Milestone 02 — 2014: Training & Setback",
        title: "A miracle in the bee-box",
        paragraphs: [
          "In 2014, Sangeeta attended a two-day basic training in beekeeping at Vadpada: “It was uncommon and unique experience for me to observe bees settling in bee-box. I was stunned and thought of it as nothing less than a miracle.”",
          "She filled two bee-boxes after the training, and although both colonies absconded within a month, the setback did not deter her spirit. She refilled her boxes and kept them on her farm for pollination—never looking back.",
        ],
      },
      {
        label: "Milestone 03 — Livelihood & Pollination Impact",
        title: "Multiple benefits from bees and bee flora",
        highlight: true,
        paragraphs: [
          "Alongside earning from honey and bee colonies, Sangeeta planted bee flora provided by UTMT Society—including drumstick saplings and vegetable seeds—making forage available to her bees and earning extra income from selling the harvest.",
        ],
        statsStrip: [
          { label: "Family farmland", value: "1.5 acres" },
          { label: "Livestock purchased", value: "4 goats" },
          { label: "Home built", value: "Small house" },
        ],
        quote:
          "“The pollination impact of beekeeping, witnessed in agricultural output exceeds the benefits received from income generated from sale of honey and colonies. Hence I have made all possible efforts to learn the intricacies of beekeeping and today I confidently do management of my own bee-boxes independently.”",
      },
      {
        label: "Milestone 04 — Community Leadership",
        title: "Stepping forward in her village",
        paragraphs: [
          "With the additional income generated through beekeeping, Sangeeta bought four goats, built herself a small house, and stepped into public life by contesting for the position of Sarpanch in her village elections.",
        ],
      },
    ],
    closingQuote: {
      text: "I shall continue bee keeping in coming years and will train others too. I am thankful to UTMT Society for the continuous handholding support provided.",
      by: "Sangeeta Bahiram",
    },
  },

  "cs-05": {
    id: "cs-05",
    lead: "“A woman Master Trainer empowering farmers through beekeeping.”",
    introParagraph:
      "Deshmukh Sarojben, 28, has studied up to the 9th grade and lives in Supdahad, Dang, Gujarat with her husband, who is a farmer, and their two school-going children. The family owns 3 hectares of rain-fed agricultural land, storing half of their harvest for household consumption and selling the other half locally, earning an annual family income of ₹12,000.",
    journeyHeadingPrefix: "Her journey with ",
    journeyHeadingEm: "beekeeping.",
    milestones: [
      {
        label: "Milestone 01 — 2014: The Beginning",
        title: "Overcoming hesitation to become a Master Trainer",
        paragraphs: [
          "Discussing her life before beekeeping, Sarojben recalls: “With limited sources of income, life is full of drudgery. The mere thought of my children’s future has always made me feel gloomy.”",
          "In 2014, she enrolled in UTMT Society’s two-day basic training in beekeeping for the benefits of honey. “I never knew that bees can be domesticated and I thought handling bees is a man’s job. But during the training I realized how uncomplicated it was.”",
          "Encouraged to handle bees by UTMT’s technical team, she inspired her husband—a skilled colony spotter—to assist in filling their bee-box. Recognising her skills, UTMT selected her for Master Trainer training, where she mastered the intricacies of beekeeping over one year. She now manages 3 filled bee-boxes and serves as a local resource person for 13 farmers.",
        ],
      },
      {
        label: "Milestone 02 — Agricultural & Financial Impact",
        title: "Stronger orchard harvests and school fees",
        highlight: true,
        paragraphs: [
          "Sarojben observed clear improvements in both the quality and quantity of mango, cashew, and custard-apple on her land—an impact noticed by neighbouring plot owners as well, who agreed it was the work of the bees.",
        ],
        statsStrip: [
          { label: "Cashew (earlier ₹3,000)", value: "₹7,000" },
          { label: "Mango (earlier ₹4,000)", value: "₹10,000" },
          { label: "Honey at ₹700/kg", value: "8 kg" },
          { label: "Farmers guided", value: "13" },
        ],
        paragraphsAfter: [
          "She sold 8 kg of honey at Saputara at ₹700/kg and used the additional income from beekeeping and improved orchard harvests to pay her children’s school tuition fees.",
        ],
      },
    ],
    closingQuote: {
      text: "Future seems more positive and buoyant. Beekeeping has chased away my anguish of my future.",
      by: "Deshmukh Sarojben",
    },
  },

  "cs-06": {
    id: "cs-06",
    lead: "“A small farmer seeing big changes with beekeeping.”",
    introParagraph:
      "Tulsiram is a small farmer living in Umradi village of Jamai block, Madhya Pradesh with his wife and two children. He owns 3 acres of land and keeps one bee-box in his wadi.",
    journeyHeadingPrefix: "His journey with ",
    journeyHeadingEm: "beekeeping.",
    milestones: [
      {
        label: "Milestone 01 — Overcoming Fear",
        title: "Learning that bees can live in a box",
        paragraphs: [
          "Before UTMT’s intervention, Tulsiram was not aware that bees could be kept in a box. With steady guidance, he has grown confident each day and overcome his fear of bees.",
        ],
      },
      {
        label: "Milestone 02 — Pollination & Crop Quality",
        title: "Stronger harvests without chemical fertilizers",
        highlight: true,
        statFeature: {
          value: "0.5 → 3 quintals",
          label: "Green pea (Batana) yield on the same area—shinier, bigger, riper, and better-tasting.",
        },
        paragraphs: [
          "Within a year of starting beekeeping, he saw an increase in both the quantity and quality of his produce—changes so marked that he no longer feels the need to use fertilizers. His fruits and flowers are finer and larger in shape and colour, and bees actively work on his pumpkin and sponge gourd.",
        ],
      },
      {
        label: "Milestone 03 — Family Security",
        title: "Daily surplus income for his children’s education",
        paragraphs: [
          "Earlier, their farm’s produce only sufficed for their own daily consumption. With higher crop yields, he now sells surplus fruits and vegetables easily and earns ₹200–250 daily.",
        ],
        statsStrip: [
          { label: "Family farmland", value: "3 acres" },
          { label: "Active bee-box", value: "1" },
          { label: "Daily surplus income", value: "₹200–250" },
        ],
        paragraphsAfter: [
          "This additional income has helped him save for his family and children’s education. He proudly recalls the time when he urgently needed money to pay his son’s school fees and went straight to the nearby market to sell his surplus produce—an achievement he credits to the bees.",
        ],
      },
    ],
  },
};
