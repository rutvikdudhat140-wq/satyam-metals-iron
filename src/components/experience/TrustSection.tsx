"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { ScrollAnimatedHeading } from "@/components/ui/scroll-animated-text";
import {
  ShieldCheck,
  TrendingUp,
  Scale,
  Ship,
  Eye,
  CheckCircle2,
  LockOpen,
  ArrowLeftRight,
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface DataChannel {
  id: string;
  code: string;
  name: string;
  buyerData: string;
  sellerData: string;
  satyamRole: string;
}

const DATA_CHANNELS: DataChannel[] = [
  {
    id: "pricing",
    code: "01",
    name: "PRICING & INDEX",
    buyerData: "LME Cash Settlement + $18/MT Freight Basis",
    sellerData: "LME Cash Settlement + $18/MT Freight Basis",
    satyamRole: "Zero-markup transparent formula: buyer & seller see the exact execution spread.",
  },
  {
    id: "cargo",
    code: "02",
    name: "VESSEL TELEMETRY",
    buyerData: "M/V Satira · 34,800 MT HMS · Draft 10.4m · ETA 18:00 UTC",
    sellerData: "M/V Satira · 34,800 MT HMS · Draft 10.4m · ETA 18:00 UTC",
    satyamRole: "Live satellite AIS & draft surveys streamed synchronously to both terminals.",
  },
  {
    id: "assay",
    code: "03",
    name: "ASSAY CERTIFICATES",
    buyerData: "Fe 98.4% · Purity 99.4% · Moisture 0.8% · Radioactivity: Zero",
    sellerData: "Fe 98.4% · Purity 99.4% · Moisture 0.8% · Radioactivity: Zero",
    satyamRole: "Third-party Alex Stewart / SGS assay certificates uploaded without alterations.",
  },
  {
    id: "settlement",
    code: "04",
    name: "ESCROW SETTLEMENT",
    buyerData: "LC Released on Clean On-Board B/L & Final Weight Cert",
    sellerData: "LC Released on Clean On-Board B/L & Final Weight Cert",
    satyamRole: "Instant multi-currency liquidity release backed by verified delivery covenants.",
  },
];

export function TrustSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const owRef = useRef<HTMLDivElement>(null);
  const owFRef = useRef<HTMLSpanElement>(null);
  const diagramRef = useRef<SVGSVGElement>(null);
  const columnsRef = useRef<HTMLDivElement>(null);

  const [activeChannel, setActiveChannel] = useState<number>(0);
  const [pulseKey, setPulseKey] = useState<number>(0);

  useEffect(() => {
    if (typeof window === "undefined" || !sectionRef.current) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      // 1. OPEN BOOK text reveal
      if (owFRef.current && !reduce) {
        gsap.fromTo(
          owFRef.current,
          { clipPath: "inset(0 100% 0 0)" },
          {
            clipPath: "inset(0 0% 0 0)",
            ease: "none",
            scrollTrigger: {
              trigger: owRef.current,
              start: "top 85%",
              end: "bottom 35%",
              scrub: true,
            },
          }
        );
      }

      if (owRef.current && !reduce) {
        gsap.fromTo(
          owRef.current,
          { x: () => window.innerWidth * 0.05 },
          {
            x: () => -window.innerWidth * 0.05,
            ease: "none",
            scrollTrigger: {
              trigger: owRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      // 2. Diagram Paths Draw Animation
      if (diagramRef.current && !reduce) {
        const paths = diagramRef.current.querySelectorAll(".trust-path");
        paths.forEach((p) => {
          gsap.set(p, { strokeDasharray: 1400, strokeDashoffset: 1400 });
        });

        gsap.to(paths, {
          strokeDashoffset: 0,
          duration: 1.6,
          ease: "power2.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: diagramRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });

        gsap.from(diagramRef.current.querySelectorAll(".trust-element"), {
          scale: 0.85,
          opacity: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: diagramRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        });
      }


      // 3. Staggered fade in for the 3 Editorial Columns
      if (columnsRef.current && !reduce) {
        const cols = columnsRef.current.querySelectorAll(".trust-col");
        gsap.fromTo(
          cols,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: columnsRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currentChannel = DATA_CHANNELS[activeChannel];

  const handleSelectChannel = (idx: number) => {
    setActiveChannel(idx);
    setPulseKey((prev) => prev + 1);
  };

  return (
    <section
      ref={sectionRef}
      id="trust"
      className="relative w-full bg-[#f6f6f4] text-[#090a0b] py-20 sm:py-28 select-none border-t border-b border-black/[0.08]"
      aria-label="06 Transparency & Trust - Open Book Trading Model"
    >
      <div className="wrap relative z-10 max-w-[1480px] mx-auto px-6 sm:px-10">
        {/* Eyebrow Label */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/[0.04] border border-black/[0.08] font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#d87532] mb-4">
          <span className="size-1.5 rounded-full bg-[#d87532] animate-pulse" />
          <span>06 {"//"} TRANSPARENCY & TRUST</span>
        </div>

        {/* Section Headline */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-4">
          <div className="max-w-4xl">
            <ScrollAnimatedHeading
              tag="h2"
              type="lines"
              className="text-4xl sm:text-6xl lg:text-7xl font-medium uppercase tracking-tight text-[#090a0b] leading-[1.02]"
              trigger="#trust"
              start="top 85%"
              stagger={0.12}
              duration={1}
              ease="power3.out"
              once
            >
              Trust is built on transparency.
            </ScrollAnimatedHeading>
          </div>

          <div className="max-w-md">
            <p className="font-mono text-xs sm:text-[13px] text-zinc-600 leading-relaxed font-light">
              We share raw market pricing indices, freight contracts, and discharge port telemetry with both buyers and sellers simultaneously so every stakeholder transacts on identical facts.
            </p>
          </div>
        </div>

        {/* Massive Kinetic "OPEN BOOK" Typographic Reveal */}
        <div ref={owRef} className="ow relative my-4 sm:my-8" id="ow" aria-hidden="true">
          <span className="o font-medium tracking-tighter text-transparent [-webkit-text-stroke:2px_#090a0b]">
            Open book
          </span>
          <span
            ref={owFRef}
            className="f absolute inset-0 font-medium tracking-tighter text-[#090a0b]"
            id="owF"
            style={{ clipPath: "inset(0 100% 0 0)" }}
          >
            Open book
          </span>
        </div>

        {/* ------------------------------------------------------------- */}
        {/* MINIMALIST INLINE DATA CHANNEL SELECTOR (UNBOXED)             */}
        {/* ------------------------------------------------------------- */}
        <div className="mt-8 pt-4 border-t border-black/[0.08] flex flex-wrap items-center justify-center sm:justify-between gap-3 sm:gap-4 font-mono text-xs text-center sm:text-left">
          <div className="flex items-center justify-center gap-2 text-zinc-500 uppercase tracking-widest text-[10px] sm:text-[11px] w-full sm:w-auto">
            <LockOpen className="size-3.5 text-[#d87532]" />
            <span className="text-[#090a0b] font-bold">SYNCHRONIZED DATA STREAM:</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-4">
            {DATA_CHANNELS.map((ch, idx) => (
              <button
                key={ch.id}
                onClick={() => handleSelectChannel(idx)}
                className={`py-1 px-2 sm:px-2.5 rounded transition-all duration-200 cursor-pointer flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs ${
                  activeChannel === idx
                    ? "bg-[#090a0b] text-white font-bold"
                    : "text-zinc-600 hover:text-black hover:bg-black/[0.04]"
                }`}
              >
                <span className={activeChannel === idx ? "text-[#d87532]" : "text-zinc-400"}>
                  {ch.code}
                </span>
                <span>{ch.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ------------------------------------------------------------- */}
        {/* ARCHITECTURAL HORIZONTAL VECTOR SCHEMATIC (UNIFIED ADU LAYOUT) */}
        {/* ------------------------------------------------------------- */}
        <div className="relative my-4 sm:my-6 w-full flex flex-col items-center justify-center">
          {/* Subtle Mobile Horizontal Indicator */}
          <div className="flex md:hidden items-center justify-center gap-1.5 text-[10.5px] font-mono text-zinc-500 uppercase tracking-wider mb-2">
            <ArrowLeftRight className="size-3 text-[#d87532] animate-pulse" />
            <span>HORIZONTAL OPEN-BOOK DATA FLOW</span>
          </div>

          <div className="w-full overflow-x-auto no-scrollbar py-2 px-1">
            <div className="w-full max-w-5xl mx-auto flex items-center justify-center">
              <svg
                ref={diagramRef}
                viewBox="0 0 1400 360"
                className="w-full max-w-full h-auto block mx-auto select-none"
                preserveAspectRatio="xMidYMid meet"
              >
            <defs>
              <linearGradient id="streamGradLeft" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#090a0b" stopOpacity="0.3" />
                <stop offset="60%" stopColor="#090a0b" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#d87532" />
              </linearGradient>

              <linearGradient id="streamGradRight" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#d87532" />
                <stop offset="40%" stopColor="#090a0b" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#090a0b" stopOpacity="0.3" />
              </linearGradient>

              <filter id="amberPulseGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Baseline Center Grid & Coordinate Guide */}
            <line
              x1="100"
              y1="180"
              x2="1300"
              y2="180"
              stroke="rgba(9,10,11,0.06)"
              strokeWidth="1.5"
              strokeDasharray="6 8"
            />

            {/* Precision Caliper Vertical Scales at Sides */}
            <g stroke="#090a0b" strokeWidth="1" opacity="0.25">
              <line x1="200" y1="60" x2="200" y2="300" />
              <line x1="190" y1="60" x2="200" y2="60" />
              <line x1="195" y1="120" x2="200" y2="120" />
              <line x1="190" y1="180" x2="200" y2="180" />
              <line x1="195" y1="240" x2="200" y2="240" />
              <line x1="190" y1="300" x2="200" y2="300" />

              <line x1="1200" y1="60" x2="1200" y2="300" />
              <line x1="1200" y1="60" x2="1210" y2="60" />
              <line x1="1200" y1="120" x2="1205" y2="120" />
              <line x1="1200" y1="180" x2="1210" y2="180" />
              <line x1="1200" y1="240" x2="1205" y2="240" />
              <line x1="1200" y1="300" x2="1210" y2="300" />
            </g>

            {/* Upper Conduits (Buyer -> Satyam & Satyam -> Seller) */}
            <path
              className="trust-path"
              d="M 230 100 C 420 100, 560 180, 700 180 C 840 180, 980 100, 1170 100"
              fill="none"
              stroke="#090a0b"
              strokeWidth="1.8"
              opacity="0.8"
            />
            {/* Lower Conduits (Buyer -> Satyam & Satyam -> Seller) */}
            <path
              className="trust-path"
              d="M 230 260 C 420 260, 560 180, 700 180 C 840 180, 980 260, 1170 260"
              fill="none"
              stroke="#090a0b"
              strokeWidth="1.8"
              opacity="0.8"
            />

            {/* Glowing Amber Direct Axis Rays */}
            <path
              className="trust-path"
              d="M 230 176 L 700 176"
              fill="none"
              stroke="url(#streamGradLeft)"
              strokeWidth="2.5"
            />
            <path
              className="trust-path"
              d="M 230 184 L 700 184"
              fill="none"
              stroke="url(#streamGradLeft)"
              strokeWidth="2.5"
            />
            <path
              className="trust-path"
              d="M 700 176 L 1170 176"
              fill="none"
              stroke="url(#streamGradRight)"
              strokeWidth="2.5"
            />
            <path
              className="trust-path"
              d="M 700 184 L 1170 184"
              fill="none"
              stroke="url(#streamGradRight)"
              strokeWidth="2.5"
            />

            {/* ANIMATED OPTICAL PARTICLES */}
            <circle r="4" fill="#d87532" filter="url(#amberPulseGlow)">
              <animateMotion
                key={`p1-${pulseKey}`}
                path="M 230 100 C 420 100, 560 180, 700 180"
                dur="2.5s"
                repeatCount="indefinite"
              />
            </circle>
            <circle r="4" fill="#d87532" filter="url(#amberPulseGlow)">
              <animateMotion
                key={`p2-${pulseKey}`}
                path="M 230 260 C 420 260, 560 180, 700 180"
                dur="2.5s"
                repeatCount="indefinite"
              />
            </circle>
            <circle r="4" fill="#d87532" filter="url(#amberPulseGlow)">
              <animateMotion
                key={`p3-${pulseKey}`}
                path="M 700 180 C 840 180, 980 100, 1170 100"
                dur="2.5s"
                repeatCount="indefinite"
              />
            </circle>
            <circle r="4" fill="#d87532" filter="url(#amberPulseGlow)">
              <animateMotion
                key={`p4-${pulseKey}`}
                path="M 700 180 C 840 180, 980 260, 1170 260"
                dur="2.5s"
                repeatCount="indefinite"
              />
            </circle>

            {/* Direct Horizontal Laser Pulses */}
            <circle r="3.5" fill="#090a0b">
              <animateMotion
                key={`p5-${pulseKey}`}
                path="M 230 180 L 1170 180"
                dur="3.2s"
                repeatCount="indefinite"
              />
            </circle>

            {/* LEFT NODE: BUYER TERMINAL */}
            <g className="trust-element" transform="translate(230, 180)">
              <circle cx="0" cy="0" r="48" fill="none" stroke="#090a0b" strokeWidth="1" strokeDasharray="2 4" opacity="0.4" />
              <circle cx="0" cy="0" r="38" fill="#f6f6f4" stroke="#090a0b" strokeWidth="2.5" />
              <circle cx="0" cy="0" r="10" fill="#090a0b" />

              <line x1="-58" y1="0" x2="-42" y2="0" stroke="#d87532" strokeWidth="2" />
              <line x1="42" y1="0" x2="58" y2="0" stroke="#d87532" strokeWidth="2" />
              <line x1="0" y1="-58" x2="0" y2="-42" stroke="#d87532" strokeWidth="2" />
              <line x1="0" y1="42" x2="0" y2="58" stroke="#d87532" strokeWidth="2" />

              <text x="0" y="-72" textAnchor="middle" fill="#090a0b" fontWeight="900" fontSize="14" fontFamily="monospace">
                BUYER (CONSIGNEE)
              </text>
              <text x="0" y="-88" textAnchor="middle" fill="#d87532" fontWeight="700" fontSize="10" fontFamily="monospace">
                PORT TERMINAL VERIFIED
              </text>
              <text x="0" y="80" textAnchor="middle" fill="#52525b" fontWeight="600" fontSize="11" fontFamily="monospace">
                GLOBAL STEEL MILLS & FOUNDRIES
              </text>
              <text x="0" y="96" textAnchor="middle" fill="#71717a" fontSize="9" fontFamily="monospace">
                DIRECT INTAKE ASSAY
              </text>
            </g>

            {/* CENTER HUB: ARCHITECTURAL OPEN BOOK PRISM */}
            <g className="trust-element" transform="translate(700, 180)">
              <circle cx="0" cy="0" r="80" fill="none" stroke="rgba(9,10,11,0.08)" strokeWidth="1.5" />
              <circle cx="0" cy="0" r="70" fill="none" stroke="#d87532" strokeWidth="1.5" strokeDasharray="3 6" opacity="0.6" />

              <circle cx="0" cy="0" r="54" fill="#f6f6f4" stroke="#090a0b" strokeWidth="3" />
              <circle cx="0" cy="0" r="46" fill="#090a0b" />

              <g stroke="#ffffff" strokeWidth="2" fill="none">
                <path d="M 0 -10 C -12 -16, -26 -14, -34 -8 L -34 16 C -26 10, -12 12, 0 18 Z" fill="rgba(216,117,50,0.25)" />
                <path d="M 0 -10 C 12 -16, 26 -14, 34 -8 L 34 16 C 26 10, 12 12, 0 18 Z" fill="rgba(216,117,50,0.25)" />
                <line x1="-28" y1="-2" x2="-8" y2="4" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
                <line x1="-28" y1="4" x2="-8" y2="10" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
                <line x1="8" y1="4" x2="28" y2="-2" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
                <line x1="8" y1="10" x2="28" y2="4" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
                <line x1="0" y1="-12" x2="0" y2="18" stroke="#d87532" strokeWidth="2.5" />
              </g>

              <text x="0" y="-98" textAnchor="middle" fill="#d87532" fontWeight="900" fontSize="12" fontFamily="monospace" letterSpacing="0.15em">
                SATYAM // CORE
              </text>
              <text x="0" y="-115" textAnchor="middle" fill="#090a0b" fontWeight="900" fontSize="11" fontFamily="monospace">
                SINGLE SOURCE OF TRUTH
              </text>
              <text x="0" y="104" textAnchor="middle" fill="#090a0b" fontWeight="800" fontSize="12" fontFamily="monospace">
                OPEN-BOOK SYNCHRONIZER
              </text>
              <text x="0" y="120" textAnchor="middle" fill="#d87532" fontWeight="700" fontSize="10" fontFamily="monospace">
                ZERO HIDDEN MARGIN SPREAD
              </text>
            </g>

            {/* RIGHT NODE: SELLER TERMINAL */}
            <g className="trust-element" transform="translate(1170, 180)">
              <circle cx="0" cy="0" r="48" fill="none" stroke="#090a0b" strokeWidth="1" strokeDasharray="2 4" opacity="0.4" />
              <circle cx="0" cy="0" r="38" fill="#f6f6f4" stroke="#090a0b" strokeWidth="2.5" />
              <circle cx="0" cy="0" r="10" fill="#090a0b" />

              <line x1="-58" y1="0" x2="-42" y2="0" stroke="#d87532" strokeWidth="2" />
              <line x1="42" y1="0" x2="58" y2="0" stroke="#d87532" strokeWidth="2" />
              <line x1="0" y1="-58" x2="0" y2="-42" stroke="#d87532" strokeWidth="2" />
              <line x1="0" y1="42" x2="0" y2="58" stroke="#d87532" strokeWidth="2" />

              <text x="0" y="-72" textAnchor="middle" fill="#090a0b" fontWeight="900" fontSize="14" fontFamily="monospace">
                SELLER (ORIGIN)
              </text>
              <text x="0" y="-88" textAnchor="middle" fill="#d87532" fontWeight="700" fontSize="10" fontFamily="monospace">
                LOADING PORT VERIFIED
              </text>
              <text x="0" y="80" textAnchor="middle" fill="#52525b" fontWeight="600" fontSize="11" fontFamily="monospace">
                DEMOLITION YARDS & RECYCLERS
              </text>
              <text x="0" y="96" textAnchor="middle" fill="#71717a" fontSize="9" fontFamily="monospace">
                OUTBOUND DRAFT & WEIGHT
              </text>
            </g>
              </svg>
            </div>
          </div>
        </div>

        {/* ------------------------------------------------------------- */}
        {/* LIVE SYNCHRONOUS TRANSMISSION TICKER (HAIRLINE DIVIDERS, NO BOX) */}
        {/* ------------------------------------------------------------- */}
        <div className="py-4 border-t border-b border-black/[0.1] font-mono text-xs">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            {/* Buyer Feed */}
            <div className="md:col-span-5 flex items-start gap-2.5">
              <Ship className="size-4 text-[#d87532] shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] text-zinc-500 uppercase block font-semibold">
                  BUYER RECEIVES:
                </span>
                <span className="text-[#090a0b] font-bold text-xs sm:text-[13px] block mt-0.5">
                  {currentChannel.buyerData}
                </span>
              </div>
            </div>

            {/* Verification Axis Indicator */}
            <div className="md:col-span-2 flex flex-col items-center justify-center text-center py-2 md:py-0 border-y md:border-y-0 md:border-x border-black/[0.08]">
              <span className="inline-flex items-center gap-1 text-emerald-700 font-bold text-[10px] tracking-wider uppercase">
                <CheckCircle2 className="size-3" /> MATCHED
              </span>
              <span className="text-[9px] text-zinc-500 mt-0.5">100% SYMMETRIC</span>
            </div>

            {/* Seller Feed */}
            <div className="md:col-span-5 flex items-start gap-2.5 md:pl-2">
              <Scale className="size-4 text-[#d87532] shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] text-zinc-500 uppercase block font-semibold">
                  SELLER RECEIVES:
                </span>
                <span className="text-[#090a0b] font-bold text-xs sm:text-[13px] block mt-0.5">
                  {currentChannel.sellerData}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-3 pt-2 border-t border-black/[0.04] flex items-center justify-between text-[11px] text-zinc-500">
            <div className="flex items-center gap-2">
              <ArrowLeftRight className="size-3 text-[#d87532]" />
              <span className="text-zinc-700 font-medium">{currentChannel.satyamRole}</span>
            </div>
            <span className="font-bold text-[#d87532] uppercase hidden sm:inline">
              ZERO ARBITRAGE GUARANTEE
            </span>
          </div>
        </div>

        {/* ------------------------------------------------------------- */}
        {/* THREE EDITORIAL PILLARS (NO BOXES, NO SHADOWS, PURE TYPOGRAPHY) */}
        {/* ------------------------------------------------------------- */}
        <div ref={columnsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 mt-12 sm:mt-16">
          {/* Pillar 01 */}
          <div className="trust-col pr-4 border-l-2 border-black/[0.1] pl-6 hover:border-[#d87532] transition-colors duration-300">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs uppercase tracking-widest font-medium text-[#d87532]">
                01 {"//"} OPEN-BOOK
              </span>
              <Eye className="size-4 text-zinc-400" />
            </div>
            <h3 className="text-xl sm:text-2xl font-medium uppercase text-[#090a0b] tracking-tight mb-3">
              Open-Book Approach
            </h3>
            <p className="text-zinc-600 text-sm leading-relaxed font-light mb-6">
              We share raw market pricing indices, freight contracts, and discharge port data with both buyers and sellers simultaneously. When every counterparty decides on the identical facts, price opacity is eliminated and authentic long-term partnerships thrive.
            </p>
            <div className="pt-3 border-t border-black/[0.08] font-mono text-[11px] flex items-center justify-between text-zinc-500">
              <span className="font-medium text-[#d87532]">100% SYMMETRIC</span>
              <span>ZERO HIDDEN SPREAD</span>
            </div>
          </div>

          {/* Pillar 02 */}
          <div className="trust-col pr-4 border-l-2 border-black/[0.1] pl-6 hover:border-emerald-600 transition-colors duration-300">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs uppercase tracking-widest font-medium text-emerald-600">
                02 {"//"} INTEGRITY
              </span>
              <ShieldCheck className="size-4 text-zinc-400" />
            </div>
            <h3 className="text-xl sm:text-2xl font-medium uppercase text-[#090a0b] tracking-tight mb-3">
              Commitments Honoured
            </h3>
            <p className="text-zinc-600 text-sm leading-relaxed font-light mb-6">
              Accountability and absolute contractual integrity. Whether commodity indices rally or crash mid-voyage, every contractual commitment, fixed price hedge, and vessel delivery window is fulfilled without renegotiation or default.
            </p>
            <div className="pt-3 border-t border-black/[0.08] font-mono text-[11px] flex items-center justify-between text-zinc-500">
              <span className="font-medium text-emerald-600">99.8% ON-TIME</span>
              <span>ZERO DEFAULT RATE</span>
            </div>
          </div>

          {/* Pillar 03 */}
          <div className="trust-col pr-4 border-l-2 border-black/[0.1] pl-6 hover:border-sky-600 transition-colors duration-300">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs uppercase tracking-widest font-medium text-sky-600">
                03 {"//"} LONGEVITY
              </span>
              <TrendingUp className="size-4 text-zinc-400" />
            </div>
<h3 className="text-xl sm:text-2xl font-medium uppercase text-[#090a0b] tracking-tight mb-3">
              Partners&apos; Success
</h3>
            <p className="text-zinc-600 text-sm leading-relaxed font-light mb-6">
              We measure our longevity by the enduring commercial resilience of our counterparties. By aligning mutual incentives and stabilizing volatile supply chains, we transform commodity transactions into multi-decade industrial alliances.
            </p>
            <div className="pt-3 border-t border-black/[0.08] font-mono text-[11px] flex items-center justify-between text-zinc-500">
              <span className="font-medium text-sky-600">12+ YEARS AVG</span>
              <span>MUTUAL GROWTH</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
