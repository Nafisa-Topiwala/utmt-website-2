"use client";

import { useState } from "react";
import { Icon } from "@/components/icons/Icon";
import { ProgrammeIcon } from "@/components/icons/ProgrammeIcon";
import { Button } from "@/components/ui/Button";
import { FooterTransition } from "@/components/ui/FooterTransition";
import { PhotoAccents } from "@/components/ui/PhotoAccents";
import { SectionTransition } from "@/components/ui/SectionTransition";
import { revealDelay } from "@/lib/motion";
import styles from "./GujaratProgrammeView.module.css";

type ProgrammeAspect = {
  number: string;
  icon: string;
  title: string;
  preview: string;
  fullText: string;
};

const PROGRAMME_ASPECTS: ProgrammeAspect[] = [
  {
    number: "01",
    icon: "bee",
    title: "Awareness Programme",
    preview:
      "Conservation outreach in honey-hunting communities via Gram Sabhas, village meetings, and local schools.",
    fullText:
      "The message of conservation of bees is critical in communities that practice honey hunting. This is done in multiple ways – Gram Sabhas and village meetings, awareness programs in local schools on the importance of bees in the environment through audio-visual means.",
  },
  {
    number: "02",
    icon: "sprout",
    title: "Bee Flora",
    preview:
      "Bee-friendly flora distributed during monsoon and winter to enhance honey yields and colony multiplication.",
    fullText:
      "Bee flora, important for bees and farmers, is distributed to farmers during monsoon and winter. This helps in enhanced honey production and colony multiplication.",
  },
  {
    number: "03",
    icon: "house",
    title: "Beekeeping Resource Centre",
    preview:
      "Regional hub for information dissemination, farmer trainings, and Training of Trainers workshops.",
    fullText:
      "The Beekeeping Resource Centre (BRC) is the focal point for information dissemination on bees for a number of villages in the area. It hosts training programmes and Training of Trainers workshops for people from other states and districts.",
  },
  {
    number: "04",
    icon: "tools",
    title: "Carpentry & Beekeeping Inputs",
    preview:
      "Workshop crafting Apis cerana and Trigona bee-boxes, plus SHG-made bee veils, swarm bags, and suits.",
    fullText:
      "The carpentry workshop makes beeboxes for both Apis cerana and Trigona beekeeping. An SHG has been trained to make bee veils, swarm bags and suits for Apis dorsata honey harvesting.",
  },
  {
    number: "05",
    icon: "cap",
    title: "Developing Local Master Trainers",
    preview:
      "Progressive beekeepers trained as Master Trainers to support beekeepers in and around their villages.",
    fullText:
      "Progressive beekeepers trained as Master Trainers cater to the needs of beekeepers in and around the village.",
  },
  {
    number: "06",
    icon: "chart",
    title: "Honey Supply Chain",
    preview:
      "Local community members employed in the honey value chain, collecting honey directly from the farm gate.",
    fullText:
      "Local people employed in the honey value chain collect honey from the farm gate.",
  },
  {
    number: "07",
    icon: "leaf",
    title: "Organic Fertilizers & Pesticides",
    preview:
      "Training farmers to prepare bio-fertilizers and pesticides from local ingredients for bee-friendly farming.",
    fullText:
      "Farmers are trained to make bio fertilizers and pesticides using locally available raw ingredients in an effort towards bee friendly, sustainable agriculture.",
  },
  {
    number: "08",
    icon: "hexagons",
    title: "Queen Rearing & Apiaries",
    preview:
      "Farmer-led apiaries increasing colony numbers and promoting better colony management practices.",
    fullText:
      "Apiaries are set up by farmers to increase the number of bee colonies and promote better colony management practices among tribal farmers.",
  },
];

export function GujaratProgrammeView() {
  const [expandedAspect, setExpandedAspect] = useState<string | null>(null);
  const [storyExpanded, setStoryExpanded] = useState(false);

  const toggleAspect = (num: string) => {
    setExpandedAspect((prev) => (prev === num ? null : num));
  };

  return (
    <div className={styles.page}>
      {/* 1. GEOGRAPHY-LED HERO */}
      <section className={styles.hero} aria-labelledby="gujarat-hero-title">
        <div className={styles.heroBgMap} aria-hidden="true" />
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow} data-reveal="">
              <span className={styles.eyebrowDot} aria-hidden="true" />
              <span>Our Programmes</span>
            </p>
            <h1 id="gujarat-hero-title" className={styles.heroTitle} data-reveal="" style={revealDelay(70)}>
              Rooted in
              <br />
              <em>Gujarat.</em>
            </h1>
            <span className={styles.heroTitleAccent} data-reveal="" style={revealDelay(110)} aria-hidden="true" />
            <p className={styles.heroLead} data-reveal="" style={revealDelay(150)}>
              Since 2009, UTMT Society’s Bees for Poverty Reduction (BPR) programme has worked alongside tribal and smallholder farmers across South Gujarat to strengthen crop pollination, protect indigenous bees, and build sustainable rural livelihoods.
            </p>
            <div data-reveal="" style={revealDelay(210)}>
              <Button href="#key-aspects" variant="honey" arrow={false} className={styles.heroCta}>
                <span className={styles.heroCtaInner}>
                  <span>Explore our work</span>
                  <svg
                    className={styles.heroCtaArrow}
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14" />
                    <path d="m19 12-7 7-7-7" />
                  </svg>
                </span>
              </Button>
            </div>
          </div>

          <div className={styles.heroMapWrap} data-reveal="" style={revealDelay(190)}>
            <PhotoAccents
              dots={[
                { color: "honey", size: 11, top: "16%", left: "8%", delay: 250 },
                { color: "slate", size: 7, bottom: "22%", left: "12%", hideOnMobile: true, delay: 290 },
                { color: "botanical", size: 8, bottom: "14%", right: "6%", hideOnMobile: true, delay: 320 },
              ]}
            />
            <figure className={styles.heroMapFigure}>
              <div className={styles.heroMapFrame}>
                <img
                  src="/images/programmes/gujarat/hero-gujarat-beekeeper.jpg"
                  alt="A Gujarat beekeeper smiling while holding an indigenous honeybee comb frame, masked inside the geographical outline of Gujarat"
                  className={styles.heroMapImg}
                  fetchPriority="high"
                />
              </div>
            </figure>
          </div>
        </div>
      </section>

      {/* 2. PROGRAMME ORIGINS (35:65 compact editorial ratio) */}
      <section className={styles.origins} aria-labelledby="gujarat-origins-title">
        <div className={`container ${styles.originsGrid}`}>
          <div className={styles.originsHeadingCol} data-reveal="">
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              <span>Programme Origins &middot; Est. 2009</span>
            </p>
            <h2 id="gujarat-origins-title" className={styles.originsTitle}>
              From a Dharampur pilot to a regional <em>ecosystem.</em>
            </h2>
          </div>

          <div className={styles.originsCopy} data-reveal="" style={revealDelay(100)}>
            <span className={styles.originsAccent} aria-hidden="true" />
            <div className={styles.originsParagraphs}>
              <p>
                The Bees for Poverty Reduction (BPR) programme began as a pilot in Dharampur block, Valsad district in 2009 in partnership with DHRUVA – BAIF. It aimed to train farmers who had mango and cashew wadis in beekeeping to help them increase their yields. The pilot demonstrated the potential for beekeeping in the area — as local communities had a long relationship with local bees and practised honey hunting.
              </p>
              <p>
                The programme subsequently spread to Kaprada block, Valsad district and to the neighbouring districts of Dangs and Silvassa (Dadra and Nagar Haveli). The area now has 650+ beekeepers and an entire ecosystem including a carpentry workshop that produces beeboxes, bee flora nurseries set up by women’s groups, a technical cadre of Master Trainers and a full-fledged functional Beekeeping Resource Centre (BRC). A number of innovative aspects of the programme have been piloted here.
              </p>
            </div>
          </div>
        </div>

        <SectionTransition
          className={styles.originsWave}
          layers={[
            { color: "#dce5c0", opacity: 0.72 },
            { color: "#9eb36f", opacity: 0.68 },
            {
              gradient: [
                { offset: "0%", color: "#607d43" },
                { offset: "38%", color: "#547039" },
                { offset: "72%", color: "#476333" },
                { offset: "100%", color: "#3d572e" },
              ],
            },
          ]}
        />
      </section>

      {/* 3. KEY PROGRAMME ASPECTS — FULL-WIDTH BOTANICAL GREEN SECTION */}
      <section id="key-aspects" className={styles.aspectsSection} aria-labelledby="gujarat-aspects-title">
        <div className={`container ${styles.aspectsInner}`}>
          <header className={styles.aspectsHeader} data-reveal="">
            <p className={`${styles.eyebrow} ${styles.eyebrowLight}`}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              <span>Key Programme Aspects</span>
            </p>
            <h2 id="gujarat-aspects-title" className={styles.aspectsTitle}>
              More than <em>beekeeping.</em>
            </h2>
            <p className={styles.aspectsSubtitle}>
              An interconnected ecosystem supporting bees, farmers and rural communities.
            </p>
          </header>

          <div className={styles.aspectsGrid}>
            {/* Left 30%: Stable UTMT-silhouette photograph */}
            <div className={styles.aspectsMediaCol} data-reveal="" style={revealDelay(80)}>
              <figure className={styles.aspectsPhotoWrap}>
                <span className={styles.aspectsPhotoBackdrop} aria-hidden="true" />
                <div className={styles.aspectsPhotoFrame}>
                  <img
                    src="/images/media/news-businessline-beebox.jpg"
                    alt="A wild honeycomb lifted above a wooden bee box during UTMT beekeeping fieldwork"
                    className={styles.aspectsPhoto}
                    loading="lazy"
                  />
                </div>
              </figure>
            </div>

            {/* Centre & Right (35% + 35%): Shared row-aligned 4x2 accordion grid */}
            <ol className={styles.aspectsRowsGrid} data-reveal="" style={revealDelay(140)}>
              {PROGRAMME_ASPECTS.map((item) => {
                const isOpen = expandedAspect === item.number;
                return (
                  <li
                    key={item.number}
                    className={`${styles.aspectRow} ${isOpen ? styles.aspectRowOpen : ""}`}
                  >
                    <button
                      type="button"
                      className={styles.aspectTrigger}
                      aria-expanded={isOpen}
                      onClick={() => toggleAspect(item.number)}
                    >
                      <span className={styles.aspectTitleGroup}>
                        <span className={styles.aspectNum}>{item.number}</span>
                        <ProgrammeIcon name={item.icon} className={styles.aspectIcon} />
                        <h3 className={styles.aspectName}>{item.title}</h3>
                      </span>
                      <Icon
                        name="chevronDown"
                        size={15}
                        strokeWidth={2}
                        className={`${styles.aspectChevron} ${isOpen ? styles.aspectChevronOpen : ""}`}
                      />
                    </button>
                    <div className={styles.aspectBodyWrap} aria-hidden={!isOpen}>
                      <div className={styles.aspectBodyInner}>
                        <p className={styles.aspectDesc}>{item.fullText}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        <SectionTransition
          flip
          className={styles.aspectsWave}
          layers={[
            { color: "#547039", opacity: 0.56 },
            { color: "#b9c98a", opacity: 0.64 },
            { color: "#faf5e9" },
          ]}
        />
      </section>

      {/* 4. HUMAN-CENTRED IMPACT STORY (Editorial Magazine Spread) */}
      <section className={styles.impactSection} aria-labelledby="gujarat-impact-title">
        <div className="container">
          {/* Top-aligned full-width editorial heading */}
          <div className={styles.impactHeaderBlock} data-reveal="">
            <span className={styles.impactHeaderAccent} aria-hidden="true" />
            <div>
              <p className={styles.eyebrow}>
                <span className={styles.eyebrowDot} aria-hidden="true" />
                <span>Impact Story &middot; Gujarat</span>
              </p>
              <h2 id="gujarat-impact-title" className={styles.impactTitle}>
                Beekeeping, <em>saving the soil.</em>
              </h2>
            </div>
          </div>

          {/* 55:45 Two-column editorial spread */}
          <div className={styles.impactGrid}>
            {/* Left (55%): Wider landscape contextual photograph */}
            <div className={styles.impactMediaStage} data-reveal="" style={revealDelay(80)}>
              <PhotoAccents
                dots={[
                  { color: "honey", size: 10, top: "-10px", left: "14px", delay: 180 },
                  { color: "slate", size: 6, top: "18%", right: "-10px", hideOnMobile: true, delay: 220 },
                  { color: "botanical", size: 7, bottom: "26px", right: "-8px", hideOnMobile: true, delay: 260 },
                ]}
              />
              <figure className={styles.impactPhotoMain}>
                <div className={styles.impactShapeFrame}>
                  <img
                    src="/images/about/future-field-hives.jpg"
                    alt="UTMT Society indigenous bee-boxes placed beside rural crop fields in fieldwork"
                    className={styles.impactImg}
                    loading="lazy"
                  />
                </div>
                <figcaption className={styles.impactCaption}>
                  Indigenous bee-boxes placed beside rural crop fields (contextual fieldwork photograph).
                </figcaption>
              </figure>
            </div>

            {/* Right (45%): Editorial story column anchored by honey-yellow vertical line */}
            <div className={styles.impactBody} data-reveal="" style={revealDelay(140)}>
              <div className={styles.impactEditorialCol}>
                <div className={styles.personHeader}>
                  <h3 className={styles.personName}>Bachubhai Valvi</h3>
                  <p className={styles.personRole}>Master Trainer &middot; Kaprada, Gujarat</p>
                </div>

                <p className={styles.storyParagraph}>
                  Once a honey-hunter earning ₹20,000 a year from his two-acre plot in Kaprada, Bachubhai trained with UTMT Society in 2016 and discovered how vital bees are for pollination and ecology.
                </p>

                <div className={styles.impactStat}>
                  <strong className={styles.impactStatVal}>Almost 2&times;</strong>
                  <span className={styles.impactStatLabel}>
                    Vegetable yield reported on his half-acre plot after beekeeping
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width compact quotation strip */}
          <div className={styles.quoteStrip} data-reveal="" style={revealDelay(180)}>
            <figure className={styles.pullQuote}>
              <span className={styles.pullQuoteMark} aria-hidden="true">
                “
              </span>
              <div className={styles.pullQuoteBody}>
                <blockquote className={styles.pullQuoteText}>
                  I saw more flowers and lesser pests even without spraying chemicals.
                </blockquote>
                <figcaption className={styles.pullQuoteBy}>&mdash; Bachubhai Valvi</figcaption>
              </div>
            </figure>

            <button
              type="button"
              className={styles.storyExpandBtn}
              aria-expanded={storyExpanded}
              onClick={() => setStoryExpanded((prev) => !prev)}
            >
              <span>{storyExpanded ? "Show Less" : "Read His Full Story"}</span>
              <span
                className={`${styles.storyExpandArrow} ${storyExpanded ? styles.storyExpandArrowUp : ""}`}
                aria-hidden="true"
              >
                &rarr;
              </span>
            </button>
          </div>

          <div
            className={`${styles.expandedStoryWrap} ${storyExpanded ? styles.expandedStoryOpen : ""}`}
            aria-hidden={!storyExpanded}
          >
            <div className={styles.expandedStoryInner}>
              <div className={styles.expandedStory}>
                <p className={styles.storyParagraph}>
                  Prior to beekeeping, Bachubhai often practised honey hunting—an unsustainable, age-old practice of extracting honey from wild bee colonies after destroying the hives and killing bees. After training with UTMT Society in 2016, he understood the role of bees in agriculture and ecology.
                </p>
                <blockquote className={styles.inlineQuote}>
                  “During the meeting, I was embarrassed when I realized how my ignorance has impacted the ecosystem; being a honey hunter I had destroyed considerable number of colonies from the wild as I never knew how important bees are for pollination. I believed that honey bees are only for honey.”
                </blockquote>
                <p className={styles.storyParagraph}>
                  Post training, Bachubhai kept his bee-boxes in a half-acre vegetable patch where he was growing cucumber, bitter gourd, and ridge gourd, and was pleasantly surprised when the yield almost doubled. Since then, he has stopped using pesticides. Bachubhai also observed that his neighbours experienced better yields and fewer flowers dying prematurely, while his own income grew through honey sales and increased vegetable harvests.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. COMPACT GROWING TOGETHER — HORIZONTAL EDITORIAL ROW */}
      <section className={styles.communitiesSection} aria-labelledby="gujarat-communities-title">
        <div className={`container ${styles.communitiesRow}`}>
          <div className={styles.communitiesIntro} data-reveal="">
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              <span>Rooted in Communities</span>
            </p>
            <h2 id="gujarat-communities-title" className={styles.communitiesTitle}>
              <em>Growing together.</em>
            </h2>
          </div>

          <div className={styles.communityStatItem} data-reveal="" style={revealDelay(70)}>
            <span className={styles.communityStatValue}>650+</span>
            <span className={styles.communityStatLabel}>Beekeepers reported in the programme</span>
          </div>

          <div className={styles.communityStatItem} data-reveal="" style={revealDelay(130)}>
            <span className={styles.communityStatValue}>2009</span>
            <span className={styles.communityStatLabel}>The beginning of the Gujarat pilot</span>
          </div>

          <div className={styles.communitiesMapWrap} data-reveal="" style={revealDelay(180)}>
            <div
              className={styles.communitiesMapBox}
              role="img"
              aria-label="Map of Gujarat highlighting South Gujarat programme districts (Valsad and The Dangs)"
            >
              <span className={styles.communitiesMapFill} aria-hidden="true" />
              <span className={styles.mapMarker} style={{ left: "76%", top: "85%" }} aria-hidden="true">
                <span className={styles.mapMarkerDot} />
                <span className={styles.mapMarkerLabel}>Valsad &amp; The Dangs</span>
              </span>
            </div>
          </div>
        </div>

        <FooterTransition />
      </section>
    </div>
  );
}
