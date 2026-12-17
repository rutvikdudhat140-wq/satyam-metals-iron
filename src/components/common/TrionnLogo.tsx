"use client";

import React from "react";

/* Crisp, Transparent Vector SVG of the Official Satyam International Emblem */
export function SatyamShipMark({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 660"
      className={className}
      fill="none"
      aria-label="SATYAM International Emblem"
      role="img"
    >
      {/* Outer twin compass arcs in signature warm gold/amber */}
      <path
        d="M 45.7 296 A 275 275 0 1 1 594.3 296"
        stroke="#D87532"
        strokeWidth={18}
        strokeLinecap="round"
      />
      <path
        d="M 80 291 A 241 241 0 1 1 560 288"
        stroke="#F7931E"
        strokeWidth={12}
        strokeLinecap="round"
      />

      {/* Carrier vessel hull - crisp platinum white */}
      <path
        d="M 96 344 Q 300 280 539 210 C 536 260 515 330 469 373 C 400 377 300 376 240 373 C 180 368 125 356 96 344 Z"
        fill="#FFFFFF"
        stroke="#FFFFFF"
        strokeWidth={4}
        strokeLinejoin="round"
      />

      {/* Bridge */}
      <path
        d="M 249 198 L 349 208 L 353 268 L 252 296 Z"
        fill="#FFFFFF"
        stroke="#FFFFFF"
        strokeWidth={4}
        strokeLinejoin="round"
      />

      {/* Radar wing - signature orange */}
      <path
        d="M 347 207 L 413 227 L 349 221 Z"
        fill="#D87532"
        stroke="#D87532"
        strokeWidth={4}
        strokeLinejoin="round"
      />

      {/* Stepped stern decks */}
      <path
        d="M 211 251 L 251 251 L 251 340 L 211 334 Z"
        fill="#FFFFFF"
      />
      <path
        d="M 176 283 L 211 283 L 211 345 L 176 344 Z"
        fill="#FFFFFF"
      />
      <path
        d="M 150 309 L 176 309 L 176 349 L 150 348 Z"
        fill="#FFFFFF"
      />

      {/* Funnel + Mast + Pennant */}
      <path
        d="M 290 150 L 330 150 L 326 200 L 292 200 Z"
        fill="#FFFFFF"
      />
      <path
        d="M 308 150 L 308 116"
        stroke="#D87532"
        strokeWidth={5}
        strokeLinecap="round"
      />
      <path
        d="M 308 115 L 321 111 L 308 123 Z"
        fill="#D87532"
      />

      {/* Sea waves */}
      <path
        d="M 8 382 Q 45 358 82 382 T 156 382 T 230 382 T 304 382 T 378 382 T 452 382 T 526 382 T 600 382 T 632 374"
        stroke="#FFFFFF"
        strokeWidth={14}
        strokeLinecap="round"
      />
      <path
        d="M 56 420 Q 92 396 128 420 T 200 420 T 272 420 T 344 420 T 416 420 T 488 420 T 560 420 T 604 412"
        stroke="#FFFFFF"
        strokeWidth={14}
        strokeLinecap="round"
      />
      <path
        d="M 24 456 Q 58 436 92 456 T 160 456 T 228 456 T 296 456 T 364 456 T 432 456 T 500 456 T 552 449"
        stroke="#D87532"
        strokeWidth={10}
        strokeLinecap="round"
      />

      {/* TM indicator */}
      <g>
        <circle cx={556} cy={84} r={24} stroke="#D87532" strokeWidth={4} />
        <text
          x={556}
          y={92}
          textAnchor="middle"
          fill="#D87532"
          style={{
            fontFamily: "var(--font-inter-tight), sans-serif",
            fontSize: 20,
            fontWeight: 700,
          }}
        >
          TM
        </text>
      </g>
    </svg>
  );
}

export function TrionnBrandLogo() {
  return (
    <div className="flex items-center gap-2.5 sm:gap-3.5 select-none group cursor-pointer py-1 min-w-0">
      {/* 100% Transparent Vector Emblem (Never a black box) */}
      <div className="relative size-9 sm:size-10 md:size-11 flex items-center justify-center shrink-0 drop-shadow-[0_0_12px_rgba(216,117,50,0.35)] group-hover:scale-105 transition-transform duration-300">
        <SatyamShipMark />
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col justify-center leading-none min-w-0">
        <span className="font-sans text-[16px] sm:text-[19px] md:text-[21px] font-bold tracking-[0.04em] text-white uppercase group-hover:text-[#d87532] transition-colors drop-shadow-sm truncate">
          Satyam
        </span>
        <span className="font-mono text-[8px] sm:text-[9.5px] md:text-[10.5px] font-bold tracking-[0.22em] text-[#d87532] uppercase mt-1 truncate">
          International
        </span>
      </div>
    </div>
  );
}
