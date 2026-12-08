import styles from "./SectionCurve.module.css";

type SectionCurveProps = {
  /** Fill colour of the curve (usually the next section's background). */
  fill: string;
  /** Which edge of the parent section the curve sits on. */
  position?: "top" | "bottom";
  /** Curve shape: a gentle swell or a soft wave. */
  variant?: "swell" | "wave";
  className?: string;
};

const shapes = {
  swell: "M0 80V44C240 6 520 0 760 8s520 22 680 4v68Z",
  wave: "M0 80V30C180 58 380 64 620 40S1110 0 1440 34v46Z",
};

/** Soft organic edge used to blend one section into the next. */
export function SectionCurve({ fill, position = "bottom", variant = "swell", className }: SectionCurveProps) {
  return (
    <svg
      className={[styles.curve, styles[position], className].filter(Boolean).join(" ")}
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d={shapes[variant]} fill={fill} />
    </svg>
  );
}
