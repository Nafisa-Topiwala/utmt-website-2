import { approach } from "@/content/home";
import { ApproachJourney } from "./ApproachJourney";
import styles from "./Approach.module.css";

/**
 * "Our Approach" — sticky editorial introduction + stage tracker on the left,
 * paired with the spacious scroll-driven six-stage journey on the right.
 */
export function Approach() {
  return (
    <section id="approach" className={styles.approach} aria-labelledby="approach-title">
      <div className={styles.approachContainer}>
        <ApproachJourney
          eyebrow={approach.eyebrow}
          title={approach.title}
          body={approach.body}
          steps={approach.steps}
        />
      </div>
    </section>
  );
}
