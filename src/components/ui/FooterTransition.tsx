import { useId } from "react";
import styles from "./FooterTransition.module.css";

/**
 * Reusable global footer transition — exact geometry, curvature, gradient
 * stops, and layering of the approved Our Approach → Footer transition.
 * Place inside the bottom of any page's final section (position: relative).
 */
export function FooterTransition({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const gradId = `${uid}-footer-ridge`;

  return (
    <svg
      className={[styles.hills, className].filter(Boolean).join(" ")}
      viewBox="0 0 1440 160"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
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
        fill={`url(#${gradId})`}
      />
    </svg>
  );
}
