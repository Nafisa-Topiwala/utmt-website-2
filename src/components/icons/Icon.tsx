import type { SVGProps } from "react";

/* Line icon set — 24px grid, 1.5 stroke, round joins. Inherits currentColor. */

const paths = {
  people: (
    <>
      <circle cx="12" cy="7.5" r="2.75" />
      <path d="M6.75 19.25v-1.5a5.25 5.25 0 0 1 10.5 0v1.5" />
      <circle cx="5" cy="9.25" r="2" />
      <path d="M1.75 18.25v-.75A3.5 3.5 0 0 1 6 14.1" />
      <circle cx="19" cy="9.25" r="2" />
      <path d="M22.25 18.25v-.75A3.5 3.5 0 0 0 18 14.1" />
    </>
  ),
  community: (
    <>
      <circle cx="9.25" cy="8.25" r="3.25" />
      <path d="M3.5 19v-1.25a5.5 5.5 0 0 1 11 0V19" />
      <circle cx="16.5" cy="9" r="2.5" />
      <path d="M17 13.7a4.25 4.25 0 0 1 3.75 4.2V19" />
    </>
  ),
  book: (
    <>
      <path d="M12 6.5C10.2 5.1 7.6 4.5 3.75 4.75v13c3.85-.25 6.45.35 8.25 1.75 1.8-1.4 4.4-2 8.25-1.75v-13C16.4 4.5 13.8 5.1 12 6.5Z" />
      <path d="M12 6.5v13" />
    </>
  ),
  sprout: (
    <>
      <path d="M12 20.5V11" />
      <path d="M12 11C12 6.9 9.1 4.25 4.25 4.25 4.25 8.6 7.3 11 12 11Z" />
      <path d="M12 13.5c0-3.6 2.6-6 7.25-6 0 4-2.85 6-7.25 6Z" />
    </>
  ),
  honeycomb: (
    <>
      <path d="m12 3.25 3.25 1.88v3.74L12 10.75 8.75 8.87V5.13L12 3.25Z" />
      <path d="m7.75 10.75 3.25 1.88v3.74L7.75 18.25 4.5 16.37v-3.74l3.25-1.88Z" />
      <path d="m16.25 10.75 3.25 1.88v3.74l-3.25 1.88L13 16.37v-3.74l3.25-1.88Z" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.75" />
      <path d="M3.5 10.25h3.25l2 2.25-1.25 2.25 1 3.25" />
      <path d="M15.5 4.1 14.25 6.5l1.75 1.75h2.75" />
      <path d="M20.5 13.5h-3l-1.75 2 .75 3.6" />
    </>
  ),
  arrowUpRight: (
    <>
      <path d="M7 17 17 7" />
      <path d="M8.5 7H17v8.5" />
    </>
  ),
  mapPin: (
    <>
      <path d="M12 21s-6-5.2-6-10.5a6 6 0 1 1 12 0C18 15.8 12 21 12 21Z" />
      <circle cx="12" cy="10.5" r="2.25" />
    </>
  ),
  phone: (
    <>
      <path d="M21 16.4v2.6a1.8 1.8 0 0 1-1.96 1.8 17.8 17.8 0 0 1-7.77-2.76 17.5 17.5 0 0 1-5.4-5.4A17.8 17.8 0 0 1 3.1 4.86 1.8 1.8 0 0 1 4.9 2.9h2.6a1.8 1.8 0 0 1 1.8 1.55c.11.86.32 1.7.62 2.5a1.8 1.8 0 0 1-.4 1.9l-1.1 1.1a14.4 14.4 0 0 0 5.4 5.4l1.1-1.1a1.8 1.8 0 0 1 1.9-.4c.8.3 1.64.51 2.5.62A1.8 1.8 0 0 1 21 16.4Z" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5.25" width="18" height="13.5" rx="2.2" />
      <path d="m4 7 8 5.6L20 7" />
    </>
  ),
  facebook: (
    <path
      d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.24-1.46 1.5-1.46h1.5V4.46c-.26-.04-1.15-.11-2.18-.11-2.16 0-3.64 1.32-3.64 3.74v2.41H8.2v3h2.48V21h2.82Z"
      fill="currentColor"
      stroke="none"
    />
  ),
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="3.6" />
      <circle cx="17.1" cy="6.9" r="0.9" fill="currentColor" stroke="none" />
    </>
  ),
  linkedin: (
    <path
      d="M6.8 9.8v8.4H4.1V9.8h2.7Zm.18-2.85c0 .84-.64 1.5-1.54 1.5h-.02c-.88 0-1.52-.66-1.52-1.5s.65-1.5 1.55-1.5 1.53.66 1.53 1.5ZM19.9 13.4v4.8h-2.7v-4.48c0-1.13-.4-1.9-1.42-1.9-.77 0-1.23.52-1.44 1.02-.07.18-.09.43-.09.68v4.68h-2.7s.04-7.6 0-8.4h2.7v1.19c.36-.55 1-1.34 2.43-1.34 1.78 0 3.12 1.16 3.12 3.75Z"
      fill="currentColor"
      stroke="none"
    />
  ),
  x: (
    <path
      d="M17.6 4h2.5l-5.45 6.23L21 20h-5.02l-3.93-5.14L7.55 20H5.04l5.83-6.67L4.7 4h5.15l3.55 4.7L17.6 4Zm-.88 14.37h1.38L9.03 5.54H7.54l9.18 12.83Z"
      fill="currentColor"
      stroke="none"
    />
  ),
  youtube: (
    <>
      <rect x="2.75" y="5.5" width="18.5" height="13" rx="3.8" />
      <path d="m10.25 9.25 5.25 2.75-5.25 2.75V9.25Z" fill="currentColor" stroke="none" />
    </>
  ),
  chevronDown: <path d="m6.5 9.5 5.5 5 5.5-5" />,
  menu: (
    <>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </>
  ),
  close: (
    <>
      <path d="M6 6 18 18" />
      <path d="M18 6 6 18" />
    </>
  ),
  chevronLeft: <path d="m14.5 6.5-5 5.5 5 5.5" />,
  chevronRight: <path d="m9.5 6.5 5 5.5-5 5.5" />,
  arrowRight: (
    <>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  arrowLeft: (
    <>
      <path d="M19 12H5" />
      <path d="m11 6-6 6 6 6" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8.5" r="3.25" />
      <path d="M5.5 19.25a6.5 6.5 0 0 1 13 0" />
    </>
  ),
  award: (
    <>
      <path d="M22 10 12 5 2 10l10 5 10-5Z" />
      <path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.2" />
      <path d="M8 3.25V6.5M16 3.25V6.5M3.5 9.75h17" />
    </>
  ),
  fileText: (
    <>
      <path d="M14.5 3.5H7A2.2 2.2 0 0 0 4.8 5.7v12.6A2.2 2.2 0 0 0 7 20.5h10a2.2 2.2 0 0 0 2.2-2.2V8.2L14.5 3.5Z" />
      <path d="M14.5 3.5v4.7h4.7" />
      <path d="M8.5 12.5h7M8.5 16h5" />
    </>
  ),
} as const;

export type IconName = keyof typeof paths;

type IconProps = SVGProps<SVGSVGElement> & { name: IconName; size?: number };

export function Icon({ name, size = 24, strokeWidth = 1.5, ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}
