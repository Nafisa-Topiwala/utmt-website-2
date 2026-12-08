"use client";

import { useState } from "react";
import styles from "./AwardsAccordion.module.css";

type AwardItem = {
  id: string;
  year: string;
  title: string;
  description: string;
  date?: string;
  dateTime?: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
  href?: string;
  hrefLabel?: string;
};

const AWARDS: AwardItem[] = [
  {
    id: "hcl-2020",
    year: "2020",
    title: "HCL Foundation Grant – 2020",
    description: "UTMT Society received an HCL Foundation grant of ₹5 crore.",
    date: "March 6, 2020",
    dateTime: "2020-03-06",
    image: "/images/media/award-hcl-2020.jpg",
    imageAlt: "HCL Foundation Grant 2020 award ceremony on stage",
    imagePosition: "50% 26%",
    href: "https://www.news18.com/news/press-release/under-the-mango-tree-society-wins-hcl-foundation-grant-of-5-crores-2528309.html",
    hrefLabel: "Read Coverage",
  },
  {
    id: "bpr-2016",
    year: "2016",
    title: "Beekeeping for Poverty Reduction Award – 2016",
    description:
      "Recognition from the Asian Apiculture Association (AAA) and Highland Agriculture Research and Development Enterprise (HARDEN), Nepal.",
    image: "/images/media/award-bpr-2016.jpg",
    imageAlt: "Beekeeping for Poverty Reduction Award 2016 trophy",
    imagePosition: "50% 24%",
  },
  {
    id: "world-bank-2013",
    year: "2013",
    title: "World Bank Development Marketplace Award – 2013",
    description:
      "Recognised through the India Development Marketplace initiative funded by the World Bank Group.",
    date: "May 2, 2013",
    dateTime: "2013-05-02",
    image: "/images/media/award-world-bank-2013.jpg",
    imageAlt: "An Indian beekeeper holding a honeycomb frame in the field",
    imagePosition: "50% 30%",
    href: "https://www.thehindubusinessline.com/news/20-social-enterprises-get-world-bank-grant/article23121576.ece",
    hrefLabel: "Read Coverage",
  },
];

function CalendarIcon() {
  return (
    <svg className={styles.calIcon} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4M8 14h2M12 14h2M8 17h2" />
    </svg>
  );
}

export function AwardsAccordion() {
  const [activeId, setActiveId] = useState<string>(AWARDS[0].id);

  return (
    <div className={styles.accordion} id="awards-list" role="region" aria-label="UTMT Society Awards and Recognition">
      {AWARDS.map((award) => {
        const isActive = award.id === activeId;
        const panelContentId = `award-panel-${award.id}`;

        return (
          <article
            key={award.id}
            className={`${styles.panel} ${isActive ? styles.panelActive : styles.panelCollapsed}`}
          >
            <div className={styles.panelInner}>
              <img
                src={award.image}
                alt={award.imageAlt}
                className={styles.panelImage}
                style={{ objectPosition: award.imagePosition }}
                loading="lazy"
              />
              <div className={styles.panelScrim} aria-hidden="true" />

              <button
                type="button"
                className={styles.panelTrigger}
                aria-expanded={isActive}
                aria-controls={panelContentId}
                aria-label={`${award.year}: ${award.title}`}
                onClick={() => setActiveId(award.id)}
              />

              {/* Collapsed summary bar */}
              <div className={styles.collapsedBar} aria-hidden={isActive}>
                <span className={styles.collapsedYear}>{award.year}</span>
                <span className={styles.collapsedArrow} aria-hidden="true">
                  &rarr;
                </span>
              </div>

              {/* Expanded exhibition details */}
              <div
                id={panelContentId}
                className={styles.expandedWrap}
                aria-hidden={!isActive}
              >
                <div className={styles.expandedInner}>
                  <p className={styles.expandedYear}>{award.year}</p>
                  <h3 className={styles.expandedTitle}>{award.title}</h3>
                  <p className={styles.expandedDesc}>{award.description}</p>
                  {(award.date || award.href) && (
                    <div className={styles.expandedMeta}>
                      {award.date && (
                        <p className={styles.expandedDate}>
                          <CalendarIcon />
                          <time dateTime={award.dateTime}>{award.date}</time>
                        </p>
                      )}
                      {award.href && (
                        <a
                          href={award.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={isActive ? 0 : -1}
                          className={styles.expandedLink}
                          aria-label={`${award.hrefLabel}: ${award.title} (opens in a new tab)`}
                        >
                          {award.hrefLabel} <span className={styles.linkArrow} aria-hidden="true">&rarr;</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
