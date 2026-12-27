import React from "react";
import { cn } from "@/config/theme";

interface AsrLogoProps {
  variant?: "light" | "dark";
  showSubtitle?: boolean;
  size?: "sm" | "md" | "lg";
}

/**
 * Geometric vector logo for ASR Academy: three balanced physics orbitals
 * surrounding a central crimson spark of independent problem-solving.
 */
export function AsrLogo({
  variant = "light",
  showSubtitle = false,
  size = "md",
}: AsrLogoProps) {
  const iconSizes = {
    sm: "h-9 w-9",
    md: "h-10 w-10",
    lg: "h-12 w-12",
  };

  const titleSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className={cn(iconSizes[size], "shrink-0")}
      >
        <g transform="translate(32 32)">
          <ellipse rx="25" ry="9.5" stroke="#2B95D6" strokeWidth="3" />
          <ellipse
            rx="25"
            ry="9.5"
            stroke="#2B95D6"
            strokeWidth="3"
            transform="rotate(60)"
          />
          <ellipse
            rx="25"
            ry="9.5"
            stroke="#2B95D6"
            strokeWidth="3"
            transform="rotate(-60)"
          />
          <circle cx="25" cy="0" r="3.2" fill="#2B95D6" />
          <circle cx="-12.5" cy="21.65" r="3.2" fill="#2B95D6" />
          <circle cx="-12.5" cy="-21.65" r="3.2" fill="#2B95D6" />
          <path
            d="M0 -9 L2.4 -2.4 L9 0 L2.4 2.4 L0 9 L-2.4 2.4 L-9 0 L-2.4 -2.4 Z"
            fill="#9E1F3F"
          />
        </g>
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display font-extrabold tracking-tight",
            titleSizes[size],
            variant === "dark" ? "text-white" : "text-[#0E2F3D]"
          )}
        >
          ASR Academy
        </span>
        {showSubtitle && (
          <span
            className={cn(
              "mt-1 text-[10px] font-bold uppercase tracking-[0.16em]",
              variant === "dark" ? "text-[#7CC4F0]" : "text-[#2B95D6]"
            )}
          >
            Physics Mentorship
          </span>
        )}
      </div>
    </div>
  );
}
