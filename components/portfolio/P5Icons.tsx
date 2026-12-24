import type { SVGProps } from "react";

export function P5Star({ size = 24, className, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M32 2l7.2 21.6L61 24.5l-17.2 12.8 6.4 21.7L32 45.8 13.8 59l6.4-21.7L3 24.5l21.8-.9L32 2z" />
    </svg>
  );
}

export function SparkBurst({ size = 110, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M60 4l9 38 35-18-18 35 30 11-30 11 18 35-35-18-9 38-9-38-35 18 18-35L4 70l30-11-18-35 35 18 9-38z"
        fill="currentColor"
        fillOpacity="0.9"
      />
      <circle cx="60" cy="60" r="14" fill="#060913" />
      <circle cx="60" cy="60" r="6" fill="#fafcff" />
    </svg>
  );
}

export function SightlessMark({ size = 22, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3 16C7.5 9.5 11.8 7 16 7s8.5 2.5 13 9c-4.5 6.5-8.8 9-13 9s-8.5-2.5-13-9z"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path d="M16 10.5l4.2 5.5-4.2 5.5-4.2-5.5 4.2-5.5z" fill="currentColor" />
      <path d="M5 27L27 5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="square" />
    </svg>
  );
}

export function ArrowDiag({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="square"
      aria-hidden="true"
      className={className}
    >
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

export function MenuGlyph({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
      <path d="M4 7h16M4 12h12M4 17h16" />
    </svg>
  );
}

export function CloseGlyph({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function ProjectMotif({
  motif,
  accent,
}: {
  motif: "prism" | "grid" | "orbit" | "blades";
  accent: string;
}) {
  if (motif === "prism") {
    return (
      <svg viewBox="0 0 240 180" className="w-full h-full" aria-hidden="true">
        <defs>
          <pattern id="dots-prism" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1.4" fill="rgba(255,255,255,0.22)" />
          </pattern>
        </defs>
        <rect width="240" height="180" fill="url(#dots-prism)" />
        <polygon points="120,22 204,148 36,148" fill="#060913" stroke="#fafcff" strokeWidth="4" />
        <polygon points="120,22 152,148 88,148" fill={accent} fillOpacity="0.9" />
        <polygon points="120,58 140,122 100,122" fill="#060913" />
        <circle cx="120" cy="100" r="8" fill="#fafcff" />
      </svg>
    );
  }
  if (motif === "grid") {
    return (
      <svg viewBox="0 0 240 180" className="w-full h-full" aria-hidden="true">
        <g stroke={accent} strokeOpacity="0.4" strokeWidth="1.5">
          <path d="M0 0l96 72M240 0l-96 72M0 180l96-72M240 180l-96-72" />
          <rect x="30" y="22" width="180" height="136" fill="none" />
          <rect x="64" y="46" width="112" height="88" fill="none" />
          <rect x="96" y="70" width="48" height="40" fill="#1846ff" stroke="#fafcff" strokeWidth="2.5" />
        </g>
        <path d="M120 78l10 12-10 12-10-12z" fill="#fafcff" />
      </svg>
    );
  }
  if (motif === "orbit") {
    return (
      <svg viewBox="0 0 240 180" className="w-full h-full" aria-hidden="true">
        <circle cx="120" cy="90" r="64" fill="none" stroke={accent} strokeWidth="2" strokeDasharray="8 6" />
        <ellipse cx="120" cy="90" rx="86" ry="30" transform="rotate(-18 120 90)" fill="none" stroke="#23a8ff" strokeWidth="4" />
        <rect x="94" y="64" width="52" height="52" transform="rotate(45 120 90)" fill="#fafcff" stroke="#060913" strokeWidth="4" />
        <circle cx="120" cy="90" r="10" fill="#1846ff" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 240 180" className="w-full h-full" aria-hidden="true">
      <polygon points="18,150 96,26 130,26 52,150" fill={accent} />
      <polygon points="74,150 152,26 186,26 108,150" fill="#fafcff" />
      <polygon points="130,150 208,26 226,26 148,150" fill="#1846ff" />
      <rect x="38" y="80" width="164" height="22" transform="skewX(-14)" fill="#060913" stroke="#bcd6ff" strokeWidth="2.5" />
    </svg>
  );
}
