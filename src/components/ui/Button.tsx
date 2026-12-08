import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/icons/Icon";
import styles from "./Button.module.css";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "cream" | "forest" | "honey";
  /** Show the ↗ arrow (default true) */
  arrow?: boolean;
  className?: string;
};

/** Pill-shaped call-to-action link. */
export function Button({ href, children, variant = "forest", arrow = true, className }: ButtonProps) {
  return (
    <Link href={href} className={[styles.button, styles[variant], className].filter(Boolean).join(" ")}>
      <span>{children}</span>
      {arrow && <Icon name="arrowUpRight" size={16} strokeWidth={1.8} className={styles.arrow} />}
    </Link>
  );
}
