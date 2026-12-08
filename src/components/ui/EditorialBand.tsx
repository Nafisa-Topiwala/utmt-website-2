import styles from "./EditorialBand.module.css";

type EditorialBandProps = {
  variant?: "hero" | "carousel";
  className?: string;
};

/**
 * Full-width horizontal botanical colour band that sits behind UTMT
 * silhouette hero photographs and the Blog landing carousel.
 */
export function EditorialBand({ variant = "hero", className }: EditorialBandProps) {
  return (
    <span
      className={[styles.band, variant === "carousel" ? styles.bandCarousel : "", className]
        .filter(Boolean)
        .join(" ")}
      aria-hidden="true"
    />
  );
}
