"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import type { ApproachStep } from "@/content/home";
import { Icon } from "@/components/icons/Icon";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PhotoAccents, type PhotoAccentDot } from "@/components/ui/PhotoAccents";
import { ShapeImage } from "@/components/ui/ShapeImage";

const STAGE_ACCENTS: PhotoAccentDot[][] = [
  [
    { color: "honey", size: 10, top: "-10px", left: "14px", delay: 180 },
    { color: "slate", size: 6, bottom: "16%", left: "-12px", hideOnMobile: true, delay: 240 },
  ],
  [
    { color: "botanical", size: 8, top: "-10px", right: "16px", delay: 180 },
    { color: "honey", size: 6, bottom: "-10px", right: "20px", hideOnMobile: true, delay: 240 },
  ],
  [
    { color: "slate", size: 7, top: "14%", left: "-12px", hideOnMobile: true, delay: 180 },
    { color: "honey", size: 9, bottom: "-10px", left: "18px", delay: 240 },
  ],
  [
    { color: "honey", size: 10, top: "-10px", right: "18px", delay: 180 },
    { color: "botanical", size: 6, bottom: "18%", right: "-12px", hideOnMobile: true, delay: 240 },
  ],
  [
    { color: "botanical", size: 8, top: "-10px", left: "16px", delay: 180 },
    { color: "slate", size: 6, bottom: "-10px", left: "22px", hideOnMobile: true, delay: 240 },
  ],
  [
    { color: "slate", size: 7, top: "14%", right: "-12px", hideOnMobile: true, delay: 180 },
    { color: "honey", size: 11, bottom: "-10px", right: "14px", delay: 240 },
  ],
];
import { revealDelay } from "@/lib/motion";
import styles from "./ApproachJourney.module.css";

type Point = { x: number; y: number };

/** Uniform Catmull-Rom spline through points, as cubic Béziers. */
function splinePath(points: Point[]): string {
  if (points.length < 2) return "";
  const f = (n: number) => n.toFixed(1);
  let d = `M ${f(points[0].x)} ${f(points[0].y)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C ${f(c1.x)} ${f(c1.y)}, ${f(c2.x)} ${f(c2.y)}, ${f(p2.x)} ${f(p2.y)}`;
  }
  return d;
}

type ApproachJourneyProps = {
  eyebrow: string;
  title: readonly string[];
  body: string;
  steps: ApproachStep[];
};

/**
 * Sticky editorial introduction paired with the six-stage guided journey.
 *
 * A single continuous Catmull-Rom cubic Bézier path is measured from the real
 * coordinates of every pill and golden dot so the line always clears photos
 * and cards, begins at Stage 01, and terminates at Stage 06's final dot.
 * Scroll position drives the SVG stroke and sticky stage tracker smoothly in
 * both directions via rAF DOM updates without triggering React re-renders.
 */
export function ApproachJourney({ eyebrow, title, body, steps }: ApproachJourneyProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const trackRef = useRef<SVGPathElement>(null);
  const drawRef = useRef<SVGPathElement>(null);
  const counterNumRef = useRef<HTMLSpanElement>(null);
  const stageTitleRef = useRef<HTMLSpanElement>(null);
  const progressFillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const svg = svgRef.current;
    const track = trackRef.current;
    const draw = drawRef.current;
    if (!wrap || !svg || !track || !draw) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stages = Array.from(wrap.querySelectorAll<HTMLElement>("[data-stage]"));
    const anchors = Array.from(wrap.querySelectorAll<HTMLElement>("[data-path-point]"));

    let length = 0;
    let samples: { y: number; l: number }[] = [];
    let anchorLengths: number[] = [];
    let rafId = 0;
    let firstPaint = true;
    let targetDrawn = 0;
    let currentDrawn = 0;
    let lastStageIdx = -1;

    const lengthAtY = (y: number) => {
      if (samples.length === 0) return 0;
      if (y <= samples[0].y) return samples[0].l;
      for (let i = 1; i < samples.length; i++) {
        const prev = samples[i - 1];
        const curr = samples[i];
        if (curr.y >= y) {
          const span = curr.y - prev.y;
          const t = span > 0.0001 ? (y - prev.y) / span : 0;
          return prev.l + (curr.l - prev.l) * t;
        }
      }
      return length;
    };

    const applyDraw = (drawn: number) => {
      draw.style.strokeDashoffset = `${Math.max(0, length - drawn)}`;
      anchors.forEach((el, i) => el.classList.toggle(styles.reached, anchorLengths[i] <= drawn + 2));

      const vh = window.innerHeight || 900;
      let activeIdx = 0;
      for (let i = 0; i < stages.length; i++) {
        const pillReached = anchorLengths[i * 2] <= drawn + 2;
        const dotReached = anchorLengths[i * 2 + 1] <= drawn + 2;
        const nearViewport = stages[i].getBoundingClientRect().top < vh * 0.86;
        stages[i].classList.toggle(styles.active, reduceMotion || pillReached || nearViewport);
        stages[i].classList.toggle(styles.stageReached, reduceMotion || dotReached);
        if (dotReached) {
          activeIdx = i;
        }
      }
      if (reduceMotion) {
        activeIdx = stages.length - 1;
      }

      if (activeIdx !== lastStageIdx) {
        lastStageIdx = activeIdx;
        if (counterNumRef.current) {
          counterNumRef.current.textContent = steps[activeIdx].number;
        }
        if (stageTitleRef.current) {
          stageTitleRef.current.textContent = steps[activeIdx].title;
        }
      }

      if (progressFillRef.current) {
        const rawRatio = length > 0 ? Math.min(1, Math.max(0, drawn / length)) : 0;
        const minRatio = 1 / steps.length;
        const fillRatio = reduceMotion ? 1 : minRatio + (1 - minRatio) * rawRatio;
        progressFillRef.current.style.transform = `scaleX(${fillRatio.toFixed(4)})`;
      }
    };

    const tick = () => {
      rafId = 0;
      const diff = targetDrawn - currentDrawn;
      if (Math.abs(diff) <= 0.4 || reduceMotion) {
        currentDrawn = targetDrawn;
        applyDraw(currentDrawn);
        return;
      }
      currentDrawn += diff * 0.16;
      applyDraw(currentDrawn);
      rafId = requestAnimationFrame(tick);
    };

    const updateTarget = (snap = false) => {
      const rect = wrap.getBoundingClientRect();
      const atPageEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const head = reduceMotion || atPageEnd ? Number.POSITIVE_INFINITY : window.innerHeight * 0.66 - rect.top;
      targetDrawn = reduceMotion || atPageEnd ? length : lengthAtY(head);

      if (snap || reduceMotion) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
        currentDrawn = targetDrawn;
        applyDraw(currentDrawn);
      } else if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const measure = () => {
      const box = wrap.getBoundingClientRect();
      if (!box.width || !box.height || anchors.length < 2) return;

      const markers = anchors.map((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top };
      });

      svg.setAttribute("viewBox", `0 0 ${box.width.toFixed(1)} ${box.height.toFixed(1)}`);
      const d = splinePath(markers);
      track.setAttribute("d", d);
      draw.setAttribute("d", d);

      length = draw.getTotalLength();
      draw.style.strokeDasharray = `${length} ${length}`;

      samples = [];
      const n = 900;
      for (let i = 0; i <= n; i++) {
        const l = (length * i) / n;
        samples.push({ l, y: draw.getPointAtLength(l).y });
      }
      anchorLengths = markers.map((p) => lengthAtY(p.y - 0.5));

      if (firstPaint) {
        updateTarget(true);
        draw.style.opacity = "1";
        firstPaint = false;
      } else {
        updateTarget(true);
      }
    };

    const onScroll = () => {
      updateTarget(false);
    };

    const resizeObserver = new ResizeObserver(() => measure());
    resizeObserver.observe(wrap);
    measure();
    document.fonts?.ready.then(measure).catch(() => {});
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure, { passive: true });

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [steps]);

  const totalLabel = String(steps.length).padStart(2, "0");

  return (
    <div className={styles.layout}>
      {/* Sticky Left Column: Intro + Live Stage Tracker */}
      <aside className={styles.intro}>
        <div data-reveal="fade">
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
        <h2 id="approach-title" className={styles.title}>
          {title.map((line, i) => (
            <span key={line} className={styles.line} data-reveal style={revealDelay(90 + i * 80)}>
              {line}{" "}
            </span>
          ))}
        </h2>
        <p className={styles.body} data-reveal style={revealDelay(320)}>
          {body}
        </p>

        <div className={styles.tracker} aria-label="Journey progress">
          <div className={styles.trackerMeta}>
            <span className={styles.counter}>
              <span ref={counterNumRef} className={styles.counterCurrent}>
                {steps[0]?.number ?? "01"}
              </span>
              <span className={styles.counterTotal}> / {totalLabel}</span>
            </span>
            <span ref={stageTitleRef} className={styles.stageName}>
              {steps[0]?.title}
            </span>
          </div>
          <div className={styles.progressTrack} aria-hidden="true">
            <span
              ref={progressFillRef}
              className={styles.progressFill}
              style={{ transform: `scaleX(${(1 / steps.length).toFixed(4)})` }}
            />
          </div>
        </div>
      </aside>

      {/* Right Column: Spacious Six-Stage Guided Journey */}
      <div ref={wrapRef} className={styles.journey}>
        <svg ref={svgRef} className={styles.path} aria-hidden="true" focusable="false">
          <path ref={trackRef} className={styles.track} />
          <path ref={drawRef} className={styles.draw} />
        </svg>

        <ol className={styles.steps}>
          {steps.map((step, idx) => {
            const vars = {
              "--sway": step.imageSide === "left" ? 1 : -1,
            } as CSSProperties;

            return (
              <li key={step.number} className={styles.step} data-stage data-side={step.imageSide} style={vars}>
                <div className={styles.media}>
                  <PhotoAccents dots={STAGE_ACCENTS[idx % STAGE_ACCENTS.length]} />
                  <ShapeImage
                    image={step.image}
                    sizes="(max-width: 760px) 84vw, (max-width: 1023px) 42vw, 310px"
                  />
                </div>

                <div className={styles.lane} aria-hidden="true">
                  <span className={styles.pill} data-path-point>
                    {step.number}
                  </span>
                  <span className={styles.dot} data-path-point />
                </div>

                <article className={styles.card}>
                  <span className={styles.iconWrap} aria-hidden="true">
                    <Icon
                      name={step.icon}
                      size={step.icon === "community" ? 25 : 22}
                      strokeWidth={step.icon === "community" ? 1.85 : 1.65}
                      className={styles.icon}
                    />
                  </span>
                  <h3 className={styles.cardTitle}>
                    <span className="visually-hidden">Step {step.number}: </span>
                    {step.title}
                  </h3>
                  <p className={styles.cardText}>{step.description}</p>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
