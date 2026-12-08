import { useId } from "react";
import styles from "./SectionTransition.module.css";

export type GradientStop = {
  offset: string;
  color: string;
};

export type TransitionLayer = {
  /** Solid fill colour (used when `gradient` is not provided). */
  color?: string;
  /** Optional horizontal linear gradient stops across the ridge. */
  gradient?: GradientStop[];
  /** Fill opacity (0..1). Defaults to 1. */
  opacity?: number;
};

type SectionTransitionProps = {
  /** Three layered ridges (distant, mid, foreground) matching the approved footer transition geometry. */
  layers: [TransitionLayer, TransitionLayer, TransitionLayer];
  /** Optional variant to flip the horizontal asymmetry subtly between sections. */
  flip?: boolean;
  /** Optional CSS class for height / z-index tuning. */
  className?: string;
};

const RIDGE_PATHS = [
  "M0 78C220 26 450 44 700 84C950 124 1200 54 1440 22V180H0Z",
  "M0 112C270 138 520 74 800 84C1060 94 1260 122 1440 88V180H0Z",
  "M0 138C250 106 500 148 790 128C1050 110 1260 92 1440 116V180H0Z",
] as const;

/**
 * Reusable three-layer organic landscape transition based on the approved
 * Our Approach → Footer transition geometry.
 */
export function SectionTransition({ layers, flip = false, className }: SectionTransitionProps) {
  const uid = useId().replace(/:/g, "");

  return (
    <svg
      className={[styles.transition, flip && styles.flip, className].filter(Boolean).join(" ")}
      viewBox="0 0 1440 180"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        {layers.map((layer, i) =>
          layer.gradient ? (
            <linearGradient key={i} id={`${uid}-grad-${i}`} x1="0" y1="0" x2="1" y2="0">
              {layer.gradient.map((stop) => (
                <stop key={stop.offset} offset={stop.offset} stopColor={stop.color} />
              ))}
            </linearGradient>
          ) : null,
        )}
      </defs>

      {layers.map((layer, i) => (
        <path
          key={i}
          d={RIDGE_PATHS[i]}
          fill={layer.gradient ? `url(#${uid}-grad-${i})` : (layer.color ?? "currentColor")}
          fillOpacity={layer.opacity ?? 1}
        />
      ))}
    </svg>
  );
}
