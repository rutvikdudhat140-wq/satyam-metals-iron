"use client";

import React from "react";

interface CurvedHorizonProps {
  color?: string; // Fill color of the incoming section (e.g. "#090A0B", "#fbfbf9", "#08090a")
  height?: number; // Height in px
  glowColor?: string; // Border glow color (default amber #d87532)
  className?: string;
  inverted?: boolean; // Flip upside down if needed
}

export function CurvedHorizon({
  color = "#090A0B",
  height = 70,
  glowColor = "#d87532",
  className = "",
  inverted = false,
}: CurvedHorizonProps) {
  return (
    <div
      className={`relative w-full overflow-hidden pointer-events-none select-none z-20 -mb-[1px] ${className}`}
      style={{ height: `${height}px` }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 120"
        fill="none"
        preserveAspectRatio="none"
        className={`w-full h-full block ${inverted ? "rotate-180" : ""}`}
      >
        {/* Ambient Top Glow Line */}
        <path
          d="M0,120 Q720,0 1440,120"
          stroke={glowColor}
          strokeWidth="1.5"
          strokeOpacity="0.45"
          className="drop-shadow-[0_-4px_12px_rgba(216,117,50,0.6)]"
        />

        {/* Parabolic Solid Horizon Fill */}
        <path
          d="M0,120 Q720,0 1440,120 L1440,120 L0,120 Z"
          fill={color}
        />
        <path
          d="M0,120 Q720,0 1440,120 L1440,200 L0,200 Z"
          fill={color}
        />
      </svg>
    </div>
  );
}
