import type { ReactNode } from "react";
import styles from "./Eyebrow.module.css";

type EyebrowProps = {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
};

/** Small uppercase section label with the honey accent dash beneath it. */
export function Eyebrow({ children, tone = "dark", className }: EyebrowProps) {
  return (
    <p className={[styles.eyebrow, styles[tone], className].filter(Boolean).join(" ")}>{children}</p>
  );
}
