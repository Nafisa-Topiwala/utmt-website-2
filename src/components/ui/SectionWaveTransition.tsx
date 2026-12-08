import { useId } from "react";
import styles from "./SectionWaveTransition.module.css";

interface SectionWaveTransitionProps {
  /** Whether the wave sits at the top edge or bottom edge of the dark forest section. */
  position: "top" | "bottom";
  /** Background colour of the adjacent light section (defaults to CSS var(--paper)). */
  lightColor?: string;
  /** Background colour of the dark section (defaults to CSS var(--forest), or "ridge" to match Footer gradient). */
  darkColor?: string;
}

/**
 * Reusable layered organic SVG wave transition derived from FooterTransition geometry.
 * Place inside a `position: relative` dark-forest section to blend seamlessly with
 * neighbouring light botanical sections.
 */
export function SectionWaveTransition({
  position,
  lightColor = "var(--paper, #f1f2df)",
  darkColor = "var(--forest, #293e1c)",
}: SectionWaveTransitionProps) {
  const uid = useId().replace(/:/g, "");
  const ridgeGradId = `${uid}-section-ridge`;
  const resolvedDarkFill =
    darkColor === "ridge" || darkColor === "botanical" ? `url(#${ridgeGradId})` : darkColor;

  if (position === "top") {
    return (
      <svg
        className={`${styles.wave} ${styles.waveTop}`}
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        {darkColor === "ridge" && (
          <defs>
            <linearGradient id={ridgeGradId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#586f30" />
              <stop offset="38%" stopColor="#3b5224" />
              <stop offset="72%" stopColor="#2a401a" />
              <stop offset="100%" stopColor="#223616" />
            </linearGradient>
          </defs>
        )}
        {darkColor === "botanical" && (
          <defs>
            <linearGradient id={ridgeGradId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#607d43" />
              <stop offset="38%" stopColor="#547039" />
              <stop offset="72%" stopColor="#476333" />
              <stop offset="100%" stopColor="#3d572e" />
            </linearGradient>
          </defs>
        )}
        <rect width="1440" height="160" fill={lightColor} />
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
          fill={resolvedDarkFill}
        />
      </svg>
    );
  }

  return (
    <svg
      className={`${styles.wave} ${styles.waveBottom}`}
      viewBox="0 0 1440 160"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M0 48C260 74 520 124 770 96C1020 68 1230 56 1440 92V160H0Z"
        fill="#9ab064"
        fillOpacity="0.58"
      />
      <path
        d="M0 90C220 114 460 96 720 88C980 80 1210 122 1440 106V160H0Z"
        fill="#d4e0b1"
        fillOpacity="0.74"
      />
      <path
        d="M0 116C220 100 450 116 710 128C990 140 1220 112 1440 132V160H0Z"
        fill={lightColor}
      />
    </svg>
  );
}
