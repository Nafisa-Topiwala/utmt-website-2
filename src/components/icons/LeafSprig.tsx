import type { SVGProps } from "react";

/** Decorative hand-drawn leaf sprig (from the approach section of the reference). */
export function LeafSprig(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 160 150" fill="none" aria-hidden="true" focusable="false" {...props}>
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path pathLength={1} d="M8 146C38 118 70 84 104 52c14-13 28-24 44-34" />
        <path pathLength={1} d="M40 116c-6-20-2-40 12-56 6 22 2 40-12 56Z" />
        <path pathLength={1} d="M40 116c0-18-2-36 4-52" />
        <path pathLength={1} d="M62 94c20-10 42-12 62-4-18 14-40 14-62 4Z" />
        <path pathLength={1} d="M62 94c20-4 40-6 60-4" />
        <path pathLength={1} d="M84 70c-2-22 8-42 26-54 2 22-8 40-26 54Z" />
        <path pathLength={1} d="M84 70c6-18 14-36 24-50" />
        <path pathLength={1} d="M110 46c16-4 32 0 44 10-16 8-32 6-44-10Z" />
        <path pathLength={1} d="M110 46c14 2 30 6 42 10" />
      </g>
    </svg>
  );
}
