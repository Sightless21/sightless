import type { SVGProps } from "react";

export function P5RStarburst({
  size = 160,
  className,
  ...props
}: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M100 2l13 47 36-32-11 47 47-10-33 35 46 15-46 15 33 35-47-10 11 47-36-32-13 47-13-47-36 32 11-47-47 10 33-35L2 104l46-15-33-35 47 10-11-47 36 32L100 2z" />
    </svg>
  );
}

export function P5RStar({
  size = 18,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M32 2l7.8 21.2L62 24l-17.4 13.2 6.8 21.8L32 45.6 12.6 59l6.8-21.8L2 24l22.2-.8L32 2z" />
    </svg>
  );
}

export function P5RMaskEye({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path
        d="M2 18L10 8h16l8 10-8 10H10L2 18z"
        fill="#0038ff"
        stroke="#ffffff"
        strokeWidth="2.8"
      />
      <path d="M18 11l6 7-6 7-6-7 6-7z" fill="#ffffff" />
      <path d="M6 30L30 6" stroke="#ffffff" strokeWidth="3" strokeLinecap="square" />
    </svg>
  );
}

export function P5RArrow({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="square"
      aria-hidden="true"
    >
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export function P5RMenuIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
      <path d="M3 6h18M5 12h16M3 18h14" />
    </svg>
  );
}

export function P5RCloseIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" aria-hidden="true">
      <path d="M5 5l14 14M19 5L5 19" />
    </svg>
  );
}
