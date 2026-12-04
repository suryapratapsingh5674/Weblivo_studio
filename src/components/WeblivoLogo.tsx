"use client";

import Link from "next/link";

interface WeblivoLogoProps {
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function WeblivoMark({
  className = "h-7 w-7",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Stage 01: Foundation wireframe pillar */}
      <rect
        x="3"
        y="20"
        width="7"
        height="12"
        rx="1.2"
        stroke="currentColor"
        strokeOpacity="0.48"
        strokeWidth="1.5"
        className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/logo:-translate-y-0.5"
      />
      {/* Stage 02: Evolving structural pillar */}
      <rect
        x="14"
        y="13"
        width="7"
        height="19"
        rx="1.2"
        fill="currentColor"
        className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/logo:-translate-y-1"
      />
      {/* Stage 03: Forward growth apex */}
      <rect
        x="25"
        y="6"
        width="8"
        height="26"
        rx="1.2"
        fill="#B7F36B"
        className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/logo:-translate-y-1.5"
      />
      {/* Forward trajectory hairline */}
      <path
        d="M6.5 15.5L17.5 8.5L29 3"
        stroke="#B7F36B"
        strokeWidth="1.6"
        strokeLinecap="round"
        className="transition-opacity duration-300 group-hover/logo:opacity-100"
      />
      <circle cx="29" cy="3" r="1.75" fill="#B7F36B" />
    </svg>
  );
}

export function WeblivoLogo({
  showWordmark = true,
  size = "md",
  className = "",
}: WeblivoLogoProps) {
  const markSize =
    size === "sm" ? "h-6 w-6" : size === "lg" ? "h-8 w-8" : "h-7 w-7";
  const textSize =
    size === "sm"
      ? "text-[1rem]"
      : size === "lg"
        ? "text-[1.25rem]"
        : "text-[1.0625rem]";

  return (
    <Link
      href="/"
      aria-label="Weblivo Studio home"
      className={`group/logo inline-flex items-center gap-3 text-[#F4F4EF] transition-opacity hover:opacity-95 ${className}`}
    >
      <WeblivoMark className={markSize} />
      {showWordmark && (
        <span
          className={`font-display font-semibold tracking-[-0.025em] ${textSize}`}
        >
          Weblivo <span className="text-[#A1A69F] font-normal">Studio</span>
        </span>
      )}
    </Link>
  );
}
