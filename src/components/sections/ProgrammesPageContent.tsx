"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ProgrammeIcon } from "@/components/icons/ProgrammeIcon";
import { GujaratProgrammeView } from "@/components/sections/GujaratProgrammeView";
import { FooterTransition } from "@/components/ui/FooterTransition";
import { PhotoAccents } from "@/components/ui/PhotoAccents";
import { programmeStates, type ProgrammeState, type ProgrammeStory } from "@/content/programmes";
import styles from "./ProgrammesPageContent.module.css";

function renderEmphasis(text: string): ReactNode {
  const parts = text.split(/\*([^*]+)\*/g);
  return parts.map((part, i) => (i % 2 === 1 ? <em key={i}>{part}</em> : part));
}

function renderBold(text: string): ReactNode {
  const parts = text.split(/\*([^*]+)\*/g);
  return parts.map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part));
}

export function ProgrammesPageContent() {
  const [activeId, setActiveId] = useState<ProgrammeState["id"]>("maharashtra");
  const [stateIn, setStateIn] = useState(false);
  const [openStory, setOpenStory] = useState<ProgrammeStory | null>(null);

  const heroVisualRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLButtonElement | null>(null);

  const activeState = programmeStates.find((s) => s.id === activeId) ?? programmeStates[0];

  const syncHash = useCallback(() => {
    const hash = window.location.hash.replace(/^#/, "").toLowerCase();
    const match = programmeStates.find((s) => s.id === hash);
    if (match) {
      setActiveId(match.id);
    } else if (!hash) {
      setActiveId("maharashtra");
    }
  }, []);

  useEffect(() => {
    syncHash();
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("popstate", syncHash);
    window.addEventListener("utmt:hashchange", syncHash);
    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("popstate", syncHash);
      window.removeEventListener("utmt:hashchange", syncHash);
    };
  }, [syncHash]);

  // Re-trigger gentle entrance + hero parallax on state change
  useEffect(() => {
    setStateIn(false);
    window.scrollTo(0, 0);
    const raf = requestAnimationFrame(() => setStateIn(true));

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ticking = false;
    const onScroll = () => {
      if (reduceMotion || ticking || !heroVisualRef.current) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const el = heroVisualRef.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        const y = Math.max(-20, Math.min(20, (window.innerHeight * 0.45 - r.top) * 0.06));
        el.style.setProperty("--py", `${y.toFixed(1)}px`);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [activeId]);

  return (
    <div className={[styles.pg, activeState.id === "gujarat" && styles.pgGujarat].filter(Boolean).join(" ")}>
      {/* Active State Content (driven by global Navbar dropdown & URL hash) */}
      <div className={[styles.statePanel, stateIn && styles.stateIn].filter(Boolean).join(" ")}>
        {activeState.id === "gujarat" ? (
          <GujaratProgrammeView />
        ) : (
        <div className={styles.pgState} key={activeState.id}>
          {/* Hero */}
          <section className={styles.hero} aria-labelledby={`${activeState.id}-hero-title`}>
            <div className={styles.heroBlob} aria-hidden="true" />
            <div className={`${styles.pgContainer} ${styles.heroGrid}`}>
              <div className={styles.heroCopy}>
                <p className={`${styles.eyebrow} ${styles.heroEyebrow}`} data-hero-in style={{ "--hd": "0ms" } as CSSProperties}>
                  {activeState.hero.eyebrow}
                  <span className={styles.eyebrowDot} aria-hidden="true" />
                </p>
                <h1
                  className={styles.heroTitle}
                  id={`${activeState.id}-hero-title`}
                  data-hero-in
                  style={{ "--hd": "90ms" } as CSSProperties}
                >
                  {activeState.hero.title}
                </h1>
                <p className={styles.heroText} data-hero-in style={{ "--hd": "180ms" } as CSSProperties}>
                  {renderEmphasis(activeState.hero.text)}
                </p>
                {activeState.hero.cta.href.startsWith("#") ? (
                  <a
                    className={styles.pgBtn}
                    href={activeState.hero.cta.href}
                    data-hero-in
                    style={{ "--hd": "270ms" } as CSSProperties}
                  >
                    <span>{activeState.hero.cta.label}</span>
                    <ProgrammeIcon name="arrow" className={styles.pgBtnArrow} />
                  </a>
                ) : (
                  <Link
                    className={styles.pgBtn}
                    href={activeState.hero.cta.href}
                    data-hero-in
                    style={{ "--hd": "270ms" } as CSSProperties}
                  >
                    <span>{activeState.hero.cta.label}</span>
                    <ProgrammeIcon name="arrow" className={styles.pgBtnArrow} />
                  </Link>
                )}
              </div>

              <div
                ref={heroVisualRef}
                className={styles.heroVisual}
                data-hero-in
                style={{ "--hd": "150ms" } as CSSProperties}
              >
                <PhotoAccents
                  dots={[
                    { color: "honey", size: 11, top: "10%", left: "6%", delay: 220 },
                    { color: "slate", size: 7, top: "18%", right: "-6px", hideOnMobile: true, delay: 260 },
                    { color: "botanical", size: 7, bottom: "8%", right: "8%", hideOnMobile: true, delay: 300 },
                  ]}
                />
                <img
                  className={styles.heroImg}
                  src={activeState.hero.image.src}
                  alt={activeState.hero.image.alt}
                  width={activeState.hero.image.width}
                  height={activeState.hero.image.height}
                  decoding="async"
                />
              </div>
            </div>
          </section>

          {/* Initiatives */}
          <section className={styles.pgSection} id="initiatives" aria-labelledby={`${activeState.id}-init-title`}>
            <div className={styles.pgContainer}>
              <h2 className={styles.pgTitle} id={`${activeState.id}-init-title`}>
                {activeState.initiatives.title}
              </h2>
              <ul className={styles.initGrid} role="list">
                {activeState.initiatives.items.map((it) => (
                  <li key={it.label} className={styles.initCard}>
                    <span className={styles.initIcon}>
                      <ProgrammeIcon name={it.icon} className={styles.pgIcon} />
                    </span>
                    <span className={styles.initLabel}>{it.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Featured Initiatives */}
          <section className={styles.pgSection} aria-labelledby={`${activeState.id}-feat-title`}>
            <div className={styles.pgContainer}>
              <h2 className={styles.pgTitle} id={`${activeState.id}-feat-title`}>
                {activeState.featured.title}
              </h2>
              <div className={styles.featuredGrid}>
                <div className={styles.hexes}>
                  <span
                    className={`${styles.dot} ${styles.dotHoney}`}
                    aria-hidden="true"
                    style={
                      {
                        "--l": `${activeState.featured.dots.honey.left}%`,
                        "--t": `${activeState.featured.dots.honey.top}%`,
                      } as CSSProperties
                    }
                  />
                  {activeState.featured.images[0] && (
                    <div
                      className={`${styles.hex} ${styles.hexLg}`}
                      style={
                        {
                          "--w": activeState.featured.images[0].width,
                          ...(activeState.featured.images[0].place
                            ? {
                                "--l": `${activeState.featured.images[0].place.left}%`,
                                "--t": `${activeState.featured.images[0].place.top}%`,
                              }
                            : {}),
                        } as CSSProperties
                      }
                    >
                      <img
                        className={styles.hexImg}
                        src={activeState.featured.images[0].src}
                        alt={activeState.featured.images[0].alt}
                        width={activeState.featured.images[0].width}
                        height={activeState.featured.images[0].height}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  )}
                  {activeState.featured.images[1] && (
                    <div
                      className={`${styles.hex} ${styles.hexSm}`}
                      style={
                        {
                          "--w": activeState.featured.images[1].width,
                          ...(activeState.featured.images[1].place
                            ? {
                                "--l": `${activeState.featured.images[1].place.left}%`,
                                "--t": `${activeState.featured.images[1].place.top}%`,
                              }
                            : {}),
                        } as CSSProperties
                      }
                    >
                      <img
                        className={styles.hexImg}
                        src={activeState.featured.images[1].src}
                        alt={activeState.featured.images[1].alt}
                        width={activeState.featured.images[1].width}
                        height={activeState.featured.images[1].height}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  )}
                  <span
                    className={`${styles.dot} ${styles.dotLeaf}`}
                    aria-hidden="true"
                    style={
                      {
                        "--l": `${activeState.featured.dots.leaf.left}%`,
                        "--t": `${activeState.featured.dots.leaf.top}%`,
                      } as CSSProperties
                    }
                  />
                </div>

                <span className={styles.featuredRule} aria-hidden="true" />

                <ol className={styles.featureList} role="list">
                  {activeState.featured.items.map((it, i) => (
                    <li key={it.title} className={styles.feature}>
                      <span className={styles.featureNum} aria-hidden="true">
                        {String(i + 1).padStart(2, "0")}.
                      </span>
                      <div>
                        <h3 className={styles.featureTitle}>{it.title}</h3>
                        <p className={styles.featureText}>{it.text}</p>
                        <Link className={styles.pgLink} href={it.link.href}>
                          <span>{it.link.label}</span>
                          <span className="visually-hidden">: {it.title}</span>
                          <ProgrammeIcon name="arrow" className={styles.pgLinkArrow} />
                        </Link>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          {/* Impact Banner (Maharashtra & Gujarat) */}
          {activeState.impactBanner && (
            <section className={styles.pgSection} aria-labelledby={`${activeState.id}-impact-title`}>
              <div className={styles.pgContainer}>
                <div className={styles.impact}>
                  <div className={styles.impactIntro}>
                    {activeState.impactBanner.eyebrow && (
                      <p className={styles.impactEyebrow}>{activeState.impactBanner.eyebrow}</p>
                    )}
                    <h2 className={styles.impactTitle} id={`${activeState.id}-impact-title`}>
                      {activeState.impactBanner.title}
                    </h2>
                    <p className={styles.impactText}>{activeState.impactBanner.text}</p>
                  </div>

                  <div className={styles.impactMedia}>
                    <img
                      className={styles.impactImg}
                      src={activeState.impactBanner.image.src}
                      alt={activeState.impactBanner.image.alt}
                      width={activeState.impactBanner.image.width}
                      height={activeState.impactBanner.image.height}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <ul className={styles.impactPoints} role="list">
                    {activeState.impactBanner.points.map((pt) => (
                      <li key={pt.label} className={styles.impactPoint}>
                        <span className={styles.impactIcon}>
                          <ProgrammeIcon name={pt.icon} className={styles.pgIcon} />
                        </span>
                        <span>{pt.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          )}

          {/* Impact Story (Madhya Pradesh) */}
          {activeState.impactStory && (
            <section className={styles.pgSection} aria-labelledby={`${activeState.id}-story-title`}>
              <div className={styles.pgContainer}>
                <div className={`${styles.impact} ${styles.story}`}>
                  <div className={styles.storyIntro}>
                    <p className={styles.impactEyebrow}>{activeState.impactStory.eyebrow}</p>
                    <h2 className={styles.impactTitle} id={`${activeState.id}-story-title`}>
                      {activeState.impactStory.title}
                    </h2>
                    <p className={styles.storyText}>{activeState.impactStory.text}</p>
                    <button
                      type="button"
                      className={`${styles.pgLink} ${styles.storyLink}`}
                      onClick={(e) => {
                        returnFocusRef.current = e.currentTarget;
                        setOpenStory(activeState.impactStory!.story);
                      }}
                    >
                      <span>{activeState.impactStory.linkLabel}</span>
                      <ProgrammeIcon name="arrow" className={styles.pgLinkArrow} />
                    </button>
                  </div>

                  <div className={styles.storyMedia}>
                    <img
                      className={styles.impactImg}
                      src={activeState.impactStory.image.src}
                      alt={activeState.impactStory.image.alt}
                      width={activeState.impactStory.image.width}
                      height={activeState.impactStory.image.height}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className={styles.storyImpact}>
                    <h3 className={styles.storyImpactTitle}>{activeState.impactStory.impact.title}</h3>
                    <ul className={styles.storyTiles} role="list">
                      {activeState.impactStory.impact.items.map((tile) => (
                        <li key={tile.label} className={styles.storyTile}>
                          <span className={styles.storyTileIcon}>
                            <ProgrammeIcon name={tile.icon} className={styles.pgIcon} />
                          </span>
                          <span>{tile.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Impact Highlights */}
          <section className={styles.highlights} aria-labelledby={`${activeState.id}-hi-title`}>
            <div className={styles.pgContainer}>
              <h2 className="visually-hidden" id={`${activeState.id}-hi-title`}>
                {activeState.highlights.title}
              </h2>
              <ul className={styles.hiGrid} role="list">
                {activeState.highlights.items.map((hi) => (
                  <li key={hi.label} className={styles.hiCard}>
                    <span className={styles.hiIcon}>
                      <ProgrammeIcon name={hi.icon} className={styles.pgIcon} />
                    </span>
                    <span className={styles.hiLabel}>{hi.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
        )}
      </div>

      {/* Story Modal (Madhya Pradesh -> Read Her Story) */}
      {openStory && (
        <StoryModal
          story={openStory}
          onClose={() => {
            setOpenStory(null);
            returnFocusRef.current?.focus();
          }}
        />
      )}

      {activeState.id !== "gujarat" && <FooterTransition />}
    </div>
  );
}

function StoryModal({ story, onClose }: { story: ProgrammeStory; onClose: () => void }) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <div className={`${styles.smRoot} ${styles.smOpen}`} role="dialog" aria-modal="true" aria-labelledby="sm-title">
      <div className={styles.smOverlay} onClick={onClose} />
      <div className={styles.smDialog}>
        <button ref={closeBtnRef} type="button" className={styles.smClose} aria-label="Close story" onClick={onClose}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        <div className={styles.smScroll}>
          <header className={styles.smHero}>
            <div>
              <span className={styles.smLabel}>
                <span className={styles.smLabelDot} aria-hidden="true" />
                {story.label}
              </span>
              <h2 className={styles.smTitle} id="sm-title">
                {story.title}
              </h2>
              <p className={styles.smByline}>{story.byline}</p>
            </div>
            <div className={styles.smHeroMedia}>
              <img
                src={story.image.src}
                alt={story.image.alt}
                style={{ objectPosition: story.image.focus }}
              />
            </div>
          </header>

          <ul className={styles.smHls} role="list">
            {story.highlights.map((h) => (
              <li key={h.text} className={styles.smHl}>
                <span className={styles.smHlIcon}>
                  <ProgrammeIcon name={h.icon} className={styles.smIcon} />
                </span>
                <span>{h.text}</span>
              </li>
            ))}
          </ul>

          <div className={styles.smCols}>
            {story.columns.map((col) => (
              <div key={col.title} className={styles.smCol}>
                <h3 className={styles.smH}>{col.title}</h3>
                {col.text.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            ))}
          </div>

          <figure className={styles.smQuote}>
            <p className={styles.smQuoteLead}>{story.quote.lead}</p>
            <blockquote className={styles.smQuoteText}>
              <p>“{story.quote.text}”</p>
            </blockquote>
            <figcaption className={styles.smQuoteBy}>— {story.quote.by}</figcaption>
          </figure>

          <div className={styles.smJourney}>
            <h3 className={styles.smH}>{story.journey.title}</h3>
            <p>{renderBold(story.journey.text)}</p>
            <div className={styles.smBoxes} aria-hidden="true">
              {[0, 1, 2].map((b) => (
                <span key={b} className={styles.smBox}>
                  <ProgrammeIcon name="hive" className={styles.smIcon} />
                </span>
              ))}
            </div>
          </div>

          <div className={styles.smClosing}>
            <h3 className={styles.smH}>{story.closing.title}</h3>
            <ul className={styles.smChips} role="list">
              {story.closing.crops.map((crop) => (
                <li key={crop}>{crop}</li>
              ))}
            </ul>
            {story.closing.text.map((p, i) => (
              <p key={i}>{renderBold(p)}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
