"use client";

import { useEffect, useRef, useState } from "react";
import { donorsContent, donorsList, type DonorItem } from "@/content/donors";
import styles from "./DonorMarquee.module.css";

const AUTO_SPEED_PX_PER_SEC = 35;
const DRAG_CLICK_THRESHOLD_PX = 6;

function wrapOffset(value: number, span: number): number {
  if (span <= 0) return 0;
  let wrapped = value % span;
  if (wrapped >= 0) wrapped -= span;
  return wrapped;
}

function DonorLogoItem({ donor, decorative }: { donor: DonorItem; decorative?: boolean }) {
  const sizeClass =
    donor.proportion === "tall"
      ? styles.logoTall
      : donor.proportion === "wide"
        ? styles.logoWide
        : styles.logoBalanced;

  const img = (
    <img
      src={donor.logo}
      alt={decorative ? "" : donor.name}
      width={donor.width}
      height={donor.height}
      loading="lazy"
      decoding="async"
      draggable={false}
      className={`${styles.logoImg} ${sizeClass}`}
    />
  );

  if (donor.href) {
    return (
      <a
        href={donor.href}
        target="_blank"
        rel="noopener noreferrer"
        draggable={false}
        className={styles.logoItem}
        tabIndex={decorative ? -1 : undefined}
        aria-label={decorative ? undefined : `${donor.name} (opens in a new tab)`}
      >
        {img}
      </a>
    );
  }

  return <span className={styles.logoItemStatic}>{img}</span>;
}

/**
 * Reusable Donors & Supporters continuous left-to-right marquee section,
 * supporting pointer/touch drag with momentum and seamless auto-resume.
 */
export function DonorMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const firstGroupRef = useRef<HTMLDivElement>(null);

  const [isPaused, setIsPaused] = useState(false);
  const [isFocusPaused, setIsFocusPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  const stateRef = useRef({
    offset: 0,
    halfWidth: 0,
    extraVelocity: 0,
    dragging: false,
    pointerId: -1,
    startX: 0,
    lastX: 0,
    lastTime: 0,
    dragVelocity: 0,
    didDrag: false,
    paused: false,
    reducedMotion: false,
  });

  stateRef.current.paused = isPaused || isFocusPaused || !inView;

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: "120px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const group = firstGroupRef.current;
    const track = trackRef.current;
    if (!group || !track) return;

    const measure = () => {
      const span = group.offsetWidth;
      if (span > 0) {
        const s = stateRef.current;
        if (s.halfWidth === 0) {
          s.offset = -span * 0.5;
        } else {
          s.offset = wrapOffset(s.offset, span);
        }
        s.halfWidth = span;
        track.style.transform = `translate3d(${s.offset}px, 0, 0)`;
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(group);

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => {
      stateRef.current.reducedMotion = mq.matches;
      if (mq.matches) {
        track.style.transform = "";
      }
    };
    updateMotion();
    mq.addEventListener("change", updateMotion);

    let rafId = 0;
    let prevTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - prevTime) / 1000));
      prevTime = now;

      const s = stateRef.current;
      if (!s.reducedMotion && s.halfWidth > 0 && !s.dragging && !s.paused) {
        if (Math.abs(s.extraVelocity) > 0.5) {
          s.extraVelocity *= Math.exp(-4.0 * dt);
        } else {
          s.extraVelocity = 0;
        }

        const speed = AUTO_SPEED_PX_PER_SEC + s.extraVelocity;
        s.offset = wrapOffset(s.offset + speed * dt, s.halfWidth);
        track.style.transform = `translate3d(${s.offset}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      mq.removeEventListener("change", updateMotion);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const s = stateRef.current;
    if (s.reducedMotion) return;

    s.dragging = true;
    s.pointerId = e.pointerId;
    s.startX = e.clientX;
    s.lastX = e.clientX;
    s.lastTime = performance.now();
    s.dragVelocity = 0;
    s.extraVelocity = 0;
    s.didDrag = false;
    setIsDragging(true);

    viewportRef.current?.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    if (!s.dragging || e.pointerId !== s.pointerId) return;

    const now = performance.now();
    const dx = e.clientX - s.lastX;
    const totalDx = Math.abs(e.clientX - s.startX);
    if (totalDx > DRAG_CLICK_THRESHOLD_PX) {
      s.didDrag = true;
    }

    const dt = Math.max(0.004, (now - s.lastTime) / 1000);
    const instantVel = dx / dt;
    s.dragVelocity = s.dragVelocity * 0.65 + instantVel * 0.35;
    s.lastX = e.clientX;
    s.lastTime = now;

    if (s.halfWidth > 0 && trackRef.current) {
      s.offset = wrapOffset(s.offset + dx, s.halfWidth);
      trackRef.current.style.transform = `translate3d(${s.offset}px, 0, 0)`;
    }
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    if (!s.dragging || e.pointerId !== s.pointerId) return;

    s.dragging = false;
    s.pointerId = -1;
    setIsDragging(false);

    if (viewportRef.current?.hasPointerCapture(e.pointerId)) {
      viewportRef.current.releasePointerCapture(e.pointerId);
    }

    const clampedVel = Math.max(-1200, Math.min(1200, s.dragVelocity));
    s.extraVelocity = s.didDrag ? clampedVel - AUTO_SPEED_PX_PER_SEC : 0;

    if (s.didDrag) {
      window.setTimeout(() => {
        stateRef.current.didDrag = false;
      }, 60);
    }
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (stateRef.current.didDrag) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <section
      ref={sectionRef}
      id="donors-supporters"
      className={styles.section}
      aria-labelledby="donors-heading"
    >
      <div className={styles.donorsContainer}>
        <div className={styles.headerRow}>
          <h2 id="donors-heading" className={styles.eyebrow} data-reveal="">
            <span className={styles.eyebrowDot} aria-hidden="true" />
            <span>{donorsContent.eyebrow}</span>
          </h2>

          <button
            type="button"
            className={styles.pauseBtn}
            aria-pressed={isPaused}
            aria-label={isPaused ? "Resume donor logos marquee" : "Pause donor logos marquee"}
            onClick={() => setIsPaused((prev) => !prev)}
          >
            <span className={styles.pauseIcon} aria-hidden="true">
              {isPaused ? "▶" : "❚❚"}
            </span>
            <span>{isPaused ? "Resume" : "Pause"}</span>
          </button>
        </div>
      </div>

      {/* Full-bleed feathered horizontal marquee with pointer/touch drag */}
      <div
        ref={viewportRef}
        className={`${styles.marqueeViewport} ${isDragging ? styles.marqueeDragging : ""}`}
        role="region"
        aria-label="Organisations supporting UTMT Society"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onClickCapture={handleClickCapture}
        onFocusCapture={() => setIsFocusPaused(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setIsFocusPaused(false);
          }
        }}
      >
        <div ref={trackRef} className={styles.marqueeTrack}>
          <div ref={firstGroupRef} className={styles.marqueeGroup}>
            {donorsList.map((donor) => (
              <DonorLogoItem key={donor.id} donor={donor} />
            ))}
          </div>
          <div className={styles.marqueeGroup} aria-hidden="true">
            {donorsList.map((donor) => (
              <DonorLogoItem key={`${donor.id}-dup`} donor={donor} decorative />
            ))}
          </div>
        </div>
      </div>

      {/* Layered organic landscape hills that carry the pale sage palette
          naturally into the deep olive-forest gradient of the global footer */}
      <svg
        className={styles.transitionHills}
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="donors-to-footer-ridge" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#586f30" />
            <stop offset="38%" stopColor="#3b5224" />
            <stop offset="72%" stopColor="#2a401a" />
            <stop offset="100%" stopColor="#223616" />
          </linearGradient>
        </defs>
        <path
          d="M0 92C210 56 420 68 670 96C920 124 1180 74 1440 48V160H0Z"
          fill="#d4e0b1"
          fillOpacity="0.72"
        />
        <path
          d="M0 116C260 132 510 86 790 92C1050 98 1260 118 1440 94V160H0Z"
          fill="#9ab064"
          fillOpacity="0.62"
        />
        <path
          d="M0 134C240 112 490 140 780 126C1040 114 1260 102 1440 118V160H0Z"
          fill="url(#donors-to-footer-ridge)"
        />
      </svg>
    </section>
  );
}
