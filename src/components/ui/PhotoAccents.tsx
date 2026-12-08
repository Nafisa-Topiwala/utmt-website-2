import type { CSSProperties } from "react";
import { revealDelay } from "@/lib/motion";
import styles from "./PhotoAccents.module.css";

export type PhotoAccentDot = {
  color: "honey" | "botanical" | "slate";
  /** Diameter in px (5-12px) */
  size: number;
  top?: string;
  right?: string;
  bottom?: string;
  left?: string;
  hideOnMobile?: boolean;
  delay?: number;
};

type PhotoAccentsProps = {
  dots: PhotoAccentDot[];
};

/**
 * Subtle solid circular brand accents anchored relative to a photographic
 * composition. Purely decorative and stationary after entrance reveal.
 */
export function PhotoAccents({ dots }: PhotoAccentsProps) {
  return (
    <>
      {dots.map((dot, idx) => (
        <span
          key={idx}
          aria-hidden="true"
          data-reveal="fade"
          className={[
            styles.dot,
            dot.color === "honey"
              ? styles.honey
              : dot.color === "slate"
                ? styles.slate
                : styles.botanical,
            dot.hideOnMobile && styles.hideOnMobile,
          ]
            .filter(Boolean)
            .join(" ")}
          style={
            {
              width: `${dot.size}px`,
              height: `${dot.size}px`,
              ...(dot.top !== undefined ? { top: dot.top } : null),
              ...(dot.right !== undefined ? { right: dot.right } : null),
              ...(dot.bottom !== undefined ? { bottom: dot.bottom } : null),
              ...(dot.left !== undefined ? { left: dot.left } : null),
              ...(dot.delay ? revealDelay(dot.delay) : null),
            } as CSSProperties
          }
        />
      ))}
    </>
  );
}
