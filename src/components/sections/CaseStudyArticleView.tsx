"use client";

import { useEffect, useRef } from "react";
import { CaseStudyIcon } from "@/components/icons/CaseStudyIcon";
import { Icon } from "@/components/icons/Icon";
import { MadhubhaiCaseStudyView } from "@/components/sections/MadhubhaiCaseStudyView";
import { caseStudyStories } from "@/content/caseStudyStories";
import { ReadingProgress } from "@/components/motion/ReadingProgress";
import { FooterTransition } from "@/components/ui/FooterTransition";
import { PhotoAccents } from "@/components/ui/PhotoAccents";
import type { CaseStudy, CaseStudySection } from "@/content/caseStudies";
import styles from "./CaseStudyArticleView.module.css";

type CaseStudyArticleViewProps = {
  study: CaseStudy;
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

export function CaseStudyArticleView({
  study,
  index,
  total,
  nextStudy,
  nextIndex,
  onBack,
  onNavigate,
}: CaseStudyArticleViewProps) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [study.id]);

  const story = caseStudyStories[study.id];
  if (story) {
    return (
      <MadhubhaiCaseStudyView
        study={study}
        story={story}
        index={index}
        total={total}
        nextStudy={nextStudy}
        nextIndex={nextIndex}
        onBack={onBack}
        onNavigate={onNavigate}
      />
    );
  }

  return (
    <section ref={rootRef} className={styles.page} aria-labelledby="cs-article-title">
      <ReadingProgress />

      {/* Organic background composition: exact match to Blog inner pages */}
      <svg
        className={styles.atmosphere}
        viewBox="0 0 1440 1400"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="cs-article-honey-ul" x1="0" y1="0" x2="0.85" y2="0.85">
            <stop offset="0%" stopColor="#E6C369" stopOpacity="0.34" />
            <stop offset="44%" stopColor="#F1D68D" stopOpacity="0.22" />
            <stop offset="78%" stopColor="#F8EAC5" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#FAF5E9" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="cs-article-honey-ml" x1="0" y1="0.35" x2="0.85" y2="0.65">
            <stop offset="0%" stopColor="#F1D68D" stopOpacity="0.32" />
            <stop offset="52%" stopColor="#F8EAC5" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#FAF5E9" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="cs-article-botanical-lr" x1="0.15" y1="0.15" x2="1" y2="1">
            <stop offset="0%" stopColor="#FAF5E9" stopOpacity="0" />
            <stop offset="48%" stopColor="#DCE8BE" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#C7D89E" stopOpacity="0.48" />
          </linearGradient>
        </defs>
        <path
          d="M0 0H760C590 140 420 280 280 460C160 615 70 720 0 760Z"
          fill="url(#cs-article-honey-ul)"
        />
        <path
          d="M0 540C200 600 360 720 470 890C560 1030 680 1170 840 1290H0Z"
          fill="url(#cs-article-honey-ml)"
        />
        <path
          d="M1440 1400V680C1220 750 1010 870 820 1020C640 1160 440 1290 220 1400Z"
          fill="url(#cs-article-botanical-lr)"
        />
      </svg>

      <div className={`container ${styles.inner}`} key={study.id}>
        {/* Top bar: Back to Case Studies & 01 / 06 counter */}
        <div className={styles.topRow}>
          <button type="button" onClick={onBack} className={styles.backLink}>
            <Icon name="arrowLeft" size={15} strokeWidth={1.9} className={styles.backIcon} />
            <span>Back to Case Studies</span>
          </button>
          <span className={styles.counter}>
            {padNum(index)} / {padNum(total - 1)}
          </span>
        </div>

        {/* Brand-shaped Hero Photograph */}
        <div className={styles.heroCard}>
          <PhotoAccents
            dots={[
              { color: "honey", size: 10, top: "-10px", right: "26px", delay: 180 },
              { color: "slate", size: 6, top: "18px", left: "-8px", hideOnMobile: true, delay: 220 },
              { color: "botanical", size: 7, bottom: "-10px", left: "26px", hideOnMobile: true, delay: 260 },
            ]}
          />
          <img
            src={study.hero.src}
            alt={study.hero.alt}
            className={styles.heroImage}
            style={{ objectPosition: study.hero.focus || "50% 30%" }}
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
                        |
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

        {/* Full-width Editorial Introduction */}
        <section className={styles.introSingle}>
          <div className={styles.leadBlock}>
            <span className={styles.leadAccent} aria-hidden="true" />
            <p className={styles.leadText}>{study.headline}</p>
          </div>
          <p className={styles.introNote}>{study.intro}</p>
        </section>

        {/* Three-column Highlights Strip (minimal icons & botanical accents) */}
        {study.highlights.length > 0 && (
          <ul className={styles.highlightsRow} role="list" aria-label="Key highlights">
            {study.highlights.map((h) => (
              <li key={h.title} className={styles.highlightItem}>
                <span className={styles.highlightIcon} aria-hidden="true">
                  <CaseStudyIcon name={h.icon} className={styles.csSvg} />
                </span>
                <div>
                  <h2 className={styles.highlightTitle}>{h.title}</h2>
                  <p className={styles.highlightText}>{h.text}</p>
                </div>
              </li>
            ))}
          </ul>
        )}

        {/* Editorial Quotation (exact Blog quotation component) */}
        {study.quote && (
          <blockquote className={styles.quote}>
            <span className={styles.quoteMark} aria-hidden="true">
              “
            </span>
            <span className={styles.quoteDivider} aria-hidden="true" />
            <div>
              <p className={styles.quoteText}>{study.quote.text}</p>
              {study.quote.by && <footer className={styles.quoteAttribution}>— {study.quote.by}</footer>}
            </div>
          </blockquote>
        )}

        {/* Case-study specific story & impact sections */}
        {study.sections.map((section) => (
          <EditorialSection key={section.title} section={section} />
        ))}

        {/* Looking Ahead (if not already rendered inside farmIncome) */}
        {study.lookingAhead && (
          <section className={styles.lookingAhead}>
            <h2 className={styles.sectionHeading}>
              <span className={styles.sectionBar} aria-hidden="true" />
              <span>Looking Ahead</span>
            </h2>
            <p className={styles.paragraph}>{study.lookingAhead.text}</p>
          </section>
        )}

        {/* Bottom Individual Info & Next Case Study Preview */}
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
                {padNum(nextIndex)} · {nextStudy.state}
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

function EditorialSection({ section }: { section: CaseStudySection }) {
  if (section.type === "farmIncome") {
    return (
      <section className={`${styles.altBlock} ${styles.altBlockReverse}`}>
        <div className={styles.altText}>
          <div className={styles.storySection}>
            <h2 className={styles.sectionHeading}>
              <span className={styles.sectionBar} aria-hidden="true" />
              <span>{section.title}</span>
            </h2>
            <p className={styles.paragraph}>{section.text}</p>
          </div>

          <div className={styles.evidenceBlock}>
            <p className={styles.evidenceLabel}>{section.income.label}</p>
            <div className={styles.compareRow}>
              <div className={styles.compareItem}>
                <strong className={styles.statValue}>{section.income.from.value}</strong>
                <span className={styles.statMeta}>{section.income.from.period}</span>
              </div>
              <Icon name="arrowRight" size={16} strokeWidth={1.8} className={styles.compareArrow} />
              <div className={`${styles.compareItem} ${styles.compareItemHighlight}`}>
                <strong className={styles.statValue}>{section.income.to.value}</strong>
                <span className={styles.statMeta}>{section.income.to.period}</span>
              </div>
            </div>
          </div>

          {section.lookingAhead && (
            <div className={styles.storySection}>
              <h2 className={styles.sectionHeading}>
                <span className={styles.sectionBar} aria-hidden="true" />
                <span>Looking Ahead</span>
              </h2>
              <p className={styles.paragraph}>{section.lookingAhead.text}</p>
            </div>
          )}
        </div>

        <figure className={`${styles.altFigure} ${styles.altFigureShadow}`}>
          <div className={styles.silhouetteFrame}>
            <img
              src={section.image.src}
              alt={section.image.alt}
              className={styles.frameImg}
              style={{ objectPosition: "50% 45%" }}
            />
          </div>
        </figure>
      </section>
    );
  }

  if (section.type === "farmStats") {
    const maxVal = Math.max(...section.chart.bars.map((b) => parseFloat(b.value.replace(/[^\d.]/g, ""))));
    return (
      <section className={styles.sectionsGrid}>
        <div className={styles.storySection}>
          <h2 className={styles.sectionHeading}>
            <span className={styles.sectionBar} aria-hidden="true" />
            <span>{section.title}</span>
          </h2>
          <p className={styles.paragraph}>{section.text}</p>
          <ul className={styles.statList} role="list">
            {section.stats.map((st) => (
              <li key={st.label} className={styles.statRow}>
                <span className={styles.statIcon} aria-hidden="true">
                  <CaseStudyIcon name={st.icon} className={styles.csSvg} />
                </span>
                <strong className={styles.statValue}>{st.value}</strong>
                <span className={styles.statMeta}>{st.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.evidencePanel}>
          <p className={styles.evidenceTitle}>
            {section.chart.title} <span className={styles.evidenceUnit}>{section.chart.unit}</span>
          </p>
          <div className={styles.barsRow}>
            {section.chart.bars.map((bar, i) => {
              const pct = Math.round((parseFloat(bar.value.replace(/[^\d.]/g, "")) / maxVal) * 100);
              return (
                <div key={bar.label} className={styles.barItem}>
                  <strong className={styles.statValue}>{bar.value}</strong>
                  <div className={styles.barTrack}>
                    <span
                      className={`${styles.barFill} ${i === 1 ? styles.barFillActive : ""}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className={styles.statMeta}>{bar.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  if (section.type === "statsCard") {
    return (
      <section className={styles.sectionsGrid}>
        <div className={styles.storySection}>
          <h2 className={styles.sectionHeading}>
            <span className={styles.sectionBar} aria-hidden="true" />
            <span>{section.title}</span>
          </h2>
          <p className={styles.paragraph}>{section.text}</p>
          {section.note && (
            <p className={styles.evidenceNote}>
              <CaseStudyIcon name={section.note.icon} className={styles.noteIcon} />
              <span>{section.note.text}</span>
            </p>
          )}
        </div>

        <div className={styles.evidencePanel}>
          <ul className={styles.statList} role="list">
            {section.stats.map((st) => (
              <li key={st.label} className={styles.statRow}>
                <span className={styles.statIcon} aria-hidden="true">
                  <CaseStudyIcon name={st.icon} className={styles.csSvg} />
                </span>
                <strong className={styles.statValue}>{st.value}</strong>
                <span className={styles.statMeta}>{st.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  if (section.type === "iconList") {
    return (
      <section className={styles.sectionsGrid}>
        <div className={styles.storySection}>
          <h2 className={styles.sectionHeading}>
            <span className={styles.sectionBar} aria-hidden="true" />
            <span>{section.title}</span>
          </h2>
          <p className={styles.paragraph}>{section.text}</p>
        </div>

        <ul className={styles.evidencePanelList} role="list">
          {section.items.map((item) => (
            <li key={item.label} className={styles.statRow}>
              <span className={styles.statIcon} aria-hidden="true">
                <CaseStudyIcon name={item.icon} className={styles.csSvg} />
              </span>
              <span className={styles.statLabelStrong}>{item.label}</span>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  if (section.type === "statCards") {
    return (
      <section className={styles.sectionsGrid}>
        <div className={styles.storySection}>
          <h2 className={styles.sectionHeading}>
            <span className={styles.sectionBar} aria-hidden="true" />
            <span>{section.title}</span>
          </h2>
          <p className={styles.paragraph}>{section.text}</p>
        </div>

        <div className={styles.evidencePanel}>
          <ul className={styles.statList} role="list">
            {section.cards.map((c) => (
              <li key={c.label} className={styles.statRow}>
                <span className={styles.statIcon} aria-hidden="true">
                  <CaseStudyIcon name={c.icon} className={styles.csSvg} />
                </span>
                <span className={styles.statLabelStrong}>{c.label}</span>
                <strong className={styles.statValue}>{c.value}</strong>
                <span className={styles.statMeta}>{c.sub}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  // compare
  const c = section.compare;
  return (
    <section className={styles.sectionsGrid}>
      <div className={styles.storySection}>
        <h2 className={styles.sectionHeading}>
          <span className={styles.sectionBar} aria-hidden="true" />
          <span>{section.title}</span>
        </h2>
        <p className={styles.paragraph}>{section.text}</p>
        {section.note && (
          <p className={styles.evidenceNote}>
            <CaseStudyIcon name={section.note.icon} className={styles.noteIcon} />
            <span>{section.note.text}</span>
          </p>
        )}
      </div>

      <div className={styles.evidencePanel}>
        <div className={styles.evidenceHeaderRow}>
          <span className={styles.statIcon} aria-hidden="true">
            <CaseStudyIcon name={c.icon} className={styles.csSvg} />
          </span>
          <span className={styles.statLabelStrong}>{c.label}</span>
        </div>
        <div className={styles.compareRow}>
          <div className={styles.compareItem}>
            <strong className={styles.statValue}>
              {c.from.value} {c.from.unit}
            </strong>
            <span className={styles.statMeta}>{c.from.note}</span>
          </div>
          <Icon name="arrowRight" size={16} strokeWidth={1.8} className={styles.compareArrow} />
          <div className={`${styles.compareItem} ${styles.compareItemHighlight}`}>
            <strong className={styles.statValue}>
              {c.to.value} {c.to.unit}
            </strong>
            <span className={styles.statMeta}>{c.to.note}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
