"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  TEAM_FILTERS,
  TEAM_GROUP_NOTES,
  TEAM_MEMBERS,
  type TeamGroup,
} from "@/content/team";
import { FooterTransition } from "@/components/ui/FooterTransition";
import { PhotoAccents } from "@/components/ui/PhotoAccents";
import styles from "./OurTeamPageContent.module.css";

const SPEED = 26;
const RESUME_AFTER = 2500;

export function OurTeamPageContent() {
  const [filter, setFilter] = useState<TeamGroup>("all");
  const [isSwitching, setIsSwitching] = useState(false);
  const [openBioId, setOpenBioId] = useState<string | null>(null);
  const [isStatic, setIsStatic] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const openBioRef = useRef<string | null>(null);
  const userPausedRef = useRef(false);
  const glideFnRef = useRef<((delta: number) => void) | null>(null);
  const nudgeFnRef = useRef<(() => void) | null>(null);
  const isStaticRef = useRef(false);

  openBioRef.current = openBioId;
  userPausedRef.current = userPaused;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setUserPaused(true);
    }
  }, []);

  const visibleMembers = useMemo(
    () =>
      filter === "all"
        ? TEAM_MEMBERS
        : TEAM_MEMBERS.filter((member) => member.group === filter),
    [filter]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pos = 0;
    let hovering = false;
    let focusWithin = false;
    let inView = true;
    let resumeAt = 0;
    let last = 0;
    let rafId = 0;
    let drag: { x: number; left: number } | null = null;
    let moved = false;
    let blockClickUntil = 0;
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;

    function getGap() {
      return parseFloat(getComputedStyle(track!).columnGap) || 24;
    }

    function autoplayOn() {
      return (
        !reduceMotion &&
        !userPausedRef.current &&
        !hovering &&
        !focusWithin &&
        !isStaticRef.current &&
        !openBioRef.current &&
        inView &&
        !document.hidden &&
        performance.now() > resumeAt
      );
    }

    function nudge() {
      resumeAt = performance.now() + RESUME_AFTER;
    }

    function loop() {
      if (isStaticRef.current || !track) return;
      const maxSteps = track.children.length;
      for (let i = 0; i < maxSteps; i++) {
        const first = track.firstElementChild as HTMLElement | null;
        const lastEl = track.lastElementChild as HTMLElement | null;
        if (!first || !lastEl) break;
        const w = first.offsetWidth + getGap();
        if (track.scrollLeft > w + 4) {
          track.appendChild(first);
          track.scrollLeft -= w;
          pos -= w;
        } else if (track.scrollLeft < 4) {
          const lw = lastEl.offsetWidth + getGap();
          track.insertBefore(lastEl, first);
          track.scrollLeft += lw;
          pos += lw;
        } else {
          break;
        }
      }
    }

    function curve() {
      if (!track) return;
      const view = track.getBoundingClientRect();
      const mid = view.left + view.width / 2;
      const half = view.width / 2 || 1;
      const small = view.width < 640;
      const turn = small ? 8 : 13;
      const grow = small ? 0.03 : 0.06;
      const cards = track.children;
      for (let i = 0; i < cards.length; i++) {
        const c = cards[i] as HTMLElement;
        if (c.dataset.open === "true" || isStaticRef.current) {
          c.style.transform = "";
          continue;
        }
        const r = c.getBoundingClientRect();
        const d = Math.max(-1.3, Math.min(1.3, (r.left + r.width / 2 - mid) / half));
        c.style.transform = `perspective(1200px) rotateY(${(-d * turn).toFixed(
          2
        )}deg) scale(${(1 + grow * d * d).toFixed(3)})`;
      }
    }

    function glide(delta: number) {
      if (!track) return;
      if (reduceMotion) {
        track.scrollLeft += delta;
        loop();
        pos = track.scrollLeft;
        return;
      }
      const start = performance.now();
      let done = 0;
      const dur = 480;
      function step(t: number) {
        if (!track) return;
        const p = Math.min(1, (t - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        const want = delta * eased;
        track.scrollLeft += want - done;
        done = want;
        loop();
        pos = track.scrollLeft;
        nudge();
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    function setupLayout() {
      if (!track) return;
      const cards = Array.from(track.children) as HTMLElement[];
      if (cards.length === 0) return;

      const g = getGap();
      const cardsWidth = cards.reduce((sum, el) => sum + el.offsetWidth + g, 0);
      const firstW = cards[0]?.offsetWidth || 240;
      const staticMode = cardsWidth < track.clientWidth + firstW;

      isStaticRef.current = staticMode;
      setIsStatic(staticMode);

      if (!staticMode && cards.length > 1) {
        const lastEl = track.lastElementChild as HTMLElement | null;
        if (lastEl) {
          track.insertBefore(lastEl, track.firstElementChild);
          track.scrollLeft = lastEl.offsetWidth * 0.55;
        }
      } else {
        track.scrollLeft = 0;
      }
      pos = track.scrollLeft;
    }

    glideFnRef.current = glide;
    nudgeFnRef.current = nudge;

    setupLayout();

    function startRaf() {
      if (rafId || !inView || document.hidden) return;
      last = 0;
      rafId = requestAnimationFrame(frame);
    }

    function stopRaf() {
      if (!rafId) return;
      cancelAnimationFrame(rafId);
      rafId = 0;
      last = 0;
    }

    function frame(t: number) {
      if (!inView || document.hidden) {
        stopRaf();
        return;
      }
      const dt = last ? Math.min(64, t - last) : 16;
      last = t;
      if (autoplayOn() && track) {
        pos += (SPEED * dt) / 1000;
        track.scrollLeft = pos;
        loop();
      } else if (track) {
        pos = track.scrollLeft;
      }
      curve();
      rafId = requestAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) {
          startRaf();
        } else {
          stopRaf();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(track);

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopRaf();
      } else {
        startRaf();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    startRaf();

    const onScroll = () => {
      if (!autoplayOn() && track) {
        pos = track.scrollLeft;
        loop();
      }
    };
    const onInteract = () => {
      nudge();
      if (track) pos = track.scrollLeft;
    };
    const onMouseEnter = () => {
      hovering = true;
    };
    const onMouseLeave = () => {
      hovering = false;
      if (track) pos = track.scrollLeft;
    };
    const onFocusIn = () => {
      focusWithin = true;
    };
    const onFocusOut = (e: FocusEvent) => {
      if (track && !track.contains(e.relatedTarget as Node)) {
        focusWithin = false;
        pos = track.scrollLeft;
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (
        e.pointerType !== "mouse" ||
        e.button !== 0 ||
        isStaticRef.current ||
        (e.target as HTMLElement).closest("button, a") ||
        !track
      ) {
        return;
      }
      drag = { x: e.clientX, left: track.scrollLeft };
      moved = false;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!drag || !track) return;
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 4) {
        moved = true;
        track.classList.add(styles.isDragging);
      }
      track.scrollLeft = drag.left - dx;
      loop();
      drag.left = track.scrollLeft + dx;
      nudge();
    };
    const onPointerUp = () => {
      if (!drag || !track) return;
      drag = null;
      pos = track.scrollLeft;
      if (moved) blockClickUntil = performance.now() + 120;
      moved = false;
      track.classList.remove(styles.isDragging);
    };
    const onTrackClick = (e: MouseEvent) => {
      if (performance.now() < blockClickUntil) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (!track) return;
        const cards = Array.from(track.children) as HTMLElement[];
        const g = getGap();
        const cardsWidth = cards.reduce((sum, el) => sum + el.offsetWidth + g, 0);
        const firstW = cards[0]?.offsetWidth || 240;
        const staticMode = cardsWidth < track.clientWidth + firstW;
        isStaticRef.current = staticMode;
        setIsStatic(staticMode);
      }, 200);
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    track.addEventListener("wheel", onInteract, { passive: true });
    track.addEventListener("touchstart", onInteract, { passive: true });
    track.addEventListener("keydown", onInteract);
    track.addEventListener("mouseenter", onMouseEnter);
    track.addEventListener("mouseleave", onMouseLeave);
    track.addEventListener("focusin", onFocusIn);
    track.addEventListener("focusout", onFocusOut);
    track.addEventListener("pointerdown", onPointerDown);
    track.addEventListener("click", onTrackClick, true);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("resize", onResize);

    return () => {
      stopRaf();
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      clearTimeout(resizeTimer);
      track.removeEventListener("scroll", onScroll);
      track.removeEventListener("wheel", onInteract);
      track.removeEventListener("touchstart", onInteract);
      track.removeEventListener("keydown", onInteract);
      track.removeEventListener("mouseenter", onMouseEnter);
      track.removeEventListener("mouseleave", onMouseLeave);
      track.removeEventListener("focusin", onFocusIn);
      track.removeEventListener("focusout", onFocusOut);
      track.removeEventListener("pointerdown", onPointerDown);
      track.removeEventListener("click", onTrackClick, true);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", onResize);
    };
  }, [filter]);

  function handleSelectFilter(nextFilter: TeamGroup) {
    if (nextFilter === filter) return;
    setOpenBioId(null);
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setFilter(nextFilter);
      return;
    }
    setIsSwitching(true);
    setTimeout(() => {
      setFilter(nextFilter);
      setIsSwitching(false);
    }, 180);
  }

  function handleStepCarousel(dir: -1 | 1) {
    const track = trackRef.current;
    if (!track || !track.firstElementChild) return;
    const g = parseFloat(getComputedStyle(track).columnGap) || 24;
    const stepW = (track.firstElementChild as HTMLElement).offsetWidth + g;
    nudgeFnRef.current?.();
    glideFnRef.current?.(stepW * dir);
  }

  function handleToggleBio(memberId: string, cardEl: HTMLElement | null) {
    const opening = openBioId !== memberId;
    setOpenBioId(opening ? memberId : null);
    if (opening && !isStaticRef.current && cardEl && trackRef.current) {
      const r = cardEl.getBoundingClientRect();
      const v = trackRef.current.getBoundingClientRect();
      glideFnRef.current?.(r.left + r.width / 2 - (v.left + v.width / 2));
    }
    nudgeFnRef.current?.();
  }

  return (
    <div className={styles.pageRoot}>
      {/* Static, art-directed honey & botanical-sage organic gradient forms matching Blog & Case Studies */}
      <svg
        className={styles.atmosphere}
        viewBox="0 0 1440 1000"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="team-grad-upper-right" x1="1" y1="0" x2="0.18" y2="0.82">
            <stop offset="0%" stopColor="#E6C369" stopOpacity="0.44" />
            <stop offset="38%" stopColor="#F1D68D" stopOpacity="0.34" />
            <stop offset="72%" stopColor="#F8EAC5" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#FAF5E9" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="team-grad-lower-left" x1="0" y1="1" x2="0.82" y2="0.18">
            <stop offset="0%" stopColor="#E6C369" stopOpacity="0.4" />
            <stop offset="40%" stopColor="#F1D68D" stopOpacity="0.3" />
            <stop offset="74%" stopColor="#F8EAC5" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#FAF5E9" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="team-grad-sage" x1="0.2" y1="0" x2="0.9" y2="1">
            <stop offset="0%" stopColor="#F8EAC5" stopOpacity="0" />
            <stop offset="55%" stopColor="#E6E8BE" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#D7E4B4" stopOpacity="0.46" />
          </linearGradient>
        </defs>

        <path
          d="M1440 0H580C750 110 920 220 1050 380C1170 525 1300 610 1440 650Z"
          fill="url(#team-grad-upper-right)"
        />
        <path
          d="M0 1000V410C180 460 330 565 460 695C590 825 760 925 990 1000Z"
          fill="url(#team-grad-lower-left)"
        />
        <path
          d="M360 1000C660 910 1020 835 1440 760V1000Z"
          fill="url(#team-grad-sage)"
        />
      </svg>

      {/* 1. INTRO */}
      <section className={styles.teamIntro} aria-labelledby="team-title">
        <div className={`container ${styles.teamIntroInner}`}>
          <p className={styles.eyebrow}>Our team</p>
          <h1 className={styles.teamIntroTitle} id="team-title">
            Our People
          </h1>
          <span className={styles.ruleHoney} aria-hidden="true" />
          <p className={styles.teamIntroLead}>
            Behind every initiative is a team of people committed to creating meaningful change. Meet the people who guide, lead and work alongside farming communities to build sustainable livelihoods and protect indigenous bees.
          </p>
        </div>
      </section>

      {/* 2. TEAM CAROUSEL + FILTERS + FooterTransition */}
      <section className={styles.team} aria-label="Our team">
        <div className="container">
          <div className={styles.teamFilter}>
            <ul className={styles.teamFilterList} aria-label="Show team members by group">
              {TEAM_FILTERS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className={styles.teamFilterBtn}
                    aria-pressed={filter === item.id}
                    onClick={() => handleSelectFilter(item.id)}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <p className={styles.teamFilterNote} aria-live="polite">
            {TEAM_GROUP_NOTES[filter] ?? ""}
          </p>
        </div>

        <div className={styles.carousel} aria-roledescription="carousel" aria-label="Team members">
          <PhotoAccents
            dots={[
              { color: "honey", size: 12, top: "-10px", left: "24px", delay: 160 },
              { color: "slate", size: 7, top: "16px", right: "44px", hideOnMobile: true, delay: 200 },
              { color: "botanical", size: 8, bottom: "-10px", right: "24px", hideOnMobile: true, delay: 240 },
            ]}
          />
          <div
            key={filter}
            ref={trackRef}
            className={`${styles.carouselTrack} ${isStatic ? styles.isStatic : ""} ${
              isSwitching ? styles.isSwitching : ""
            }`}
            tabIndex={0}
            aria-label="Team members, scroll sideways"
          >
            {visibleMembers.map((member, index) => {
              const isOpen = openBioId === member.id;
              return (
                <article
                  key={member.id}
                  id={`m-${member.id}`}
                  data-ar={member.landscape ? "landscape" : undefined}
                  data-open={isOpen ? "true" : undefined}
                  className={`${styles.member} ${styles.isIn} ${isOpen ? styles.isOpen : ""}`}
                  style={{ "--d": `${index * 40}ms` } as React.CSSProperties}
                >
                  <div className={styles.memberCard}>
                    <div className={styles.memberMediaWrap}>
                      <img
                        src={member.image}
                        alt={`Portrait of ${member.name}`}
                        width={member.width}
                        height={member.height}
                        loading="lazy"
                        draggable={false}
                        className={styles.memberImg}
                      />
                    </div>
                    <span className={styles.memberScrim} aria-hidden="true" />
                    <span className={styles.memberReadOverlay} aria-hidden="true" />

                    <div className={styles.memberContent}>
                      <h3 className={styles.memberName}>{member.name}</h3>
                      <p className={styles.memberRole}>{member.role}</p>

                      <div
                        className={`${styles.expand} ${styles.memberBio} ${
                          isOpen ? styles.isOpen : ""
                        }`}
                        id={`bio-${member.id}`}
                      >
                        <div className={styles.expandInner}>
                          <p>{member.bio}</p>
                        </div>
                      </div>

                      <button
                        className={styles.memberToggle}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`bio-${member.id}`}
                        onClick={(e) =>
                          handleToggleBio(member.id, e.currentTarget.closest("article"))
                        }
                      >
                        <span>{isOpen ? "Read Less" : "Read More"}</span>
                        <span
                          className={`${styles.memberArrow} ${
                            isOpen ? styles.memberArrowOpen : ""
                          }`}
                          aria-hidden="true"
                        >
                          &rarr;
                        </span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className={`${styles.carouselControls} ${isStatic ? styles.isHidden : ""}`}>
          <button
            className={`${styles.carouselBtn} ${styles.carouselBtnPrev}`}
            type="button"
            aria-label="Previous people"
            onClick={() => handleStepCarousel(-1)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
          </button>

          <button
            className={`${styles.carouselBtn} ${styles.carouselBtnNext}`}
            type="button"
            aria-label="Next people"
            onClick={() => handleStepCarousel(1)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>

          <button
            className={styles.carouselPauseFocusOnly}
            type="button"
            aria-pressed={userPaused}
            aria-label={userPaused ? "Resume automatic scrolling" : "Pause automatic scrolling"}
            onClick={() => setUserPaused((prev) => !prev)}
          >
            {userPaused ? "Resume carousel" : "Pause carousel"}
          </button>
        </div>

        <FooterTransition className={styles.teamFooterHills} />
      </section>
    </div>
  );
}
