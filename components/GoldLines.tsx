import React from "react";

export function GoldCornerTopRight({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M40 -10C120 40 205 100 290 175"
        stroke="#C59F59"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      <path
        d="M95 -12C155 48 220 96 292 145"
        stroke="#C59F59"
        strokeOpacity="0.35"
        strokeWidth="1"
      />
      <path
        d="M150 -10C192 52 240 94 290 120"
        stroke="#C59F59"
        strokeOpacity="0.28"
        strokeWidth="0.9"
      />
      <path
        d="M12 -8C105 22 195 75 292 205"
        stroke="#C59F59"
        strokeOpacity="0.25"
        strokeWidth="0.9"
      />
    </svg>
  );
}

export function GoldCornerBottomLeft({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M-10 45C75 120 160 180 240 230"
        stroke="#C59F59"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      <path
        d="M-12 75C60 125 125 172 185 232"
        stroke="#C59F59"
        strokeOpacity="0.35"
        strokeWidth="1"
      />
      <path
        d="M-10 100C40 126 90 168 130 230"
        stroke="#C59F59"
        strokeOpacity="0.28"
        strokeWidth="0.9"
      />
      <path
        d="M-12 15C85 145 175 198 268 228"
        stroke="#C59F59"
        strokeOpacity="0.25"
        strokeWidth="0.9"
      />
    </svg>
  );
}
