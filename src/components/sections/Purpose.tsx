import { purpose } from "@/content/home";
import { ScrollDepth } from "@/components/motion/ScrollDepth";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PhotoAccents } from "@/components/ui/PhotoAccents";
import { SectionTransition } from "@/components/ui/SectionTransition";
import { ShapeImage } from "@/components/ui/ShapeImage";
import { revealDelay } from "@/lib/motion";
import styles from "./Purpose.module.css";

/**
 * "Our Purpose" — one editorial composition: a text block (eyebrow, heading and
 * a hairline-led paragraph that sits on the heading's lines) set against the
 * silhouette photograph.
 */
export function Purpose() {
  return (
    <section id="purpose" className={styles.purpose} aria-labelledby="purpose-title">
      <span className={styles.wash} aria-hidden="true" />

      <SectionTransition
        flip
        className={styles.bottomTransition}
        layers={[
          { color: "#e9efd1", opacity: 0.82 },
          { color: "#cfe0a6", opacity: 0.74 },
          { color: "#d7e5b6" },
        ]}
      />

      <div className={`container ${styles.spread}`}>
        <div className={styles.text}>
          <div className={styles.eyebrow} data-reveal="fade">
            <Eyebrow>{purpose.eyebrow}</Eyebrow>
          </div>

          <h2 id="purpose-title" className={styles.title}>
            <span className={styles.line} data-reveal style={revealDelay(90)}>
              {purpose.title.before}
            </span>{" "}
            <em className={styles.line} data-reveal style={revealDelay(170)}>
              {purpose.title.emphasis}
            </em>{" "}
            <span className={styles.line} data-reveal style={revealDelay(250)}>
              {purpose.title.after}
            </span>
          </h2>

          <div className={styles.lede}>
            <span className={styles.divider} aria-hidden="true" data-reveal="fade" style={revealDelay(360)} />
            <p className={styles.body} data-reveal style={revealDelay(420)}>
              {purpose.body}
            </p>
          </div>
        </div>

        <div className={styles.media} data-reveal="fade" style={revealDelay(140)}>
          <PhotoAccents
            dots={[
              { color: "honey", size: 11, top: "-10px", left: "14px", delay: 220 },
              { color: "slate", size: 6, top: "12px", right: "-12px", hideOnMobile: true, delay: 260 },
              { color: "botanical", size: 7, bottom: "-10px", right: "18px", hideOnMobile: true, delay: 300 },
            ]}
          />
          {/* Photo and wing read the same --depth, so they drift as one inside the fixed silhouette */}
          <ScrollDepth>
            <ShapeImage
              image={purpose.image}
              breakout={purpose.breakout}
              sizes="(max-width: 700px) 92vw, (max-width: 1100px) 55vw, 600px"
              flat
            />
          </ScrollDepth>
        </div>
      </div>
    </section>
  );
}
