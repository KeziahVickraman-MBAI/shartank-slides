import type { CSSProperties } from "react";

type Props = {
  width?: string;
  height?: string;
  style?: CSSProperties;
  className?: string;
  /** Accessible name; pass "" when a visible caption already names Snarks. */
  label?: string;
};

/** Snarks, the contrarian Shark: the angry-eyed coral fin, exactly as drawn in deck.html. */
export default function SnarksFin({ width, height, style, className, label = "Snarks, the contrarian Shark" }: Props) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 170 160"
      style={style}
      className={className}
      role={label ? "img" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
    >
      <path d="M35 140 Q 70 40 145 25 Q 110 80 135 140 Z" fill="#e2685a" stroke="#1f3347" strokeWidth="6" strokeLinejoin="round" />
      <path d="M85 80 l14 -6 M108 74 l12 4" stroke="#1f3347" strokeWidth="6" strokeLinecap="round" />
      <circle cx="96" cy="92" r="5" fill="#1f3347" />
      <circle cx="117" cy="92" r="5" fill="#1f3347" />
      <path d="M0 145 Q 21 130 42 145 T 85 145 T 128 145 T 170 145" fill="none" stroke="#1f3347" strokeWidth="6" />
    </svg>
  );
}
