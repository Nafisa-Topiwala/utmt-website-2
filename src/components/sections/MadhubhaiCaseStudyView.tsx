"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icons/Icon";
import { ReadingProgress } from "@/components/motion/ReadingProgress";
import { EditorialBand } from "@/components/ui/EditorialBand";
import { FooterTransition } from "@/components/ui/FooterTransition";
import { PhotoAccents } from "@/components/ui/PhotoAccents";
import type { CaseStudy } from "@/content/caseStudies";
import type { CaseStudyStory } from "@/content/caseStudyStories";
import styles from "./MadhubhaiCaseStudyView.module.css";

type MadhubhaiCaseStudyViewProps = {
  study: CaseStudy;
  story: CaseStudyStory;
  index: number;
  total: number;
  nextStudy: CaseStudy;
  nextIndex: number;
  onBack: () => void;
  onNavigate: (id: string) => void;
};

function padNum(n: number) {
  return String(n + 1).padStart(2, "0");
}

function mapMetaIcon(iconName: string) {
  if (iconName === "person") return <Icon name="user" size={15} strokeWidth={1.6} />;
  if (iconName === "pin") return <Icon name="mapPin" size={15} strokeWidth={1.6} />;
  if (iconName === "cap") return <Icon name="award" size={15} strokeWidth={1.6} />;
  return <Icon name="calendar" size={15} strokeWidth={1.6} />;
}

export function MadhubhaiCaseStudyView({
  study,
  story,
  index,
  total,
  nextStudy,
  nextIndex,
  onBack,
  onNavigate,
}: MadhubhaiCaseStudyViewProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const [reachedSteps, setReachedSteps] = useState<number[]>([0]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setReachedSteps([0]);
  }, [study.id]);

  // Smoothly draw the vertical timeline line and highlight milestone dots on scroll
  useEffect(() => {
    const timeline = timelineRef.current;
    const fill = fillRef.current;
    if (!timeline || !fill) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const milestones = Array.from(timeline.querySelectorAll<HTMLElement>("[data-milestone]"));

    if (reduceMotion) {
      fill.style.transform = "scaleY(1)";
      setReachedSteps(milestones.map((_, idx) => idx));
      return;
    }

    let rafId = 0;

    const updateTimeline = () => {
      rafId = 0;
      const rect = timeline.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const triggerY = vh * 0.66;
      const totalHeight = Math.max(1, rect.height);
      const progress = Math.max(0, Math.min(1, (triggerY - rect.top) / totalHeight));
      fill.style.transform = `scaleY(${progress.toFixed(4)})`;

      const activeIndices: number[] = [];
      milestones.forEach((el, idx) => {
        if (el.getBoundingClientRect().top <= vh * 0.72) {
          activeIndices.push(idx);
        }
      });

      setReachedSteps((prev) => {
        const merged = Array.from(new Set([...prev, ...activeIndices]));
        return merged.length === prev.length ? prev : merged;
      });
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateTimeline);
    };

    updateTimeline();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [study.id]);

  return (
    <section
      className={`${styles.page} ${styles.pageMadhubhai}`}
      aria-labelledby="cs-article-title"
    >
      <ReadingProgress />

      {/* Soft photographic colour extension across all Case Studies */}
      <div className={styles.madhuAtmosphere} aria-hidden="true" />

      <div className={`container ${styles.inner}`} key={study.id}>
        {/* Top bar: Back to Case Studies */}
        <div className={styles.topRow}>
          <button type="button" onClick={onBack} className={styles.backLink}>
            <Icon name="arrowLeft" size={15} strokeWidth={1.9} className={styles.backIcon} />
            <span>Back to Case Studies</span>
          </button>
        </div>

        {/* Brand-shaped Hero Photograph */}
        <div className={styles.heroStage}>
          <EditorialBand />
          <PhotoAccents
            dots={[
              { color: "honey", size: 10, top: "-12px", right: "26px", delay: 180 },
              { color: "slate", size: 6, top: "18px", left: "-8px", hideOnMobile: true, delay: 220 },
              { color: "botanical", size: 7, bottom: "-12px", left: "26px", hideOnMobile: true, delay: 260 },
            ]}
          />

          <div className={`${styles.heroCard} ${styles.heroCardMadhubhai}`}>
            <img
              src={study.hero.src}
              alt={study.hero.alt}
              className={styles.heroImage}
              style={{ objectPosition: study.hero.focus || "40% 25%" }}
            />
            <div className={styles.heroScrim} aria-hidden="true" />

            <div className={styles.heroContent}>
              <span className={styles.region}>{study.state}</span>
              <h1 id="cs-article-title" className={styles.title}>
                {study.title}
              </h1>
              {study.meta.length > 0 && (
                <p className={styles.meta}>
                  {study.meta.map((m, i) => (
                    <span key={m.text} className={styles.metaGroup}>
                      {i > 0 && (
                        <span className={styles.metaSep} aria-hidden="true">
                          &middot;
                        </span>
                      )}
                      <span className={styles.metaItem}>
                        {mapMetaIcon(m.icon)}
                        <span>{m.text}</span>
                      </span>
                    </span>
                  ))}
                </p>
              )}
            </div>
          </div>

          <div
            className={styles.heroCornerBottomRight}
            aria-label={`Story ${padNum(index)} of ${padNum(total - 1)}`}
          >
            <span className={styles.cornerNumber}>{padNum(index)}</span>
            <span className={styles.cornerSub}>OF {padNum(total - 1)}</span>
          </div>
        </div>

        {/* Introduction */}
        <div className={styles.introSingle}>
          <div className={styles.leadBlock}>
            <span className={styles.leadAccent} aria-hidden="true" />
            <p className={styles.leadText}>{story.lead}</p>
          </div>
          <p className={styles.introParagraph}>{story.introParagraph}</p>
        </div>

        {/* Journey of Change — Vertical Editorial Timeline */}
        <section className={styles.journeySection} aria-labelledby="journey-heading">
          <h2 id="journey-heading" className={styles.journeyHeading}>
            {story.journeyHeadingPrefix}
            <em>{story.journeyHeadingEm}</em>
          </h2>

          <div ref={timelineRef} className={styles.timeline}>
            <div className={styles.timelineRail} aria-hidden="true">
              <span ref={fillRef} className={styles.timelineFill} />
            </div>

            {story.milestones.map((m, idx) => (
              <article
                key={m.label}
                data-milestone=""
                className={`${styles.milestone} ${m.highlight ? styles.milestoneHighlight : ""} ${
                  reachedSteps.includes(idx) ? styles.milestoneActive : ""
                }`}
              >
                <span className={styles.milestoneDot} aria-hidden="true" />
                <p className={styles.milestoneLabel}>{m.label}</p>
                <h3 className={styles.milestoneTitle}>{m.title}</h3>

                {m.statFeature && (
                  <div className={styles.statFeature}>
                    <strong className={styles.statFeatureValue}>{m.statFeature.value}</strong>
                    <span className={styles.statFeatureLabel}>{m.statFeature.label}</span>
                  </div>
                )}

                {m.paragraphs.map((p) => (
                  <p key={p.slice(0, 40)} className={styles.paragraph}>
                    {p}
                  </p>
                ))}

                {m.photo && (
                  <figure className={styles.photoFigure}>
                    <div className={styles.photoFrame}>
                      <img src={m.photo.src} alt={m.photo.alt} className={styles.photoImg} loading="lazy" />
                    </div>
                    {m.photo.caption && <figcaption className={styles.photoCaption}>{m.photo.caption}</figcaption>}
                  </figure>
                )}

                {m.statsStrip && m.statsStrip.length > 0 && (
                  <dl
                    className={styles.statsStrip}
                    style={{ "--cols": m.statsStrip.length } as React.CSSProperties}
                  >
                    {m.statsStrip.map((cell) => (
                      <div key={cell.label} className={styles.statCell}>
                        <dt className={styles.statCellLabel}>{cell.label}</dt>
                        <dd className={styles.statCellValue}>{cell.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                {m.paragraphsAfter?.map((p) => (
                  <p key={p.slice(0, 40)} className={styles.paragraph}>
                    {p}
                  </p>
                ))}

                {m.quote && <blockquote className={styles.inlineQuote}>{m.quote}</blockquote>}
              </article>
            ))}
          </div>
        </section>

        {/* Closing Editorial Pull Quote */}
        {story.closingQuote && (
          <figure className={styles.closingQuoteWrap} data-reveal="">
            <span className={styles.closingQuoteMark} aria-hidden="true">
              “
            </span>
            <blockquote className={styles.closingQuoteText}>{story.closingQuote.text}</blockquote>
            <figcaption className={styles.closingQuoteBy}>&mdash; {story.closingQuote.by}</figcaption>
          </figure>
        )}

        {/* Bottom Attribution & Next Case Study Navigation */}
        <footer className={styles.articleFooter}>
          <div className={styles.authorBox}>
            <span className={styles.authorAvatar} aria-hidden="true">
              <Icon name="user" size={20} strokeWidth={1.6} />
            </span>
            <div>
              <p className={styles.authorName}>{study.footer.name}</p>
              <p className={styles.authorCohort}>{study.footer.sub}</p>
            </div>
          </div>

          <a
            href={`#story/${nextStudy.id}`}
            className={styles.nextCard}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey) return;
              e.preventDefault();
              onNavigate(nextStudy.id);
            }}
          >
            <div className={styles.nextThumb}>
              <img
                src={nextStudy.cardImage.src}
                alt=""
                className={styles.nextThumbImg}
                style={{ objectPosition: "50% 20%" }}
              />
            </div>
            <div className={styles.nextBody}>
              <span className={styles.nextLabel}>
                {padNum(nextIndex)} &middot; {nextStudy.state}
              </span>
              <span className={styles.nextTitle}>{nextStudy.title}</span>
              <span className={styles.nextCta}>
                <span>Read Next Case Study</span>
                <Icon name="arrowRight" size={15} strokeWidth={2} className={styles.nextArrow} />
              </span>
            </div>
          </a>
        </footer>
      </div>

      <FooterTransition />
    </section>
  );
}
