"use client";

import { useEffect, useRef, useState } from "react";
import { purpose } from "@/content/home";
import { Icon } from "@/components/icons/Icon";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FooterTransition } from "@/components/ui/FooterTransition";
import { PhotoAccents } from "@/components/ui/PhotoAccents";
import { SectionTransition } from "@/components/ui/SectionTransition";
import { SectionWaveTransition } from "@/components/ui/SectionWaveTransition";
import { ShapeImage } from "@/components/ui/ShapeImage";
import buttonStyles from "@/components/ui/Button.module.css";
import { revealDelay } from "@/lib/motion";
import styles from "./OurStoryPageContent.module.css";

interface JourneyMilestone {
  id: string;
  chapter: string;
  title: string;
  description: string;
  moreText?: string;
  image: string;
  alt: string;
  position?: string;
}

const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: "idea-takes-root",
    chapter: "01",
    title: "An Idea Takes Root",
    description:
      "The ‘Bees for Poverty Reduction’ programme began as a Concept Note in 2009 that outlined the potential that beekeeping with indigenous bees, especially Apis cerana indica, could have in increasing yields for small farmers.",
    image: "/images/about/timeline-2009.jpg",
    alt: "Early UTMT Society fieldwork in 2009",
    position: "50% 35%",
  },
  {
    id: "first-steps",
    chapter: "02",
    title: "The First Steps",
    description:
      "In 2009, UTMT Society launched its initial pilot programmes in Dharampur (Gujarat) and Surgana (Maharashtra) in collaboration with BAIF, working alongside tribal farming communities.",
    image: "/images/about/about-farming-family.jpg",
    alt: "Rural farming family partnering with UTMT Society",
    position: "50% 30%",
  },
  {
    id: "early-challenges",
    chapter: "03",
    title: "Early Challenges",
    description:
      "The first year was an especially tough one as farmers were unwilling to believe that bees could actually live in boxes. Almost all of them saw a modern beebox for the first time during the training.",
    moreText:
      "Overcoming scepticism required patient, hands-on field demonstrations in villages so farming families could see indigenous bees thriving safely in wooden beeboxes alongside their crops.",
    image: "/images/about/future-field-hives.jpg",
    alt: "Wooden indigenous beeboxes placed beside rural crop fields",
    position: "50% 42%",
  },
  {
    id: "guided-by-experience",
    chapter: "04",
    title: "Guided by Experience",
    description:
      "Atar Singh Kaintura, a Diploma in Bee Science from the Central Bee Research and Training Institute (CBRTI), Pune with more than a decade of experience working with indigenous bees in Uttarakhand, joined as our Technical Expert.",
    moreText:
      "Atarji put his work in Uttarakhand on hold to spend weeks across the interiors of Gujarat, Maharashtra and Madhya Pradesh, training farmers for 5–6 years. Beyond his technical knowledge, his positive attitude gave the team strength when nothing went right.",
    image: "/images/about/atar-singh-kaintura.jpg",
    alt: "Atar Singh Kaintura inspecting an indigenous honeybee box",
    position: "50% 25%",
  },
  {
    id: "growing-together",
    chapter: "05",
    title: "Growing Together",
    description:
      "Today, a strong local cadre of Master Trainers across Gujarat, Maharashtra and Madhya Pradesh stands testimony to Atarji’s ‘margdarshan’ — guidance.",
    moreText:
      "Even now, when one of our Master Trainers faces a particularly tricky technical issue in the field, they call Atarji for his inputs — continuing a living cycle of shared beekeeping knowledge across three states.",
    image: "/images/about/timeline-today.jpg",
    alt: "Farmers harvesting honey with UTMT Society across three states",
    position: "50% 35%",
  },
];

const APPROACH_PILLARS = [
  {
    num: "01",
    title: "Training & capacity building",
    description:
      "We provide practical, hands-on training in indigenous beekeeping, ensuring farmers can manage hives independently.",
    image: "/images/about/pillar-training.jpg",
    alt: "Farmer inspecting a hive during a training session",
    position: "50% 25%",
  },
  {
    num: "02",
    title: "Community-based livelihoods",
    description:
      "Beekeeping is integrated into existing agricultural systems without requiring large investments or land.",
    image: "/images/about/pillar-livelihoods.jpg",
    alt: "Smiling farmers with their wooden hive boxes",
    position: "50% 18%",
  },
  {
    num: "03",
    title: "Biodiversity & agriculture",
    description:
      "We promote practices that protect natural habitats and encourage pollinator-friendly farming.",
    image: "/images/about/pillar-biodiversity.jpg",
    alt: "Honeybee foraging on local farm flowers",
    position: "50% 45%",
  },
  {
    num: "04",
    title: "Community-led implementation",
    description:
      "By working closely with local partners and farmer groups, we ensure knowledge remains within the community.",
    image: "/images/about/pillar-community.jpg",
    alt: "Women farmers gathered around a shared hive",
    position: "50% 35%",
  },
] as const;

export function OurStoryPageContent() {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [storyOpen, setStoryOpen] = useState(false);
  const [peopleOpen, setPeopleOpen] = useState(false);
  const [activeChapter, setActiveChapter] = useState<number>(0);
  const [chapterMoreOpen, setChapterMoreOpen] = useState(false);
  const [statesCount, setStatesCount] = useState<number>(3);
  const statsGridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = statsGridRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let animated = false;
    let rafId = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || animated) return;
        animated = true;
        observer.disconnect();
        setStatesCount(0);
        const start = performance.now();
        const duration = 650;
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setStatesCount(Math.round(eased * 3));
          if (progress < 1) {
            rafId = requestAnimationFrame(tick);
          }
        };
        rafId = requestAnimationFrame(tick);
      },
      { threshold: 0.3 }
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const currentChapter = JOURNEY_MILESTONES[activeChapter];

  const handleSelectChapter = (idx: number) => {
    if (idx === activeChapter) return;
    setActiveChapter(idx);
    setChapterMoreOpen(false);
  };

  return (
    <div className={styles.pageRoot}>
      {/* Shared SVG clipPath matching the UTMT signature card silhouette */}
      <svg className={styles.srDefs} aria-hidden="true" focusable="false">
        <defs>
          <clipPath id="utmt-approach-card-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0.165 0 H 0.935 Q 1 0 1 0.058 V 0.87 Q 1 0.892 0.985 0.908 L 0.895 0.988 Q 0.88 1 0.855 1 H 0.065 Q 0 1 0 0.942 V 0.155 Q 0 0.132 0.015 0.116 L 0.132 0.012 Q 0.148 0 0.165 0 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* 1. IMMERSIVE PHOTOGRAPHIC HERO */}
      <section className={styles.hero}>
        <PhotoAccents
          dots={[
            { color: "honey", size: 10, top: "112px", right: "4%", hideOnMobile: true, delay: 220 },
            { color: "slate", size: 7, bottom: "36px", left: "46%", hideOnMobile: true, delay: 280 },
            { color: "botanical", size: 8, bottom: "26px", right: "22%", hideOnMobile: true, delay: 320 },
          ]}
        />
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroContent}>
            <p className={styles.pill}>Founded in 2009 &bull; 3 states across India</p>
            <h1 className={styles.heroTitle}>
              Empowering rural livelihoods through <em>indigenous beekeeping</em>
            </h1>
            <span className={styles.ruleHoney} aria-hidden="true" />
            <p className={styles.heroLead}>
              Under The Mango Tree Society works alongside India’s smallholder and tribal farmers to protect local bees, strengthen harvests and build lasting village-level income.
            </p>
            <a className={`${buttonStyles.button} ${buttonStyles.forest}`} href="#story">
              <span>Read our story</span>
              <Icon name="arrowUpRight" size={16} strokeWidth={1.8} className={buttonStyles.arrow} />
            </a>
          </div>
        </div>
        <div className={styles.heroMedia} aria-hidden="true">
          <img
            src="/images/about/hero-beekeeper-frame.jpg"
            alt=""
            width={1600}
            height={1199}
            decoding="sync"
            fetchPriority="high"
          />
        </div>
      </section>

      {/* 2 & 3. UNIFIED LIGHT EDITORIAL CANVAS (ABOUT US + WHY INDIGENOUS BEES) */}
      <div className={styles.editorialFlow}>
        <span className={styles.editorialWash} aria-hidden="true" />

        {/* 2. ASYMMETRICAL EDITORIAL SPREAD — ABOUT US */}
        <section id="about" className={styles.about}>
          <div className={`container ${styles.aboutInner}`}>
            <div className={styles.aboutVisual} data-reveal="fade" style={revealDelay(100)}>
              <PhotoAccents
                dots={[
                  { color: "honey", size: 10, top: "-10px", left: "16px", delay: 180 },
                  { color: "slate", size: 7, top: "14%", right: "10px", hideOnMobile: true, delay: 240 },
                  { color: "botanical", size: 8, bottom: "28px", left: "-12px", hideOnMobile: true, delay: 300 },
                ]}
              />
              <figure className={styles.aboutPrimary}>
                <div className={styles.aboutPrimaryFrame}>
                  <img
                    src="/images/about/about-farming-family.jpg"
                    alt="A farming family tending a wooden hive box on their land"
                    width={1024}
                    height={768}
                    loading="lazy"
                  />
                </div>
              </figure>
              <figure className={styles.aboutSecondary}>
                <div className={styles.aboutSecondaryFrame}>
                  <img
                    src="/images/about/about-hive-comb.jpg"
                    alt="Beekeeper inspecting a comb frame in the field"
                    width={1024}
                    height={768}
                    loading="lazy"
                  />
                </div>
              </figure>
            </div>

            <div className={styles.aboutContent}>
              <div data-reveal="fade">
                <Eyebrow>About Us</Eyebrow>
              </div>
              <h2 className={styles.editorialTitle} data-reveal style={revealDelay(80)}>
                Supporting communities through <em>nature-based</em> solutions
              </h2>
              <p className={styles.editorialBody} data-reveal style={revealDelay(150)}>
                <strong>Under The Mango Tree (UTMT) Society</strong> is a non-profit organisation working to empower smallholder farmers across India through indigenous beekeeping and sustainable agricultural practices.
              </p>
              <p className={styles.editorialBody} data-reveal style={revealDelay(210)}>
                Our work focuses on building resilient rural livelihoods while protecting local ecosystems and biodiversity. By integrating beekeeping with farming, we help communities increase agricultural productivity, diversify their income sources and build long-term climate resilience.
              </p>

              <div className={`${styles.expand} ${aboutOpen ? styles.isOpen : ""}`} id="about-more">
                <div className={styles.expandInner}>
                  <p className={styles.editorialBody}>
                    Founded in 2009, UTMT Society works closely with marginalised and tribal communities in regions where agriculture is often uncertain. Through hands-on training, community-led models and ongoing field support, we enable farmers to adopt beekeeping as a low-input, sustainable and scalable livelihood option.
                  </p>
                </div>
              </div>

              <div className={styles.aboutAction} data-reveal="fade" style={revealDelay(270)}>
                <button
                  className={`${buttonStyles.button} ${buttonStyles.forest} ${styles.readMoreBtn}`}
                  type="button"
                  aria-expanded={aboutOpen}
                  aria-controls="about-more"
                  onClick={() => setAboutOpen((prev) => !prev)}
                >
                  <span>{aboutOpen ? "Read Less" : "Read More"}</span>
                  <Icon
                    name="arrowUpRight"
                    size={16}
                    strokeWidth={1.8}
                    className={`${buttonStyles.arrow} ${aboutOpen ? styles.arrowExpanded : ""}`}
                  />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 3. WHY INDIGENOUS BEES — EDITORIAL BEE FOCAL POINT */}
        <section id="why" className={styles.why}>
          <div className="container">
            <div className={styles.whyTop}>
              <div className={styles.whyText}>
                <div data-reveal="fade">
                  <Eyebrow>Our Approach</Eyebrow>
                </div>
                <h2 className={`${styles.editorialTitle} ${styles.editorialTitleXl} ${styles.whyTitle}`} data-reveal style={revealDelay(80)}>
                  Why Indigenous <em>Bees?</em>
                </h2>
                <p className={styles.editorialBody} data-reveal style={revealDelay(160)}>
                  Indigenous bees are a vital part of India’s ecological system. Unlike commercial beekeeping practices that rely on non-native species, indigenous bees such as <em>Apis cerana indica</em> are naturally adapted to local climates, flora and farming landscapes.
                </p>
                <span className={styles.ruleHoney} aria-hidden="true" data-reveal="fade" style={revealDelay(220)} />
              </div>

              <div className={styles.whyBeeWrap} data-reveal="fade" style={revealDelay(140)}>
                <PhotoAccents
                  dots={[
                    { color: "honey", size: 11, top: "-10px", left: "18px", delay: 180 },
                    { color: "slate", size: 7, top: "16%", right: "-12px", hideOnMobile: true, delay: 240 },
                    { color: "botanical", size: 8, bottom: "-10px", right: "22px", hideOnMobile: true, delay: 300 },
                  ]}
                />
                <ShapeImage
                  image={purpose.image}
                  breakout={purpose.breakout}
                  backdrop
                  className={styles.whyBeeShape}
                  sizes="(max-width: 700px) 92vw, (max-width: 1100px) 58vw, 640px"
                />
              </div>
            </div>
          </div>

          <SectionTransition
            className={styles.whyWave}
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
      </div>

      {/* 3b + 4. CONTINUOUS BOTANICAL-GREEN CHAPTER (OUR JOURNEY IN NUMBERS + HOW WE WORK) */}
      <div className={styles.darkChapter}>
        {/* OUR JOURNEY — THREE-COLUMN EDITORIAL STATISTICS */}
        <section className={styles.whyImpact} aria-labelledby="journey-stats-title">
          <div className="container">
            <div className={styles.whyImpactHeader} data-reveal>
              <Eyebrow tone="light">Our Journey</Eyebrow>
              <span className={styles.whyImpactRule} aria-hidden="true" />
              <h2 id="journey-stats-title" className={styles.whyImpactTitle}>
                A Trusted Beginning
                <br />
                with a <em>Growing Reach.</em>
              </h2>
            </div>

            <div ref={statsGridRef} className={styles.whyImpactGrid}>
              <div className={styles.whyImpactStat} data-reveal style={revealDelay(80)}>
                <p className={`${styles.whyImpactFigure} ${styles.figureHoney}`}>2009</p>
                <h3 className={styles.whyImpactSubhead}>Where it began</h3>
                <p className={styles.whyImpactDesc}>
                  Founded to uplift rural and tribal farmers across India.
                </p>
              </div>

              <div className={styles.whyImpactStat} data-reveal style={revealDelay(160)}>
                <p className={styles.whyImpactFigure}>
                  <span className={styles.figureHoney}>{statesCount}</span>{" "}
                  <span className={styles.figureIvory}>states</span>
                </p>
                <h3 className={styles.whyImpactSubhead}>Our programme reach</h3>
                <p className={styles.whyImpactDesc}>
                  Active programmes in Maharashtra, Gujarat and Madhya Pradesh.
                </p>
              </div>

              <div className={styles.whyImpactStatement} data-reveal style={revealDelay(240)}>
                <h3 className={styles.whyImpactSubhead}>A lasting impact</h3>
                <p>
                  Through pollination, bees significantly enhance crop yields, improve food quality and support biodiversity — creating a direct link between environmental health and farmer prosperity.
                </p>
              </div>
            </div>

            <span className={styles.darkChapterDivider} aria-hidden="true" />
          </div>
        </section>

        {/* 4. HOW WE WORK — FOUR LAYERED PILLARS */}
        <section id="approach" className={styles.approach}>
          <div className={`container ${styles.approachContainer}`}>
          <div className={styles.approachHeader}>
            <div data-reveal style={revealDelay(60)}>
              <Eyebrow tone="light">Our Approach</Eyebrow>
              <h2 className={styles.approachTitle}>
                How We <em>Work</em>
              </h2>
            </div>
            <div className={styles.approachIntro} data-reveal style={revealDelay(130)}>
              <p className={styles.approachLead}>
                Our model places farmers and local communities at the centre of every initiative. We believe sustainable change happens when communities have ownership over their livelihoods.
              </p>
            </div>
          </div>

          <div className={styles.pillars}>
            <PhotoAccents
              dots={[
                { color: "honey", size: 10, top: "-14px", right: "-10px", hideOnMobile: true, delay: 180 },
                { color: "slate", size: 7, bottom: "-16px", left: "-10px", hideOnMobile: true, delay: 240 },
                { color: "botanical", size: 8, bottom: "-16px", right: "16px", hideOnMobile: true, delay: 300 },
              ]}
            />
            {APPROACH_PILLARS.map((pillar, idx) => (
              <article
                key={pillar.num}
                className={styles.pillar}
                data-reveal
                style={revealDelay(80 + idx * 70)}
              >
                <div className={styles.pillarInner}>
                  <div className={styles.pillarMedia}>
                    <img
                      src={pillar.image}
                      alt={pillar.alt}
                      loading="lazy"
                      style={{ objectPosition: pillar.position }}
                    />
                  </div>
                  <div className={styles.pillarBody}>
                    <div className={styles.pillarMeta}>
                      <span className={styles.pillarNum}>{pillar.num}</span>
                      <span className={styles.pillarRule} aria-hidden="true" />
                    </div>
                    <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                    <p className={styles.pillarDesc}>{pillar.description}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
          </div>

          <SectionWaveTransition position="bottom" />
        </section>
      </div>

      {/* 5 & 6. CONTINUOUS EDITORIAL HISTORY (THE BEGINNING + TIMELINE) */}
      <div className={styles.historyFlow}>
        <span className={styles.historyWash} aria-hidden="true" />

        {/* 5. THE BEGINNING OF UTMT SOCIETY */}
        <section id="story" className={styles.story}>
          <div className="container">
            <div className={styles.storyHeader}>
              <div data-reveal="fade">
                <Eyebrow>Our Story</Eyebrow>
              </div>
              <h2 className={styles.editorialTitle} data-reveal style={revealDelay(80)}>
                The Beginning of <em>UTMT Society</em>
              </h2>
            </div>

            <figure className={styles.storyMedia} data-reveal="fade" style={revealDelay(140)}>
              <PhotoAccents
                dots={[
                  { color: "honey", size: 11, top: "-10px", left: "14px", delay: 200 },
                  { color: "slate", size: 7, top: "14px", right: "-14px", hideOnMobile: true, delay: 250 },
                  { color: "botanical", size: 9, bottom: "16px", left: "-14px", hideOnMobile: true, delay: 300 },
                  { color: "botanical", size: 6, bottom: "-12px", right: "22px", hideOnMobile: true, delay: 340 },
                ]}
              />
              <div className={styles.storyMediaFrame}>
                <img
                  src="/images/about/story-team.jpg"
                  alt="UTMT Society field team and community members outdoors"
                  width={2048}
                  height={600}
                  loading="lazy"
                />
              </div>
            </figure>

            <div className={styles.storyBody}>
              <div className={styles.storyText}>
                <p className={styles.editorialBody} data-reveal style={revealDelay(120)}>
                  Under The Mango Tree began as an idea rooted in a simple observation — that rural farmers in India needed sustainable livelihood options that worked in harmony with nature.
                </p>
                <p className={styles.editorialBody} data-reveal style={revealDelay(180)}>
                  While exploring opportunities to support smallholder farmers, we recognised the untapped potential of indigenous bees. Unlike large-scale commercial agriculture, beekeeping required minimal land and resources while offering significant ecological and economic benefits.
                </p>

                <div className={`${styles.expand} ${storyOpen ? styles.isOpen : ""}`} id="story-more">
                  <div className={styles.expandInner}>
                    <p className={styles.editorialBody}>
                      In 2009, UTMT Society was formally established to turn this idea into action. Starting with small groups of farmers, we began introducing beekeeping with indigenous bees as a way to improve crop yields and create an additional source of income.
                    </p>
                    <p className={styles.editorialBody}>
                      What started as a modest initiative soon grew into a movement across rural and tribal regions, driven by the resilience and dedication of the communities we work with.
                    </p>
                  </div>
                </div>

                <div className={styles.storyAction} data-reveal="fade" style={revealDelay(240)}>
                  <button
                    className={`${buttonStyles.button} ${buttonStyles.forest} ${styles.readMoreBtn}`}
                    type="button"
                    aria-expanded={storyOpen}
                    aria-controls="story-more"
                    onClick={() => setStoryOpen((prev) => !prev)}
                  >
                    <span>{storyOpen ? "Read Less" : "Read More"}</span>
                    <Icon
                      name="arrowUpRight"
                      size={16}
                      strokeWidth={1.8}
                      className={`${buttonStyles.arrow} ${storyOpen ? styles.arrowExpanded : ""}`}
                    />
                  </button>
                </div>
              </div>

              <blockquote className={styles.storyQuote} aria-label="Origin of the name" data-reveal style={revealDelay(200)}>
                <span className={styles.quoteMark} aria-hidden="true">
                  “
                </span>
                <div className={styles.quoteContent}>
                  <p className={styles.quoteHeading}>How UTMT Got Its Name</p>
                  <p className={styles.quoteText}>
                    During my travels, farmers often gathered under mango trees to rest and hold village meetings. That simple, everyday space of community and connection became the inspiration for the name Under The Mango Tree.
                  </p>
                  <footer className={styles.quoteAttribution}>Sujata Sahu, Founder</footer>
                </div>
              </blockquote>
            </div>
          </div>
        </section>

        {/* 6. HOW IT ALL BEGAN — FIVE EQUAL CHAPTER CARDS + CONNECTED CONTENT PANEL */}
        <section id="journey" className={styles.journey} aria-labelledby="journey-title">
          {/* Shared SVG clipPath matching the exact Blog & Case Studies vertical card silhouette */}
          <svg width="0" height="0" className={styles.journeyClipDefs} aria-hidden="true" focusable="false">
            <defs>
              <clipPath id="utmt-journey-card-clip" clipPathUnits="objectBoundingBox">
                <path d="M 0.165 0 H 0.935 Q 1 0 1 0.058 V 0.87 Q 1 0.892 0.985 0.908 L 0.895 0.988 Q 0.88 1 0.855 1 H 0.065 Q 0 1 0 0.942 V 0.155 Q 0 0.132 0.015 0.116 L 0.132 0.012 Q 0.148 0 0.165 0 Z" />
              </clipPath>
            </defs>
          </svg>

          <div className="container">
            {/* Heading row above the five-card composition */}
            <div className={styles.journeyHead}>
              <div data-reveal style={revealDelay(60)}>
                <Eyebrow>Our Journey</Eyebrow>
                <h2 id="journey-title" className={`${styles.editorialTitle} ${styles.journeyHeading}`}>
                  How It All <em>Began.</em>
                </h2>
              </div>

              <div className={styles.journeyIntro} data-reveal style={revealDelay(130)}>
                <p className={styles.editorialBody}>
                  Our journey has been shaped by continuous learning, collaboration and the communities we serve. Every milestone reflects our commitment to sustainable, community-driven change.
                </p>
              </div>
            </div>

            {/* Five equally sized photographic chapter cards */}
            <div
              className={styles.journeyTrackWrap}
              style={{ "--active-idx": activeChapter } as React.CSSProperties}
              data-reveal="fade"
            >
              <PhotoAccents
                dots={[
                  { color: "honey", size: 10, top: "-14px", right: "10px", delay: 200 },
                  { color: "slate", size: 6, top: "-12px", left: "18%", hideOnMobile: true, delay: 260 },
                  { color: "botanical", size: 8, bottom: "4px", left: "-12px", hideOnMobile: true, delay: 310 },
                ]}
              />
              <div className={styles.journeyCards} role="tablist" aria-label="UTMT Society journey chapters">
                {JOURNEY_MILESTONES.map((chapter, idx) => {
                  const isActive = idx === activeChapter;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="journey-chapter-panel"
                      id={`journey-tab-${chapter.id}`}
                      className={`${styles.chapterCard} ${isActive ? styles.chapterCardActive : ""}`}
                      onClick={() => handleSelectChapter(idx)}
                    >
                      <span className={styles.chapterCardInner}>
                        <span className={styles.chapterMediaWrap} aria-hidden="true">
                          <img
                            src={chapter.image}
                            alt={chapter.alt}
                            loading="lazy"
                            className={styles.chapterImg}
                            style={{ objectPosition: chapter.position ?? "50% 35%" }}
                          />
                          <span className={styles.chapterScrim} />
                        </span>

                        <span className={styles.chapterContent}>
                          <span className={styles.chapterNum}>{chapter.chapter}</span>
                          <span className={styles.chapterTitle}>{chapter.title}</span>
                        </span>
                      </span>

                      {/* Thin honey-yellow outline following the exact Blog/Case Study card silhouette */}
                      <svg
                        className={styles.chapterOutline}
                        viewBox="0 0 1 1"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <path
                          d="M 0.165 0 H 0.935 Q 1 0 1 0.058 V 0.87 Q 1 0.892 0.985 0.908 L 0.895 0.988 Q 0.88 1 0.855 1 H 0.065 Q 0 1 0 0.942 V 0.155 Q 0 0.132 0.015 0.116 L 0.132 0.012 Q 0.148 0 0.165 0 Z"
                          fill="none"
                          stroke="var(--honey)"
                          strokeWidth="2.5"
                          vectorEffect="non-scaling-stroke"
                        />
                      </svg>
                    </button>
                  );
                })}
              </div>

              {/* Sliding downward golden indicator connecting active card to panel */}
              <span className={styles.activePointer} aria-hidden="true" />
            </div>

            {/* Connected full-width chapter content panel */}
            <div
              id="journey-chapter-panel"
              role="tabpanel"
              aria-labelledby={`journey-tab-${currentChapter.id}`}
              className={styles.chapterPanel}
            >
              <div className={styles.chapterPanelGrid}>
                {/* Left: Golden number, vertical divider, serif heading, historical text, optional Explore Chapter */}
                <div key={currentChapter.id} className={styles.chapterPanelText}>
                  <div className={styles.chapterPanelHead}>
                    <span className={styles.chapterPanelNum}>{currentChapter.chapter}</span>
                    <span className={styles.chapterPanelDivider} aria-hidden="true" />
                    <h3 className={styles.chapterPanelTitle}>{currentChapter.title}</h3>
                  </div>

                  <p className={styles.chapterPanelBody}>{currentChapter.description}</p>

                  {currentChapter.moreText && (
                    <>
                      <div
                        className={`${styles.chapterMoreWrap} ${chapterMoreOpen ? styles.chapterMoreOpen : ""}`}
                        aria-hidden={!chapterMoreOpen}
                      >
                        <div className={styles.chapterMoreInner}>
                          <p className={styles.chapterMoreBody}>{currentChapter.moreText}</p>
                        </div>
                      </div>

                      <button
                        type="button"
                        className={styles.chapterExploreBtn}
                        aria-expanded={chapterMoreOpen}
                        onClick={() => setChapterMoreOpen((prev) => !prev)}
                      >
                        <span>{chapterMoreOpen ? "Show Less" : "Explore Chapter"}</span>
                        <span
                          className={`${styles.chapterExploreArrow} ${chapterMoreOpen ? styles.chapterExploreArrowUp : ""}`}
                          aria-hidden="true"
                        >
                          &rarr;
                        </span>
                      </button>
                    </>
                  )}
                </div>

                {/* Right: Authentic UTMT photograph in exact UTMT silhouette */}
                <div className={styles.chapterPanelMedia}>
                  <PhotoAccents
                    dots={[
                      { color: "honey", size: 9, top: "-10px", left: "16px", delay: 180 },
                      { color: "slate", size: 6, top: "18%", right: "-10px", hideOnMobile: true, delay: 240 },
                      { color: "botanical", size: 7, bottom: "-10px", right: "22px", hideOnMobile: true, delay: 290 },
                    ]}
                  />
                  <figure key={currentChapter.id} className={styles.chapterPanelFigure}>
                    <div className={styles.chapterPanelFrame}>
                      <img
                        src={currentChapter.image}
                        alt={currentChapter.alt}
                        className={styles.chapterPanelImg}
                        style={{ objectPosition: currentChapter.position ?? "50% 35%" }}
                      />
                    </div>
                  </figure>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* 7 & 8. CONTINUOUS CONCLUSION (FEATURED HUMAN STORY + PHOTOGRAPHIC CTA BANNER + FOOTER WAVES) */}
      <div className={styles.conclusionFlow}>
        <span className={styles.conclusionWash} aria-hidden="true" />

        {/* 7. PEOPLE BEHIND THE WORK — Atar Singh Kaintura */}
        <section id="people" className={styles.people}>
          <div className={`container ${styles.peopleInner}`}>
            <figure className={styles.peopleMedia} data-reveal="fade" style={revealDelay(100)}>
              <PhotoAccents
                dots={[
                  { color: "botanical", size: 9, top: "-10px", right: "18px", delay: 180 },
                  { color: "slate", size: 7, top: "22%", left: "-12px", hideOnMobile: true, delay: 220 },
                  { color: "honey", size: 10, bottom: "-10px", left: "14px", hideOnMobile: true, delay: 260 },
                ]}
              />
              <div className={styles.peopleMediaFrame}>
                <img
                  src="/images/about/atar-singh-kaintura.jpg"
                  alt="Atar Singh Kaintura inspecting a wooden bee box"
                  width={900}
                  height={780}
                  loading="lazy"
                />
              </div>
            </figure>

            <div className={styles.peoplePanel} data-reveal style={revealDelay(180)}>
              <Eyebrow tone="light">People Behind the Work</Eyebrow>
              <h2 className={styles.peopleTitle}>
                Atar Singh <em>Kaintura</em>
              </h2>
              <p className={styles.peopleBody}>
                Behind UTMT Society’s impact are individuals who have dedicated their lives to working with communities on the ground.
              </p>
              <p className={styles.peopleBody}>
                Atar Singh Kaintura has been a cornerstone of UTMT’s field operations. His deep understanding of indigenous beekeeping and his ability to connect with farmers have played a crucial role in building trust and expanding the programme across regions.
              </p>

              <div className={`${styles.expand} ${peopleOpen ? styles.isOpen : ""}`} id="people-more">
                <div className={styles.expandInner}>
                  <p className={styles.peopleBody}>
                    Through patience, hands-on mentorship and unwavering commitment, he has helped countless farmers gain the confidence to adopt beekeeping and transform their livelihoods.
                  </p>
                </div>
              </div>

              <div className={styles.peopleAction}>
                <button
                  className={`${buttonStyles.button} ${buttonStyles.cream} ${styles.readMoreBtn}`}
                  type="button"
                  aria-expanded={peopleOpen}
                  aria-controls="people-more"
                  onClick={() => setPeopleOpen((prev) => !prev)}
                >
                  <span>{peopleOpen ? "Read Less" : "Read More"}</span>
                  <Icon
                    name="arrowUpRight"
                    size={16}
                    strokeWidth={1.8}
                    className={`${buttonStyles.arrow} ${peopleOpen ? styles.arrowExpanded : ""}`}
                  />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 8. JOIN OUR MISSION — WIDE PHOTOGRAPHIC CTA BANNER */}
        <section id="contact" className={styles.future}>
          <div className="container">
            <div className={styles.futureBanner} data-reveal="fade" style={revealDelay(100)}>
              <PhotoAccents
                dots={[
                  { color: "honey", size: 11, top: "-12px", left: "22px", delay: 180 },
                  { color: "slate", size: 7, top: "20%", right: "-12px", hideOnMobile: true, delay: 240 },
                  { color: "botanical", size: 8, bottom: "-12px", right: "28px", hideOnMobile: true, delay: 300 },
                ]}
              />
              <div className={styles.futureBannerFrame}>
                <img
                  src="/images/about/future-field-hives.jpg"
                  alt="Beekeeping boxes placed alongside cultivated fields in rural India"
                  width={1100}
                  height={825}
                  loading="lazy"
                  className={styles.futureBannerImg}
                />
                <div className={styles.futureBannerOverlay} aria-hidden="true" />
                <div className={styles.futureBannerContent}>
                  <div data-reveal="fade">
                    <Eyebrow tone="light">Join Our Mission</Eyebrow>
                  </div>
                  <h2 className={styles.futureTitle} data-reveal style={revealDelay(80)}>
                    Be Part of <em>Our Journey</em>
                  </h2>
                  <p className={styles.futureLead} data-reveal style={revealDelay(160)}>
                    When you support UTMT Society, you help empower farmers, protect indigenous bees and build sustainable rural communities.
                  </p>
                  <div className={styles.futureAction} data-reveal="fade" style={revealDelay(240)}>
                    <Button href="/donate-now" variant="honey">
                      Support Farmers &amp; Local Bees
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <FooterTransition className={styles.storyFooterHills} />
      </div>
    </div>
  );
}
