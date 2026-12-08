"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState, type MouseEvent } from "react";
import { Icon } from "@/components/icons/Icon";
import { Button } from "@/components/ui/Button";
import { EditorialBand } from "@/components/ui/EditorialBand";
import { FooterTransition } from "@/components/ui/FooterTransition";
import { PhotoAccents } from "@/components/ui/PhotoAccents";
import styles from "./StoryCarousel.module.css";

const TRANSITION_MS = 740;

/** Exact cubic-bezier(0.65, 0, 0.35, 1) solver for smooth, zero-bounce easing. */
function easeInOutCubicBezier(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  const p1x = 0.65;
  const p2x = 0.35;
  const sampleX = (u: number) => 3 * (1 - u) * (1 - u) * u * p1x + 3 * (1 - u) * u * u * p2x + u * u * u;
  const sampleDerivX = (u: number) => 3 * (1 - u) * (1 - u) * p1x + 6 * (1 - u) * u * (p2x - p1x) + 3 * u * u * (1 - p2x);
  let u = t;
  for (let i = 0; i < 6; i++) {
    const err = sampleX(u) - t;
    if (Math.abs(err) < 1e-5) break;
    const d = sampleDerivX(u);
    if (Math.abs(d) < 1e-5) break;
    u -= err / d;
  }
  return 3 * (1 - u) * (1 - u) * u * 0 + 3 * (1 - u) * u * u * 1 + u * u * u;
}

export type StoryCarouselItem = {
  id: string;
  number: string;
  label: string;
  title: string;
  preview: string;
  ctaLabel: string;
  href: string;
  image: {
    src: StaticImageData | string;
    alt: string;
    position?: string;
  };
};

export type StoryCarouselProps = {
  headingId: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  items: StoryCarouselItem[];
  callout: {
    title: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
  };
  storageKey: string;
  initialIndex?: number;
  showEditorialBand?: boolean;
  ariaLabel?: string;
  onItemClick?: (item: StoryCarouselItem, e: MouseEvent<HTMLAnchorElement>) => void;
};

/**
 * Shared overlapping editorial storytelling carousel used by both Our Blog
 * and Case Studies.
 */
export function StoryCarousel({
  headingId,
  eyebrow,
  title,
  subtitle,
  items,
  callout,
  storageKey,
  initialIndex = 1,
  showEditorialBand = false,
  ariaLabel = "Stories carousel",
  onItemClick,
}: StoryCarouselProps) {
  const uid = useId().replace(/:/g, "");
  const clipId = `${uid}-card-clip`;
  const gradUpperRight = `${uid}-honey-ur`;
  const gradLowerLeft = `${uid}-honey-ll`;
  const gradSage = `${uid}-sage-hz`;

  const count = items.length;
  const safeInitial = Math.min(Math.max(0, initialIndex), Math.max(0, count - 1));
  const [activeIndex, setActiveIndex] = useState(safeInitial);

  const sectionRef = useRef<HTMLElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);

  const currentPosRef = useRef(safeInitial);
  const startPosRef = useRef(safeInitial);
  const targetPosRef = useRef(safeInitial);
  const startTimeRef = useRef(0);
  const rafRef = useRef<number>(0);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartPosRef = useRef(safeInitial);
  const didDragRef = useRef(false);
  const reduceMotionRef = useRef(false);

  const applyTransforms = useCallback(
    (pos: number) => {
      const isMobile = typeof window !== "undefined" && window.innerWidth < 1024;

      if (isMobile) {
        cardRefs.current.forEach((el) => {
          if (!el) return;
          el.style.transform = "";
          el.style.opacity = "";
          el.style.zIndex = "";
        });
        imgRefs.current.forEach((img) => {
          if (img) img.style.transform = "";
        });
        return;
      }

      const vw = typeof window !== "undefined" ? window.innerWidth : 1440;
      const spreadX = Math.min(344, Math.max(248, vw * 0.25));
      const farExtra = Math.min(175, Math.max(110, vw * 0.12));

      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        let rel = (((i - pos) % count) + count) % count;
        if (rel > count / 2) rel -= count;

        const absRel = Math.abs(rel);
        const sign = rel === 0 ? 0 : rel > 0 ? 1 : -1;

        const extraOuter = Math.max(0, absRel - 1) * farExtra;
        const tx = rel * spreadX - sign * extraOuter;
        const ty = -10 + Math.min(absRel, 1.5) * 26;
        const scale = Math.max(0.74, 1 - absRel * 0.15);

        const opacity =
          absRel <= 1
            ? 1 - absRel * 0.18
            : Math.max(0, 0.82 - (absRel - 1) * 0.92);
        const zIndex = Math.round(50 - absRel * 18);

        el.style.transform = `translate3d(calc(-50% + ${tx.toFixed(1)}px), ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);

        const img = imgRefs.current[i];
        if (img) {
          const clampedRel = Math.max(-1.2, Math.min(1.2, rel));
          const imgX = -clampedRel * 5;
          const imgScale = 1.04 + Math.max(0, 1 - absRel) * 0.02;
          img.style.transform = `translate3d(${imgX.toFixed(1)}px, 0, 0) scale(${imgScale.toFixed(4)})`;
        }
      }
    },
    [count],
  );

  const startLoop = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    const step = (now: number) => {
      const target = targetPosRef.current;

      if (reduceMotionRef.current) {
        currentPosRef.current = target;
        applyTransforms(target);
        rafRef.current = 0;
        return;
      }

      const elapsed = now - startTimeRef.current;
      const t = Math.min(1, elapsed / TRANSITION_MS);
      const eased = easeInOutCubicBezier(t);
      const pos = startPosRef.current + (target - startPosRef.current) * eased;
      currentPosRef.current = pos;
      applyTransforms(pos);

      if (t >= 1) {
        currentPosRef.current = target;
        rafRef.current = 0;
        return;
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
  }, [applyTransforms]);

  const moveToTarget = useCallback(
    (nextTargetPos: number, nextActiveIndex: number) => {
      startPosRef.current = currentPosRef.current;
      targetPosRef.current = nextTargetPos;
      startTimeRef.current = performance.now();
      setActiveIndex(nextActiveIndex);
      try {
        sessionStorage.setItem(storageKey, String(nextActiveIndex));
      } catch {
        // ignore storage errors
      }
      startLoop();
    },
    [startLoop, storageKey],
  );

  const goStep = useCallback(
    (delta: number) => {
      const nextTarget = Math.round(targetPosRef.current) + delta;
      const nextIdx = ((nextTarget % count) + count) % count;
      moveToTarget(nextTarget, nextIdx);
    },
    [count, moveToTarget],
  );

  const goToIndex = useCallback(
    (index: number) => {
      const currentTarget = Math.round(targetPosRef.current);
      const currentIdx = ((currentTarget % count) + count) % count;
      let delta = index - currentIdx;
      if (delta > count / 2) delta -= count;
      if (delta < -count / 2) delta += count;
      moveToTarget(currentTarget + delta, index);

      const track = mobileTrackRef.current;
      if (track && window.innerWidth < 1024) {
        const card = track.children[index] as HTMLElement | undefined;
        card?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    },
    [count, moveToTarget],
  );

  useEffect(() => {
    reduceMotionRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    try {
      const saved = sessionStorage.getItem(storageKey);
      if (saved !== null) {
        const parsed = Number(saved);
        if (!Number.isNaN(parsed) && parsed >= 0 && parsed < count) {
          currentPosRef.current = parsed;
          targetPosRef.current = parsed;
          setActiveIndex(parsed);
        }
      }
    } catch {
      // ignore
    }

    applyTransforms(currentPosRef.current);
    const onResize = () => applyTransforms(currentPosRef.current);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [applyTransforms, count, storageKey]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (window.innerWidth < 1024) return;
    if ((e.target as HTMLElement).closest("button, a")) return;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    isDraggingRef.current = true;
    didDragRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartPosRef.current = currentPosRef.current;
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 8) didDragRef.current = true;
    const posDelta = -dx / 300;
    const nextPos = dragStartPosRef.current + posDelta;
    currentPosRef.current = nextPos;
    targetPosRef.current = nextPos;
    applyTransforms(nextPos);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    const dx = e.clientX - dragStartXRef.current;
    const snapOffset = Math.abs(dx) > 48 ? (dx > 0 ? -1 : 1) : 0;
    const snapped = Math.round(dragStartPosRef.current + snapOffset);
    const idx = ((snapped % count) + count) % count;
    moveToTarget(snapped, idx);
  };

  return (
    <section ref={sectionRef} className={styles.section} aria-labelledby={headingId}>
      {/* Shared SVG clipPath adapting the UTMT brand silhouette to vertical card proportions */}
      <svg width="0" height="0" className={styles.clipDefs} aria-hidden="true" focusable="false">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d="M 0.165 0 H 0.935 Q 1 0 1 0.058 V 0.87 Q 1 0.892 0.985 0.908 L 0.895 0.988 Q 0.88 1 0.855 1 H 0.065 Q 0 1 0 0.942 V 0.155 Q 0 0.132 0.015 0.116 L 0.132 0.012 Q 0.148 0 0.165 0 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Static, art-directed honey & sunlight organic gradient forms */}
      <svg
        className={styles.atmosphere}
        viewBox="0 0 1440 1000"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id={gradUpperRight} x1="1" y1="0" x2="0.18" y2="0.82">
            <stop offset="0%" stopColor="#E6C369" stopOpacity="0.44" />
            <stop offset="38%" stopColor="#F1D68D" stopOpacity="0.34" />
            <stop offset="72%" stopColor="#F8EAC5" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#FAF5E9" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={gradLowerLeft} x1="0" y1="1" x2="0.82" y2="0.18">
            <stop offset="0%" stopColor="#E6C369" stopOpacity="0.4" />
            <stop offset="40%" stopColor="#F1D68D" stopOpacity="0.3" />
            <stop offset="74%" stopColor="#F8EAC5" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#FAF5E9" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={gradSage} x1="0.2" y1="0" x2="0.9" y2="1">
            <stop offset="0%" stopColor="#F8EAC5" stopOpacity="0" />
            <stop offset="55%" stopColor="#E6E8BE" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#D7E4B4" stopOpacity="0.46" />
          </linearGradient>
        </defs>

        <path
          d="M1440 0H580C750 110 920 220 1050 380C1170 525 1300 610 1440 650Z"
          fill={`url(#${gradUpperRight})`}
        />
        <path
          d="M0 1000V410C180 460 330 565 460 695C590 825 760 925 990 1000Z"
          fill={`url(#${gradLowerLeft})`}
        />
        <path
          d="M360 1000C660 910 1020 835 1440 760V1000Z"
          fill={`url(#${gradSage})`}
        />
      </svg>

      <div className={`container ${styles.inner}`}>
        {/* Section Header */}
        <header className={styles.header}>
          <span className={styles.headerAccent} aria-hidden="true" />
          <div className={styles.headerCopy}>
            <div className={styles.eyebrowRow}>
              <span className={styles.honeyDot} aria-hidden="true" />
              <span className={styles.eyebrow}>{eyebrow}</span>
            </div>
            <h1 id={headingId} className={styles.title}>
              {title}
            </h1>
            <p className={styles.subtitle}>{subtitle}</p>
          </div>
        </header>

        {/* Interactive Overlapping Carousel */}
        <div
          className={styles.carouselRow}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          {showEditorialBand && <EditorialBand variant="carousel" />}
          <PhotoAccents
            dots={[
              { color: "honey", size: 11, top: "6px", left: "12%", hideOnMobile: true, delay: 160 },
              { color: "slate", size: 7, top: "18%", right: "10%", hideOnMobile: true, delay: 200 },
              { color: "botanical", size: 8, bottom: "10px", right: "12%", hideOnMobile: true, delay: 240 },
            ]}
          />
          <button
            type="button"
            className={`${styles.arrowBtn} ${styles.arrowPrev}`}
            onClick={() => goStep(-1)}
            aria-label="Previous story"
          >
            <Icon name="chevronLeft" size={20} strokeWidth={2.2} className={styles.arrowIcon} />
          </button>

          <div ref={mobileTrackRef} className={styles.stage} role="region" aria-label={ariaLabel}>
            {items.map((item, index) => {
              const isActive = index === activeIndex;

              return (
                <article
                  key={item.id}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  data-active={isActive ? "true" : "false"}
                  className={[styles.card, isActive && styles.cardActive].filter(Boolean).join(" ")}
                  onClick={() => {
                    if (didDragRef.current) return;
                    if (!isActive) goToIndex(index);
                  }}
                >
                  <div className={styles.cardInner} style={{ clipPath: `url(#${clipId})` }}>
                    <div className={styles.mediaWrap}>
                      <Image
                        ref={(el) => {
                          imgRefs.current[index] = el;
                        }}
                        src={item.image.src}
                        alt={item.image.alt}
                        fill
                        sizes="(max-width: 760px) 90vw, (max-width: 1200px) 50vw, 820px"
                        quality={90}
                        priority={isActive}
                        placeholder={typeof item.image.src === "string" ? "empty" : "blur"}
                        className={styles.cardImage}
                        style={{ objectPosition: item.image.position ?? "50% 30%" }}
                      />
                    </div>
                    <div className={styles.scrim} aria-hidden="true" />

                    <div className={styles.cardContent}>
                      <div className={styles.dateRow}>
                        <span className={styles.date}>{item.label}</span>
                        <span className={styles.dateAccent} aria-hidden="true" />
                      </div>

                      <h2 className={styles.cardTitle}>
                        <Link
                          href={item.href}
                          className={styles.titleLink}
                          onClick={(e) => {
                            if (didDragRef.current) {
                              e.preventDefault();
                              return;
                            }
                            onItemClick?.(item, e);
                          }}
                        >
                          {item.title}
                        </Link>
                      </h2>

                      <p className={styles.preview}>{item.preview}</p>

                      <Link
                        href={item.href}
                        className={styles.readMore}
                        onClick={(e) => {
                          if (didDragRef.current) {
                            e.preventDefault();
                            return;
                          }
                          onItemClick?.(item, e);
                        }}
                      >
                        <span>{item.ctaLabel}</span>
                        <Icon name="arrowRight" size={16} strokeWidth={2.2} className={styles.readArrow} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <button
            type="button"
            className={`${styles.arrowBtn} ${styles.arrowNext}`}
            onClick={() => goStep(1)}
            aria-label="Next story"
          >
            <Icon name="chevronRight" size={20} strokeWidth={2.2} className={styles.arrowIcon} />
          </button>
        </div>

        {/* Numbered Pagination */}
        <nav className={styles.pagination} aria-label="Story selector">
          {items.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={item.number}
                type="button"
                className={[styles.pageBtn, isActive && styles.pageBtnActive].filter(Boolean).join(" ")}
                aria-label={`Select story ${item.number}: ${item.title}`}
                aria-current={isActive ? "true" : undefined}
                onClick={() => goToIndex(index)}
              >
                {item.number}
              </button>
            );
          })}
        </nav>

        {/* Bottom Editorial Callout */}
        <div className={styles.callout}>
          <div className={styles.calloutCopy}>
            <span className={styles.calloutAccent} aria-hidden="true" />
            <div>
              <h2 className={styles.calloutTitle}>{callout.title}</h2>
              <p className={styles.calloutText}>{callout.description}</p>
            </div>
          </div>

          <Button href={callout.ctaHref} variant="forest">
            {callout.ctaLabel}
          </Button>
        </div>
      </div>

      <FooterTransition />
    </section>
  );
}
