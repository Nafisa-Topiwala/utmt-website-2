import Image from "next/image";
import type { CSSProperties } from "react";
import type { ContentImage, ShapeBreakout } from "@/content/home";
import { revealDelay } from "@/lib/motion";
import styles from "./ShapeImage.module.css";

type ShapeImageProps = {
  image: ContentImage;
  /** Responsive sizes hint for next/image */
  sizes: string;
  /** Show the offset green brand silhouette behind the photo */
  backdrop?: boolean;
  /**
   * Part of the subject that breaks out of the silhouette. Cut from the same
   * photo and rendered only outside the silhouette, so it continues the
   * photographed subject seamlessly past the frame edge.
   */
  breakout?: ShapeBreakout;
  /** No card shadow — the photograph sits directly on the page */
  flat?: boolean;
  priority?: boolean;
  className?: string;
};

/**
 * Photo clipped to the UTMT brand silhouette (Brand guidelines/image shapes.jpg):
 * a rounded rectangle with diagonal cuts at the top-left and bottom-right.
 * The frame keeps the silhouette's exact 698:384 proportion so the cut angles
 * never distort.
 */
export function ShapeImage({ image, sizes, backdrop = false, breakout, flat = false, priority = false, className }: ShapeImageProps) {
  const rootClass = [styles.root, backdrop && styles.withBackdrop, breakout && styles.withBreakout, flat && styles.flat, className]
    .filter(Boolean)
    .join(" ");

  return (
    <figure className={rootClass}>
      {backdrop && <span className={styles.backdrop} aria-hidden="true" />}
      <div className={styles.frame}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          quality={85}
          priority={priority}
          placeholder="blur"
          className={styles.image}
          style={
            {
              objectPosition: image.position ?? "50% 50%",
              ...(image.zoom ? { "--zoom": image.zoom, transformOrigin: image.position ?? "50% 50%" } : null),
            } as CSSProperties
          }
        />
      </div>

      {breakout && <Breakout breakout={breakout} />}
    </figure>
  );
}

function Breakout({ breakout }: { breakout: ShapeBreakout }) {
  const { box } = breakout;
  const boxStyle: CSSProperties = {
    left: `${box.left}%`,
    top: `${box.top}%`,
    width: `${box.width}%`,
    height: `${box.height}%`,
  };

  return (
    // Fades in after the photo has settled: the wing "emerges" from the silhouette.
    // Opacity only — any movement would misregister it against the photo.
    <div className={styles.breakout} data-reveal="fade" style={revealDelay(breakout.revealDelay ?? 900)} aria-hidden="true">
      <span className={styles.breakoutFrame}>
        <span className={styles.cutoutBox} style={boxStyle}>
          <Image src={breakout.src} alt="" fill sizes={breakout.sizes} quality={90} className={styles.cutout} />
        </span>
      </span>
    </div>
  );
}
