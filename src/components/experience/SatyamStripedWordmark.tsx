"use client";

import React, { useRef, useState } from "react";

export function SatyamStripedWordmark() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  // Generate 44 horizontal parallel scanlines
  const lines: number[] = [];
  const startY = 24;
  const endY = 320;
  const step = 6.8;
  for (let y = startY; y <= endY; y += step) {
    lines.push(parseFloat(y.toFixed(1)));
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full overflow-hidden bg-[#090A0B] pt-16 pb-12 sm:pt-24 sm:pb-16 select-none border-t border-white/[0.08]"
    >
      {/* 1. Subtle warm ambient glow behind the wordmark */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] max-w-[900px] h-[220px] rounded-full blur-[100px] transition-opacity duration-700 -z-0"
        style={{
          background: isHovered
            ? "radial-gradient(circle, rgba(216,117,50,0.18) 0%, rgba(255,255,255,0.06) 40%, transparent 70%)"
            : "radial-gradient(circle, rgba(216,117,50,0.10) 0%, rgba(255,255,255,0.03) 45%, transparent 75%)",
        }}
      />

      {/* 2. Top Header Tag / Pill */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 mb-6 sm:mb-10 flex items-center justify-between">
        <div className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] text-[#A8ADB2] uppercase tracking-[0.25em]">
          <span className="size-1.5 rounded-full bg-[#d87532] animate-pulse" />
          <span>EST. 2018 · GLOBAL SCRAP RECYCLING</span>
        </div>
        <div className="hidden sm:block font-mono text-[10px] sm:text-[11px] text-zinc-500 uppercase tracking-[0.2em]">
          SATYAM METALS TRADING LLC
        </div>
      </div>

      {/* 3. The Grand Striped / Slat Typography */}
      <div className="relative z-10 w-full max-w-[1560px] mx-auto px-4 sm:px-8">
        <svg
          viewBox="0 0 1600 320"
          className="w-full h-auto block"
          style={{ overflow: "visible" }}
          preserveAspectRatio="xMidYMid meet"
          aria-label="SATYAM"
          role="img"
        >
          <defs>
            {/* Mask: The bold uppercase text 'SATYAM' acts as the aperture mask */}
            <mask id="satyam-text-mask">
              <rect x="0" y="0" width="1600" height="320" fill="#000000" />
              <text
                x="50%"
                y="63%"
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#ffffff"
                style={{
                  fontFamily: "var(--font-rubik), 'Rubik', -apple-system, sans-serif",
                  fontWeight: 900,
                  fontSize: "305px",
                  letterSpacing: "0.075em",
                }}
              >
                SATYAM
              </text>
            </mask>

            {/* Static Metallic Base Linear Gradient */}
            <linearGradient id="satyam-line-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#60646b" stopOpacity="0.8" />
              <stop offset="15%" stopColor="#c2c6cb" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#f5f5f3" stopOpacity="1" />
              <stop offset="85%" stopColor="#c2c6cb" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#60646b" stopOpacity="0.8" />
            </linearGradient>

            {/* Interactive Spotlight Radial Gradient that tracks the mouse */}
            <radialGradient
              id="satyam-mouse-spotlight"
              cx={`${mousePos.x}%`}
              cy={`${mousePos.y}%`}
              r="30%"
              fx={`${mousePos.x}%`}
              fy={`${mousePos.y}%`}
            >
              <stop offset="0%" stopColor="#ffffff" stopOpacity={isHovered ? "1" : "0"} />
              <stop offset="45%" stopColor="#d87532" stopOpacity={isHovered ? "0.6" : "0"} />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Group 1: Base metallic horizontal scanlines masked by SATYAM text */}
          <g mask="url(#satyam-text-mask)">
            {lines.map((y, idx) => (
              <line
                key={`base-${idx}`}
                x1="0"
                y1={y}
                x2="1600"
                y2={y}
                stroke="url(#satyam-line-grad)"
                strokeWidth="2.2"
                strokeLinecap="butt"
              />
            ))}
          </g>

          {/* Group 2: Interactive light reflection overlay masked by SATYAM text */}
          <g mask="url(#satyam-text-mask)" style={{ mixBlendMode: "screen", pointerEvents: "none" }}>
            {lines.map((y, idx) => (
              <line
                key={`spot-${idx}`}
                x1="0"
                y1={y}
                x2="1600"
                y2={y}
                stroke="url(#satyam-mouse-spotlight)"
                strokeWidth="2.8"
                strokeLinecap="butt"
              />
            ))}
          </g>
        </svg>
      </div>

      {/* 4. Bottom Detail Bar */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 mt-4 sm:mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
        <span>FERROUS &amp; NON-FERROUS SCRAP</span>
        <span className="text-[#d87532] font-semibold tracking-[0.3em]">
          SUSTAINABLE METAL COMMODITIES
        </span>
        <span>FLORIDA · DUBAI · WORLDWIDE</span>
      </div>
    </div>
  );
}
