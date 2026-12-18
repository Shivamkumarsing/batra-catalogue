import React, { useId } from "react";

type BrandLogoProps = {
  variant?: "horizontal" | "stacked";
  tone?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
};



export function BrandEmblem({
  className = "w-10 h-10",
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const uid = useId().replace(/:/g, "");
  const gradId = `plateSpoonGrad-${uid}`;
  const maskId = `plateCutoutMask-${uid}`;

  const stopStart = tone === "light" ? "#E8CCA0" : "#CFA963";
  const stopMid = tone === "light" ? "#D8B782" : "#BD9348";
  const stopEnd = tone === "light" ? "#C59F5F" : "#9E7733";

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={stopStart} />
          <stop offset="55%" stopColor={stopMid} />
          <stop offset="100%" stopColor={stopEnd} />
        </linearGradient>

        {/* Clean gap around the spoon where it overlaps the right side of the plate */}
        <mask id={maskId}>
          <rect width="64" height="64" fill="white" />
          <ellipse cx="47.5" cy="21" rx="9.5" ry="12.8" fill="black" />
          <rect x="40.5" y="29" width="14" height="27" rx="7" fill="black" />
        </mask>
      </defs>

      {/* Dinner Plate (outer rim + solid inner center) */}
      <g mask={`url(#${maskId})`}>
        <circle
          cx="27"
          cy="32"
          r="20.5"
          stroke={`url(#${gradId})`}
          strokeWidth="4.4"
        />
        <circle cx="27" cy="32" r="12.5" fill={`url(#${gradId})`} />
      </g>

      {/* Spoon standing along the right edge */}
      <path
        d="M47.5 11C43.4 11 40.5 15.1 40.5 20.6C40.5 24.9 42.4 28.4 45.1 29.7V32.4C43.9 33 43.2 34.1 43.2 35.6V49.2C43.2 51.6 45.1 53.4 47.5 53.4C49.9 53.4 51.8 51.6 51.8 49.2V35.6C51.8 34.1 51.1 33 49.9 32.4V29.7C52.6 28.4 54.5 24.9 54.5 20.6C54.5 15.1 51.6 11 47.5 11Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  );
}

export default function BrandLogo({
  variant = "horizontal",
  tone = "light",
  size = "md",
  className = "",
}: BrandLogoProps) {
  const titleColor = tone === "light" ? "text-[#FAF5EC]" : "text-[#1E1915]";
  const subColor = tone === "light" ? "text-[#D9BC89]" : "text-[#A77F3D]";

  if (variant === "stacked") {
    const iconSize =
      size === "lg" ? "w-16 h-16" : size === "sm" ? "w-10 h-10" : "w-13 h-13";
    const titleSize =
      size === "lg"
        ? "text-4xl sm:text-[42px]"
        : size === "sm"
          ? "text-2xl"
          : "text-3xl";

    return (
      <div className={`inline-flex flex-col items-center text-center select-none ${className}`}>
        <BrandEmblem tone={tone} className={iconSize} />
        <span
          className={`mt-2.5 font-brand tracking-[0.14em] uppercase leading-none font-normal ${titleSize} ${titleColor}`}
        >
          BATRA
        </span>
        <span
          className={`mt-1.5 text-[10px] sm:text-[11px] font-medium tracking-[0.34em] uppercase ${subColor}`}
        >
          UTENSILS STORE
        </span>
      </div>
    );
  }

  const iconSize =
    size === "lg" ? "w-12 h-12" : size === "sm" ? "w-9 h-9" : "w-11 h-11";
  const titleSize =
    size === "lg" ? "text-2xl" : size === "sm" ? "text-xl" : "text-xl sm:text-[23px]";

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <BrandEmblem tone={tone} className={`${iconSize} shrink-0`} />
      <div className="flex flex-col leading-none">
        <span
          className={`font-brand tracking-[0.14em] uppercase font-normal ${titleSize} ${titleColor}`}
        >
          BATRA
        </span>
        <span
          className={`mt-1 text-[8px] sm:text-[9px] font-medium tracking-[0.28em] uppercase ${subColor}`}
        >
          UTENSILS STORE
        </span>
      </div>
    </div>
  );
}
