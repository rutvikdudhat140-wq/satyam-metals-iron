"use client";

import React, { useEffect, useState, useRef } from "react";

interface SatyamLoaderProps {
  onComplete?: () => void;
  isReady?: boolean;
}

const BG = "#FFFFFF";
const INK = "#141517"; // Rich deep obsidian charcoal
const ACCENT = "#D9AE48"; // Warm metallic gold
const ORANGE = "#E0722A"; // Signature Satyam orange accent

/* Centered SATYAM Logo Mark with Automatic Self-Drawing on White Theme */
function SatyamMark() {
  return (
    <svg
      viewBox="0 0 640 660"
      className="w-[min(70vw,340px)] max-h-[70vh] overflow-visible drop-shadow-[0_12px_32px_rgba(0,0,0,0.06)]"
      fill="none"
      aria-label="SATYAM International"
      role="img"
    >
      {/* Twin arcs — compass ring in elegant gold */}
      <path
        d="M 45.7 296 A 275 275 0 1 1 594.3 296"
        stroke={ACCENT}
        strokeWidth={16}
        strokeLinecap="round"
        pathLength={1}
        className="loader-stroke-arc1"
      />
      <path
        d="M 80 291 A 241 241 0 1 1 560 288"
        stroke={ACCENT}
        strokeWidth={11}
        strokeLinecap="round"
        pathLength={1}
        className="loader-stroke-arc2"
      />

      {/* Hull — deep obsidian charcoal */}
      <path
        d="M 96 344 Q 300 280 539 210 C 536 260 515 330 469 373 C 400 377 300 376 240 373 C 180 368 125 356 96 344 Z"
        stroke={INK}
        strokeWidth={5.5}
        strokeLinejoin="round"
        pathLength={1}
        fill={INK}
        className="loader-stroke-vessel"
      />

      {/* Bridge + radar wing */}
      <path
        d="M 249 198 L 349 208 L 353 268 L 252 296 Z"
        stroke={INK}
        strokeWidth={5}
        strokeLinejoin="round"
        pathLength={1}
        fill={INK}
        className="loader-stroke-vessel"
      />
      <path
        d="M 347 207 L 413 227 L 349 221 Z"
        stroke={ORANGE}
        strokeWidth={4}
        strokeLinejoin="round"
        pathLength={1}
        fill={ORANGE}
        className="loader-stroke-vessel"
      />

      {/* Stepped stern decks */}
      <path
        d="M 211 251 L 251 251 L 251 340 L 211 334 Z"
        stroke={INK}
        strokeWidth={4.5}
        strokeLinejoin="round"
        pathLength={1}
        fill={INK}
        className="loader-stroke-vessel"
      />
      <path
        d="M 176 283 L 211 283 L 211 345 L 176 344 Z"
        stroke={INK}
        strokeWidth={4.5}
        strokeLinejoin="round"
        pathLength={1}
        fill={INK}
        className="loader-stroke-vessel"
      />
      <path
        d="M 150 309 L 176 309 L 176 349 L 150 348 Z"
        stroke={INK}
        strokeWidth={4.5}
        strokeLinejoin="round"
        pathLength={1}
        fill={INK}
        className="loader-stroke-vessel"
      />

      {/* Funnel + mast + pennant */}
      <path
        d="M 290 150 L 330 150 L 326 200 L 292 200 Z"
        stroke={INK}
        strokeWidth={4.5}
        strokeLinejoin="round"
        pathLength={1}
        fill={INK}
        className="loader-stroke-vessel"
      />
      <path
        d="M 308 150 L 308 116"
        stroke={ORANGE}
        strokeWidth={4.5}
        strokeLinecap="round"
        pathLength={1}
        className="loader-stroke-vessel"
      />
      <path
        d="M 308 115 L 321 111 L 308 123 Z"
        stroke={ORANGE}
        strokeWidth={3.5}
        strokeLinejoin="round"
        pathLength={1}
        fill={ORANGE}
        className="loader-stroke-vessel"
      />

      {/* Sea waves — deep charcoal */}
      <path
        d="M 8 382 Q 45 358 82 382 T 156 382 T 230 382 T 304 382 T 378 382 T 452 382 T 526 382 T 600 382 T 632 374"
        stroke={INK}
        strokeWidth={13}
        strokeLinecap="round"
        pathLength={1}
        className="loader-stroke-waves"
      />
      <path
        d="M 56 420 Q 92 396 128 420 T 200 420 T 272 420 T 344 420 T 416 420 T 488 420 T 560 420 T 604 412"
        stroke={INK}
        strokeWidth={13}
        strokeLinecap="round"
        pathLength={1}
        className="loader-stroke-waves"
      />
      <path
        d="M 24 456 Q 58 436 92 456 T 160 456 T 228 456 T 296 456 T 364 456 T 432 456 T 500 456 T 552 449"
        stroke={ACCENT}
        strokeWidth={8.5}
        strokeLinecap="round"
        pathLength={1}
        className="loader-stroke-waves"
      />

      {/* Deck cut slashes — carved with pure background white */}
      <path
        d="M 368 274 C 402 270 436 262 468 250"
        stroke={BG}
        strokeWidth={9}
        strokeLinecap="round"
        pathLength={1}
        className="loader-stroke-vessel"
      />
      <path
        d="M 398 302 C 418 299 438 295 458 288"
        stroke={BG}
        strokeWidth={6}
        strokeLinecap="round"
        pathLength={1}
        className="loader-stroke-vessel"
      />

      {/* Wordmark "SATYAM" in bold deep obsidian */}
      <text
        x={320}
        y={545}
        textAnchor="middle"
        fill={INK}
        className="loader-text"
        style={{
          fontFamily: "var(--font-inter-tight), sans-serif",
          fontSize: 82,
          fontWeight: 800,
          letterSpacing: 8,
        }}
      >
        SATYAM
      </text>

      {/* "INTERNATIONAL" in gold accent */}
      <text
        x={326}
        y={598}
        textAnchor="middle"
        fill={ORANGE}
        className="loader-text"
        style={{
          fontFamily: "var(--font-inter-tight), sans-serif",
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: 13,
        }}
      >
        INTERNATIONAL
      </text>

      {/* TM in subtle charcoal */}
      <g className="loader-text">
        <circle cx={556} cy={84} r={26} stroke={INK} strokeWidth={4} pathLength={1} className="loader-stroke-tm" />
        <text
          x={556}
          y={93}
          textAnchor="middle"
          fill={INK}
          style={{
            fontFamily: "var(--font-inter-tight), sans-serif",
            fontSize: 22,
            fontWeight: 700,
          }}
        >
          TM
        </text>
      </g>
    </svg>
  );
}

export function SatyamLoader({ onComplete, isReady = true }: SatyamLoaderProps) {
  const [visible, setVisible] = useState(true);
  const [minTimePassed, setMinTimePassed] = useState(false);
  const [isFading, setIsFading] = useState(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // Minimum 2.4s for the elegant logo drawing animation to complete
  useEffect(() => {
    const timer = setTimeout(() => {
      setMinTimePassed(true);
    }, 2400);

    return () => clearTimeout(timer);
  }, []);

  // Safety fallback: dismiss after max 4.2s if video stalls
  useEffect(() => {
    const safety = setTimeout(() => {
      setIsFading(true);
      setTimeout(() => {
        setVisible(false);
        onCompleteRef.current?.();
      }, 500);
    }, 4200);

    return () => clearTimeout(safety);
  }, []);

  // When BOTH logo drawing finished AND hero video is ready & playing:
  useEffect(() => {
    if (minTimePassed && isReady) {
      const fadeTimer = setTimeout(() => {
        setIsFading(true);
      }, 50);

      const hideTimer = setTimeout(() => {
        setVisible(false);
        onCompleteRef.current?.();
      }, 600);

      return () => {
        clearTimeout(fadeTimer);
        clearTimeout(hideTimer);
      };
    }
  }, [minTimePassed, isReady]);

  if (!visible) return null;

  return (
    <div
      id="loader"
      role="status"
      aria-label="Loading"
      className={`fixed inset-0 z-[300] flex items-center justify-center select-none transition-opacity duration-500 ease-out cursor-pointer ${
        isFading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{ backgroundColor: BG }}
      onClick={() => {
        setIsFading(true);
        setTimeout(() => {
          setVisible(false);
          onCompleteRef.current?.();
        }, 300);
      }}
    >
      <SatyamMark />
    </div>
  );
}
