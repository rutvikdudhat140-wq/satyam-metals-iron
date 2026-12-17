"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { 
  ShieldCheck, 
  Globe2, 
  Ship, 
  Timer, 
  BarChart3, 
  Flame, 
  ArrowRight, 
  ArrowLeft, 
  Play, 
  Pause, 
  CheckCircle2, 
  Cpu
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollAnimatedHeading } from "@/components/ui/scroll-animated-text";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export interface ValueChapterItem {
  id: number;
  number: string;
  category: string;
  title: string;
  headline: string;
  description: string;
  image: string;
  badge: string;
  icon: React.ElementType;
  metrics: { label: string; value: string; sub: string }[];
  tags: string[];
  operationalHighlights: string[];
}

const CHAPTER_DATA: ValueChapterItem[] = [
  {
    id: 0,
    number: "01",
    category: "METALLURGICAL ASSAY & SPECIFICATION",
    title: "Technical Knowledge",
    headline: "What is promised is what is loaded.",
    description:
      "Decades of empirical metallurgy behind every grade we ship. From spectroscopic element analysis to stringent ISRI norms, our certified technical teams inspect every parcel to ensure exact furnace compatibility.",
    image: "/images/compressed-scrap-cubes.jpg",
    badge: "ISRI 200–206 SPECIFIED",
    icon: Cpu,
    metrics: [
      { label: "Purity Yield", value: "99.8%", sub: "Fe content threshold" },
      { label: "Moisture Index", value: "< 0.4%", sub: "Guaranteed dry weight" },
      { label: "Inspection Standard", value: "SGS Verified", sub: "Pre-shipment assay" },
    ],
    tags: ["Spectrometry", "ISRI Standard", "Metallurgy", "Chemical Assay"],
    operationalHighlights: [
      "Optical emission spectroscopy verified on every consolidated lot",
      "Strict zero-tolerance policy for hazardous or non-metallic inclusions",
      "Calibrated density controls tailored to specific furnace capacities",
    ],
  },
  {
    id: 1,
    number: "02",
    category: "INTERNATIONAL NETWORK & MARITIME REACH",
    title: "Global Supplier Relationships",
    headline: "Direct access to Tier-1 scrap aggregation yards worldwide.",
    description:
      "Deep-rooted commercial alliances with major recycling facilities, national industrial dismantlers, and premier ocean freight forwarders across North America, Europe, the Middle East, and Asia.",
    image: "/images/experience/dock.jpg",
    badge: "20+ NATIONS CONNECTED",
    icon: Globe2,
    metrics: [
      { label: "Global Desks", value: "6 Continents", sub: "US, EU, UAE, Asia" },
      { label: "Tier-1 Suppliers", value: "120+", sub: "Direct contract yards" },
      { label: "Annual Cargo Flow", value: "500K+ MT", sub: "Secondary metals traded" },
    ],
    tags: ["Deep-Water Yards", "Global Freight", "Tier-1 Sourcing", "Long-Term Contracts"],
    operationalHighlights: [
      "Continuous-flow contracts with certified international recycling giants",
      "Dedicated procurement desks based in Florida, Dubai, and European hubs",
      "Priority quayside consolidation rights at major deep-water seaports",
    ],
  },
  {
    id: 2,
    number: "03",
    category: "BULK VESSEL CHARTERING & STOWAGE",
    title: "Intelligent Logistics",
    headline: "Loading up to 35,000 MT per vessel at 4,000 MT daily velocity.",
    description:
      "We engineer complex bulk logistics: chartered bulk carriers, synchronized orange-peel grab cranes, trimmed cargo-holds, and automated quayside material handling to eliminate maritime turnaround delays.",
    image: "/images/experience/cargohold_crane.jpg",
    badge: "HANDYMAX & SUPRAMAX CAPABLE",
    icon: Ship,
    metrics: [
      { label: "Vessel Cargo Capacity", value: "35,000 MT", sub: "Single vessel stowage" },
      { label: "Daily Loading Speed", value: "4,000 MT/day", sub: "Dual quayside cranes" },
      { label: "Berth Depth Minimum", value: "11.5m Draft", sub: "Deep-sea bulk docks" },
    ],
    tags: ["Bulk Carrier", "Quayside Grabs", "Hold Trimming", "Demurrage Zero"],
    operationalHighlights: [
      "Specialized high-capacity hydraulic orange-peel grabs and crawler excavators",
      "Strict marine surveyor stowage & trim compliance to prevent shifting at sea",
      "Continuous 24/7 port shift scheduling during vessel operations",
    ],
  },
  {
    id: 3,
    number: "04",
    category: "SCHEDULE DISCIPLINE & RELIABILITY",
    title: "Timely Delivery",
    headline: "Quality delivered on schedule. Zero compromise on commitments.",
    description:
      "Timeliness is a sacred pillar of SATYAM's mission. In volatile commodity markets, arriving exactly during the contractual laycan window protects our partners' working capital and uninterrupted mill operations.",
    image: "/images/experience/vessel_satira.jpg",
    badge: "99.4% ON-TIME LAYCAN",
    icon: Timer,
    metrics: [
      { label: "Laycan Adherence", value: "99.4%", sub: "Guaranteed berth arrival" },
      { label: "Demurrage Rate", value: "Zero Claim", sub: "Flawless discharge record" },
      { label: "Live AIS Voyage", value: "24/7 Satellite", sub: "Real-time fleet tracking" },
    ],
    tags: ["Precision Laycan", "AIS Tracking", "No Demurrage", "Melt Schedule Shield"],
    operationalHighlights: [
      "Real-time vessel AIS telemetry shared directly with receiving steel mills",
      "Pre-cleared customs documentation before harbor pilot boarding",
      "Dedicated discharge supervision team stationed at receiving destination ports",
    ],
  },
  {
    id: 4,
    number: "05",
    category: "OPEN BOOK & RISK GOVERNANCE",
    title: "Transparent Information",
    headline: "Open-book sharing. Equal ground for buyers and sellers.",
    description:
      "We operate with transparent clarity. Direct alignment with London Metal Exchange (LME) benchmarks ensures fair, auditable, and mutually profitable trading relationships that build multi-decade partnerships.",
    image: "/images/experience/quayside_logistics.jpg",
    badge: "100% AUDITABLE LEDGER",
    icon: BarChart3,
    metrics: [
      { label: "Price Benchmark", value: "LME / Platts", sub: "Live index synchronization" },
      { label: "Certificate Trace", value: "Digital BL", sub: "Immediate provenance ledger" },
      { label: "Weight Slip Accuracy", value: "99.95%", sub: "Calibrated weighbridge" },
    ],
    tags: ["LME Tied", "Open Ledger", "Weight Certified", "Audit Ready"],
    operationalHighlights: [
      "Comprehensive pre-loading photographic and video inspection records",
      "Certified weighbridge slips issued by independent harbor authorities",
      "Full traceability from point of collection to final destination port",
    ],
  },
  {
    id: 5,
    number: "06",
    category: "BESPOKE PROCESSING & CIRCULAR ECONOMY",
    title: "Customer-Focused Solutions",
    headline: "Tailored scrap formulations engineered for modern induction furnaces.",
    description:
      "Every foundry and steel mill has unique melt chemistry. We customize scrap dimensions, bundle densities, and chemical blends to maximize melt efficiency, minimize slag, and slash carbon emissions.",
    image: "/images/experience/wheels.jpg",
    badge: "CUSTOM MELT BLENDS",
    icon: Flame,
    metrics: [
      { label: "Carbon Abatement", value: "-58% CO₂", sub: "vs Virgin Iron Ore smelting" },
      { label: "Furnace Efficiency", value: "+14%", sub: "Optimized scrap density" },
      { label: "Alloy Customization", value: "100% Tailored", sub: "Foundry specific blends" },
    ],
    tags: ["Green Steel", "Foundry Blends", "Low Slag", "Custom Dimensions"],
    operationalHighlights: [
      "Bespoke shears and baled bundles tailored to furnace opening diameters",
      "High-yield European automotive alloy segregation (alloy wheels, clean motors)",
      "Verified ESG carbon-offset documentation for green steel manufacturers",
    ],
  },
];

export function ValueChapters() {
  const sectionRef = useRef<HTMLElement>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(true);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const activeChapter = CHAPTER_DATA[activeIdx];

  // Auto-cycle through the 6 chapters if not hovered and autoplay enabled
  useEffect(() => {
    if (!isAutoPlaying || isHovered) return;
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % CHAPTER_DATA.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, isHovered]);

  // Smooth fade transition when activeIdx changes
  useEffect(() => {
    if (!showcaseRef.current) return;
    gsap.fromTo(
      showcaseRef.current,
      { opacity: 0.35, y: 15 },
      { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }
    );
  }, [activeIdx]);

  const handleNext = useCallback(() => {
    setActiveIdx((prev) => (prev + 1) % CHAPTER_DATA.length);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIdx((prev) => (prev - 1 + CHAPTER_DATA.length) % CHAPTER_DATA.length);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="value"
      className="relative z-20 w-full bg-[#090A0B] py-16 lg:py-24 px-4 sm:px-6 lg:px-12 border-t border-white/10 select-none overflow-hidden"
      aria-label="How SATYAM creates value"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Decorative Grid and Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(216,117,50,0.12),rgba(255,255,255,0))] pointer-events-none" />
      <div className="absolute -top-40 right-10 w-96 h-96 bg-[#D87532]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 rounded-full bg-[#D87532]/10 border border-[#D87532]/30 font-mono text-[10px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-widest leading-tight text-[#D87532] mb-3">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 shrink-0 rounded-full bg-[#D87532] animate-pulse" />
              05 — Value Architecture &amp; Core Capabilities
            </div>
            <ScrollAnimatedHeading tag="h2" type="lines" className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-white leading-tight" trigger="#value" start="top 80%" stagger={0.12} duration={1} ease="power3.out" once>
              Six Foundations of <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-[#D87532]">
                Metallic Excellence.
              </span>
            </ScrollAnimatedHeading>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <p className="text-sm sm:text-base text-zinc-400 max-w-md font-sans">
              Engineered discipline across empirical grading, quayside loading, and risk-proof international delivery.
            </p>

            {/* Play/Pause & Quick Navigation */}
            <div className="flex items-center gap-2 bg-white/[0.04] p-1.5 rounded-full border border-white/10 backdrop-blur-md">
              <button
                onClick={handlePrev}
                className="w-8 h-8 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Previous chapter"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>

              <button
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                className="px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider text-white/80 hover:bg-white/10 flex items-center gap-1.5 transition-colors"
                title={isAutoPlaying ? "Pause Auto-Cycle" : "Resume Auto-Cycle"}
              >
                {isAutoPlaying ? (
                  <>
                    <Pause className="w-3 h-3 text-[#D87532]" />
                    <span className="text-[10px]">Auto</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 text-white/60" />
                    <span className="text-[10px]">Manual</span>
                  </>
                )}
              </button>

              <button
                onClick={handleNext}
                className="w-8 h-8 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Next chapter"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 6 Interactive Pillar Navigator Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-8">
          {CHAPTER_DATA.map((ch, idx) => {
            const Icon = ch.icon;
            const isActive = idx === activeIdx;

            return (
              <button
                key={ch.id}
                onClick={() => setActiveIdx(idx)}
                className={`relative text-left p-3.5 sm:p-4 rounded-xl border transition-all duration-300 flex flex-col justify-between gap-3 group cursor-pointer ${
                  isActive
                    ? "bg-white/[0.08] border-[#D87532] shadow-[0_0_30px_rgba(216,117,50,0.18)] scale-[1.02]"
                    : "bg-white/[0.02] border-white/10 hover:border-white/30 hover:bg-white/[0.04]"
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span
                    className={`font-mono text-xs font-bold transition-colors ${
                      isActive ? "text-[#D87532]" : "text-white/40 group-hover:text-white/70"
                    }`}
                  >
                    {ch.number}
                  </span>
                  <Icon
                    className={`w-4 h-4 transition-colors ${
                      isActive ? "text-[#D87532]" : "text-white/30 group-hover:text-white/70"
                    }`}
                  />
                </div>

                <div>
                  <div
                    className={`text-xs sm:text-sm font-semibold tracking-tight transition-colors line-clamp-1 ${
                      isActive ? "text-white" : "text-white/70 group-hover:text-white"
                    }`}
                  >
                    {ch.title}
                  </div>
                  <div className="text-[10px] text-white/40 font-mono truncate mt-0.5">
                    {ch.metrics[0].value} {ch.metrics[0].label}
                  </div>
                </div>

                {/* Active progress indicator bar */}
                {isActive && (
                  <div className="absolute bottom-0 left-2 right-2 h-0.5 bg-[#D87532] rounded-full shadow-[0_0_8px_#D87532]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Main Cinematic Showcase Hero */}
        <div
          ref={showcaseRef}
          className="relative rounded-2xl sm:rounded-3xl border border-white/15 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-4 sm:p-8 lg:p-10 backdrop-blur-xl shadow-2xl overflow-hidden"
        >
          {/* Subtle Watermark Number */}
          <div className="absolute -bottom-10 -right-6 font-mono font-medium text-[140px] sm:text-[220px] text-white/[0.02] pointer-events-none select-none leading-none">
            {activeChapter.number}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
            {/* Visual Showcase (Left Column - 7 Cols) */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="relative w-full h-64 sm:h-96 rounded-2xl overflow-hidden border border-white/10 group shadow-2xl">
                <Image
                  src={activeChapter.image}
                  alt={activeChapter.title}
                  fill
                  className="object-cover object-center transition-transform duration-1000 group-hover:scale-105 filter brightness-[0.88] contrast-[1.08]"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090A0B] via-transparent to-black/40 pointer-events-none" />

                {/* Top Badges */}
                <div className="absolute top-3 sm:top-4 left-3 sm:left-4 right-3 sm:right-4 flex flex-wrap items-center justify-between gap-2 z-10">
                  <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-black/70 border border-white/15 backdrop-blur-md font-mono text-[10px] sm:text-xs text-[#D87532]">
                    <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D87532]" />
                    <span className="font-semibold uppercase tracking-wider truncate max-w-[200px] sm:max-w-none">
                      {activeChapter.category}
                    </span>
                  </div>

                  <div className="px-2.5 sm:px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 font-mono text-[10px] sm:text-[11px] text-emerald-400 backdrop-blur-md font-semibold">
                    {activeChapter.badge}
                  </div>
                </div>

                {/* Bottom Overlay Info on Image */}
                <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 z-10">
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-2">
                    {activeChapter.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 sm:px-2.5 py-0.5 rounded-md bg-white/10 border border-white/10 text-[9px] sm:text-[10px] font-mono text-white/80 backdrop-blur-sm"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <div className="text-white text-base sm:text-xl font-bold drop-shadow-md">
                    {activeChapter.headline}
                  </div>
                </div>
              </div>

              {/* 3 Metric Value Pillars Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
                {activeChapter.metrics.map((m, i) => (
                  <div
                    key={i}
                    className="p-3 sm:p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#D87532]/40 transition-colors flex sm:flex-col justify-between sm:justify-start items-center sm:items-start"
                  >
                    <div>
                      <div className="font-mono text-xl sm:text-2xl font-bold text-white tracking-tight">
                        {m.value}
                      </div>
                      <div className="text-xs font-semibold text-[#D87532] mt-0.5">{m.label}</div>
                    </div>
                    <div className="text-[10px] text-white/50 font-mono truncate sm:mt-0.5 text-right sm:text-left">
                      {m.sub}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Narrative & Deep-Dive Info (Right Column - 5 Cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between h-full gap-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D87532] mb-2">
                  <span>FOUNDATION {activeChapter.number} OF 06</span>
                  <span>•</span>
                  <span>SATYAM STANDARDS</span>
                </div>

                <h3 className="text-2xl sm:text-4xl font-medium text-white tracking-tight mb-4">
                  {activeChapter.title}
                </h3>

                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-sans mb-6">
                  {activeChapter.description}
                </p>

                {/* Operational Highlights Checklist */}
                <div className="space-y-3 pt-4 border-t border-white/10">
                  <div className="text-xs font-mono uppercase tracking-wider text-white/60 mb-2">
                    Execution Protocols:
                  </div>
                  {activeChapter.operationalHighlights.map((point, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                      <CheckCircle2 className="w-4 h-4 text-[#D87532] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Action Footer with Progress Navigation */}
              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm text-white font-bold">
                    0{activeIdx + 1}
                  </span>
                  <div className="w-24 sm:w-32 h-1 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#D87532] transition-all duration-300"
                      style={{ width: `${((activeIdx + 1) / CHAPTER_DATA.length) * 100}%` }}
                    />
                  </div>
                  <span className="font-mono text-xs text-white/40">
                    0{CHAPTER_DATA.length}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrev}
                    className="p-2.5 rounded-full bg-white/[0.05] border border-white/10 text-white hover:bg-white/15 hover:border-[#D87532]/50 transition-all cursor-pointer"
                    aria-label="Previous"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="p-2.5 rounded-full bg-[#D87532] text-white hover:bg-[#D87532]/90 shadow-[0_0_15px_rgba(216,117,50,0.4)] transition-all cursor-pointer"
                    aria-label="Next"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Detailed 6-Card Overview Bento */}
        <div className="mt-12">
          <div className="flex items-center justify-between mb-4">
            <span className="font-mono text-xs uppercase tracking-widest text-white/50">
              Complete Capabilities Architecture
            </span>
            <span className="text-xs text-[#D87532] font-mono">Click any card to inspect</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CHAPTER_DATA.map((ch, idx) => {
              const isSelected = idx === activeIdx;
              const Icon = ch.icon;

              return (
                <div
                  key={ch.id}
                  onClick={() => setActiveIdx(idx)}
                  className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between gap-4 group ${
                    isSelected
                      ? "bg-white/[0.08] border-[#D87532] shadow-[0_0_25px_rgba(216,117,50,0.15)]"
                      : "bg-white/[0.02] border-white/10 hover:border-white/30 hover:bg-white/[0.04]"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="font-mono text-xs text-[#D87532] font-semibold">
                        {ch.number} — {ch.category.split("&")[0]}
                      </span>
                      <h4 className="text-lg font-medium text-white group-hover:text-[#D87532] transition-colors mt-0.5">
                        {ch.title}
                      </h4>
                    </div>
                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/60 group-hover:text-[#D87532] transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                    {ch.description}
                  </p>

                  <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                    <span className="text-white/60">{ch.metrics[0].label}:</span>
                    <span className="text-[#D87532] font-bold">{ch.metrics[0].value}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}