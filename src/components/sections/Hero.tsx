import Image from "next/image";
import { hero } from "@/content/home";
import { Parallax } from "@/components/motion/Parallax";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTransition } from "@/components/ui/SectionTransition";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      {/* Layered background light: moss pool behind the headline, yellow-green lift top-left */}
      <span className={styles.light} aria-hidden="true" />

      {/* Photo — warm monochrome scene, honeycomb kept in colour. Masked (not overlaid)
          so it dissolves into the green field instead of being darkened by it. */}
      <div className={styles.media}>
        <Parallax speed={0.06} className={styles.parallax}>
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            fill
            priority
            quality={90}
            placeholder="blur"
            sizes="(max-width: 760px) 100vw, 70vw"
            className={styles.image}
            style={{ objectPosition: hero.image.position }}
          />
        </Parallax>
        <span className={styles.honeyGlow} aria-hidden="true" />
      </div>

      <span className={styles.grain} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <Eyebrow tone="light" className={styles.rise}>
            {hero.eyebrow}
          </Eyebrow>
          <h1 id="hero-title" className={styles.title}>
            <span className={styles.rise}>{hero.title.before}</span>{" "}
            <span className={styles.rise}>
              <em>{hero.title.emphasis}</em>
            </span>{" "}
            <span className={styles.rise}>{hero.title.after}</span>
          </h1>
          <p className={`${styles.lead} ${styles.rise}`}>{hero.lead}</p>
          <div className={`${styles.actions} ${styles.rise}`}>
            <Button href={hero.cta.href} variant="cream">
              {hero.cta.label}
            </Button>
          </div>
        </div>

        <a href="#purpose" className={`${styles.scroll} ${styles.rise}`}>
          <span className={styles.mouse} aria-hidden="true">
            <span className={styles.wheel} />
          </span>
          <span>{hero.scrollLabel}</span>
          <span className={styles.scrollLine} aria-hidden="true" />
        </a>
      </div>

      <SectionTransition
        layers={[
          { color: "#4a632c", opacity: 0.72 },
          { color: "#b3c684", opacity: 0.64 },
          { color: "#f8f4e9" },
        ]}
      />
    </section>
  );
}
