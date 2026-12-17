"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollAnimatedHeading } from "@/components/ui/scroll-animated-text";
import {
  Recycle,
  Layers,
  Scissors,
  Flame,
  Boxes,
  Building2,
  Maximize2,
  X,
  CheckCircle2,
  Play,
  Pause,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { RecyclingFlowsheetSVG } from "./RecyclingFlowsheetSVG";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export interface ProcessStage {
  id: number;
  number: string;
  title: string;
  subtitle: string;
  tag: string;
  description: string;
  metric: string;
  metricLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  specs: {
    label: string;
    value: string;
  }[];
  isriCode: string;
  chemicalReaction: string;
  environmentalBenefit: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    id: 0,
    number: "01",
    title: "Raw Scrap Inflow & Incline Conveyor",
    subtitle: "Bulk Vessel Lot & Heavy Demolition Intake",
    tag: "PRIMARY INTAKE // 01",
    description:
      "Heavy decommissioned industrial scrap, marine vessel hulls, and obsolete structural steel are unloaded into high-capacity intake hoppers equipped with electro-hydraulic feeder gates. Continuous inclined lattice-truss conveyors transport the raw charge into the primary sizing circuit.",
    metric: "35,000 MT",
    metricLabel: "Per Bulk Vessel Lot",
    icon: Recycle,
    specs: [
      { label: "Truss Incline", value: "18.5° Angle" },
      { label: "Gate Aperture", value: "1,200 mm" },
      { label: "Drive Motor", value: "75 kW TEFC" },
      { label: "Inflow Velocity", value: "2.2 m/s" },
    ],
    isriCode: "ISRI 200–206 (Heavy Melting Scrap HMS 1 & 2)",
    chemicalReaction: "Mechanical bulk sorting & feed rate stabilization prior to shredding",
    environmentalBenefit: "Prevents direct landfill deposit of 35k MT heavy industrial steel per cycle",
  },
  {
    id: 1,
    number: "02",
    title: "Hydraulic Rotor Shredder & Vibro-Screen",
    subtitle: "High-Density Mechanical Fragmentation & Sizing",
    tag: "MECHANICAL SIZING // 02",
    description:
      "Massive 4,000 HP hydraulic rotors fragment structural scrap into calibrated fist-sized fragments. Dual-deck Dillon vibrating screens classify pieces, recirculating oversize chunks for re-shear while feeding calibrated charge to the magnetic classification circuit.",
    metric: "4,000 MT/D",
    metricLabel: "Throughput Capacity",
    icon: Scissors,
    specs: [
      { label: "Rotor Torque", value: "480 kNm" },
      { label: "Screen Mesh", value: "50mm / 25mm" },
      { label: "Rotor Speed", value: "28–35 RPM" },
      { label: "Classification Yield", value: "98.6%" },
    ],
    isriCode: "ISRI 210–211 (Shredded Steel Scrap Specification)",
    chemicalReaction: "Bulk density increased from 0.8 MT/m³ to 2.4 MT/m³ via fragmentation",
    environmentalBenefit: "Reduces furnace melting time by 28% through optimized surface area",
  },
  {
    id: 2,
    number: "03",
    title: "Electro-Magnetic & Eddy-Current Separator",
    subtitle: "Ferrous & Non-Ferrous High-Gradient Segregation",
    tag: "PRECISION ASSAY // 03",
    description:
      "Intense 14,000 Gauss neodymium magnetic drums lift and segregate pure ferrous scrap from municipal and industrial streams. Simultaneously, high-frequency eddy-current repellers instantaneously eject aluminum alloys, brass, and copper into separate high-value reclamation streams.",
    metric: "99.4%",
    metricLabel: "Purity Segregation",
    icon: Layers,
    specs: [
      { label: "Magnetic Flux", value: "14,000 Gauss" },
      { label: "Eddy Rotor Speed", value: "3,000 RPM" },
      { label: "Ferrous Recovery", value: "99.8%" },
      { label: "Non-Ferrous Split", value: "99.1%" },
    ],
    isriCode: "ISRI 'Zorba' & 'Troma' (Eddy-Current Segregated Non-Ferrous)",
    chemicalReaction: "Lorentz force induction repulsion separates diamagnetic / paramagnetic alloys",
    environmentalBenefit: "Enables 100% recycling of high-value non-ferrous metals without cross-contamination",
  },
  {
    id: 3,
    number: "04",
    title: "Electric Arc Furnace (EAF) & Slag Refining",
    subtitle: "1,650°C Plasma Arc Smelt & Desulfurization",
    tag: "THERMAL REMELT // 04",
    description:
      "Cleaned scrap charges enter modern ultra-high-power (UHP) Electric Arc Furnaces, melting at 1,650°C beneath massive graphite electrodes. Specialized basic slagging agents strip sulfur and phosphorus, resulting in hyper-pure molten secondary metallurgy with minimal carbon footprint.",
    metric: "1,650°C",
    metricLabel: "Furnace Heat Arc",
    icon: Flame,
    specs: [
      { label: "Transformer Power", value: "120 MVA" },
      { label: "Tap-to-Tap Time", value: "42 Minutes" },
      { label: "Slag Basicity (V)", value: "2.4 Ratio" },
      { label: "Steel Bath Purity", value: "99.92%" },
    ],
    isriCode: "ISRI Clean Melt Secondary Metallurgy Standard",
    chemicalReaction: "CaO + SiO₂ → CaSiO₃ (Slag) · FeS + CaO + C → CaS + Fe + CO",
    environmentalBenefit: "Cuts CO₂ emissions by 75% compared to blast furnace virgin ore smelting",
  },
  {
    id: 4,
    number: "05",
    title: "Continuous Strand Billet Caster",
    subtitle: "Curved Radius Strand Casting & Quench Solidification",
    tag: "SECONDARY FORMING // 05",
    description:
      "Molten alloy from the tundish flows through submerged ceramic nozzles into oscillating copper molds. Curved 9-meter radius guide aprons and multi-zone high-pressure water spray headers solidify the liquid core before flying hydraulic shears cut uniform structural billets.",
    metric: "85% Less",
    metricLabel: "Energy vs Virgin Ore",
    icon: Boxes,
    specs: [
      { label: "Casting Radius", value: "9.0 m Radius" },
      { label: "Strand Velocity", value: "3.5 m/min" },
      { label: "Billet Section", value: "150 × 150 mm" },
      { label: "Quench Pressure", value: "5.5 Bar" },
    ],
    isriCode: "ASTM A615 / DIN 488 Structural Billet Standard",
    chemicalReaction: "Primary dendritic solidification under argon shrouding prevents oxide inclusions",
    environmentalBenefit: "Zero ingot reheat loss; continuous direct hot-charge saves 380 kWh/MT",
  },
  {
    id: 5,
    number: "06",
    title: "Robotic OES Assay & Closed-Loop Dispatch",
    subtitle: "100% Certified Circular Supply Reintegration",
    tag: "GLOBAL RETURN // 06",
    description:
      "Every finished heat is verified using robotic optical emission spectrometry (OES) to guarantee exact elemental chemistry. Palletized, barcode-tagged structural bundles depart via heavy freight rail and cargo vessels directly into automotive, aerospace, and green infrastructure.",
    metric: "100%",
    metricLabel: "Closed-Loop Return",
    icon: Building2,
    specs: [
      { label: "OES Assay Speed", value: "18 Elements in 8s" },
      { label: "Certified Return", value: "100% Circular" },
      { label: "Dispatch Modes", value: "Rail & Maritime" },
      { label: "Carbon Offset", value: "1.8 MT CO₂/MT" },
    ],
    isriCode: "ISRI & ASTM Circular Secondary Metal Certified",
    chemicalReaction: "Final spectrometric validation: Fe ≥ 98.4%, C ≤ 0.22%, P/S ≤ 0.015%",
    environmentalBenefit: "100% closed-loop return: zero waste stream re-enters global industrial value chain",
  },
];

export function RecyclingProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  // Smooth automatic cycling through stages when idle, plus interactive click/hover
  useEffect(() => {
    if (hoveredStep !== null) return; // Pause auto-cycling while user is hovering

    const interval = setInterval(() => {
      setActiveStep((curr) => {
        const next = (curr + 1) % PROCESS_STAGES.length;
        setScrollProgress(next / (PROCESS_STAGES.length - 1));
        return next;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [hoveredStep]);

  // Jump to specific step immediately
  const handleSelectStep = useCallback((index: number) => {
    setActiveStep(index);
    setScrollProgress(index / (PROCESS_STAGES.length - 1));
  }, []);

  const currentStage = PROCESS_STAGES[hoveredStep ?? activeStep];
  const IconComponent = currentStage.icon;

  // Mobile automatic cycling state
  const [mobileStep, setMobileStep] = useState<number>(0);
  const [isMobileAutoPlay, setIsMobileAutoPlay] = useState<boolean>(true);
  const [cycleProgress, setCycleProgress] = useState<number>(0);

  useEffect(() => {
    if (!isMobileAutoPlay) return;

    const interval = setInterval(() => {
      setCycleProgress((prev) => {
        if (prev >= 100) {
          setMobileStep((curr) => (curr + 1) % PROCESS_STAGES.length);
          return 0;
        }
        return prev + 3; // ~3.3 seconds per cycle
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isMobileAutoPlay]);

  const handleMobileSelectStep = (idx: number) => {
    setMobileStep(idx);
    setCycleProgress(0);
  };

  const handleMobileNext = () => {
    setMobileStep((curr) => (curr + 1) % PROCESS_STAGES.length);
    setCycleProgress(0);
  };

  const handleMobilePrev = () => {
    setMobileStep((curr) => (curr - 1 + PROCESS_STAGES.length) % PROCESS_STAGES.length);
    setCycleProgress(0);
  };

  const activeMobileStage = PROCESS_STAGES[mobileStep];
  const MobileIconComponent = activeMobileStage.icon;

  return (
    <section
      id="recycling-process"
      className="relative w-full bg-[#06080b] text-white select-none border-t border-b border-white/[0.08]"
      aria-label="07 Circular Conversion Process - Technical Metallurgy Flowsheet"
    >
      {/* ============================================================= */}
      {/* 1. DEDICATED MOBILE USER-FRIENDLY AUTO-CYCLING VIEW (< LG)    */}
      {/* ============================================================= */}
      <div className="block lg:hidden px-4 py-12 max-w-xl mx-auto">
        {/* Ambient Glow */}
        <div className="pointer-events-none absolute inset-x-0 top-10 h-64 bg-[radial-gradient(circle_at_50%_35%,rgba(216,117,50,0.12)_0%,transparent_70%)]" />

        {/* Section Pill & Title */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d87532]/10 border border-[#d87532]/30 font-mono text-[10px] uppercase tracking-[0.2em] text-[#d87532] mb-3">
            <span className="size-1.5 rounded-full bg-[#d87532] animate-pulse" />
            <span>07 {"//"} CIRCULAR RECYCLING PROCESS</span>
          </div>

          <h2 className="text-2xl xs:text-3xl font-medium uppercase tracking-tight text-white leading-tight">
            FROM SCRAP TO{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d87532] via-[#f7931e] to-white">
              NEW LIFE.
            </span>
          </h2>
          <p className="mt-2 text-zinc-400 font-mono text-xs">
            Auto-cycling stage progression · Touch any unit to inspect
          </p>
        </div>

        {/* 6 Stage Navigation Tabs with Auto-Fill Progress Line */}
        <div className="grid grid-cols-6 gap-1 mb-6">
          {PROCESS_STAGES.map((s, idx) => {
            const isCurrent = mobileStep === idx;
            return (
              <button
                key={s.id}
                onClick={() => handleMobileSelectStep(idx)}
                className={`relative py-2 rounded-lg border text-center transition-all cursor-pointer overflow-hidden ${
                  isCurrent
                    ? "bg-[#d87532]/15 border-[#d87532] text-white shadow-[0_0_12px_rgba(216,117,50,0.3)]"
                    : "bg-white/[0.02] border-white/10 text-zinc-400 hover:text-white"
                }`}
              >
                <span className="font-mono text-xs font-bold block">{s.number}</span>
                {isCurrent && isMobileAutoPlay && (
                  <div
                    className="absolute bottom-0 left-0 h-0.5 bg-[#d87532] transition-all duration-100 ease-linear"
                    style={{ width: `${cycleProgress}%` }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Stage Hero Card */}
        <div className="relative rounded-2xl border border-white/15 bg-gradient-to-b from-[#11141a] to-[#0c0e12] p-5 shadow-2xl overflow-hidden animate-in fade-in duration-300">
          {/* Header Bar */}
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="size-9 rounded-xl bg-[#d87532]/20 border border-[#d87532]/40 text-[#d87532] flex items-center justify-center shrink-0">
                <MobileIconComponent className="size-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-mono text-[9px] text-[#d87532] uppercase tracking-widest font-semibold">
                  STAGE {activeMobileStage.number} {"//"} 06
                </span>
                <span className="font-mono text-xs text-zinc-300 uppercase font-medium">
                  {activeMobileStage.subtitle}
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className="p-1.5 rounded-lg bg-white/[0.05] border border-white/10 text-zinc-300 hover:text-white transition-colors"
              title="Inspect Full Engineering Spec"
            >
              <Maximize2 className="size-4 text-[#d87532]" />
            </button>
          </div>

          {/* Title */}
          <h3 className="text-xl font-medium uppercase text-white tracking-tight leading-snug mb-3">
            {activeMobileStage.title}
          </h3>

          {/* Key Metric Highlight */}
          <div className="mb-4 p-3 rounded-xl bg-black/40 border border-[#d87532]/30 flex items-center justify-between">
            <div>
              <div className="text-2xl font-mono font-bold text-white tracking-tight">
                {activeMobileStage.metric}
              </div>
              <div className="text-[10px] text-[#d87532] font-mono uppercase tracking-wider">
                {activeMobileStage.metricLabel}
              </div>
            </div>
            <div className="text-right">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono text-[9px] font-bold">
                <CheckCircle2 className="size-3" /> VERIFIED
              </span>
            </div>
          </div>

          {/* Description */}
          <p className="text-xs text-zinc-300 font-light leading-relaxed mb-4">
            {activeMobileStage.description}
          </p>

          {/* 4 Technical Specs (2x2 Grid) */}
          <div className="grid grid-cols-2 gap-2 mb-4">
            {activeMobileStage.specs.map((sp, i) => (
              <div key={i} className="p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                <span className="text-[9px] font-mono text-zinc-500 uppercase block truncate">
                  {sp.label}
                </span>
                <span className="text-xs font-mono font-bold text-white block mt-0.5 truncate">
                  {sp.value}
                </span>
              </div>
            ))}
          </div>

          {/* Environmental Benefit Badge */}
          <div className="p-3 rounded-xl bg-[#d87532]/10 border border-[#d87532]/25 font-mono text-[10px] text-zinc-300 mb-4">
            <span className="text-[#d87532] font-bold uppercase block mb-1">
              CIRCULAR BENEFIT:
            </span>
            <span>{activeMobileStage.environmentalBenefit}</span>
          </div>

          {/* Mobile Carousel Controls */}
          <div className="pt-3 border-t border-white/10 flex items-center justify-between font-mono text-xs">
            <button
              onClick={() => setIsMobileAutoPlay(!isMobileAutoPlay)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-zinc-300 hover:text-white transition-colors cursor-pointer text-[11px]"
            >
              {isMobileAutoPlay ? <Pause className="size-3 text-[#d87532]" /> : <Play className="size-3 text-emerald-400" />}
              <span>{isMobileAutoPlay ? "Pause Auto" : "Play Auto"}</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={handleMobilePrev}
                className="p-2 rounded-lg bg-white/[0.04] border border-white/10 text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Previous Stage"
              >
                <ArrowLeft className="size-3.5" />
              </button>
              <button
                onClick={handleMobileNext}
                className="p-2 rounded-lg bg-[#d87532] text-black font-bold hover:bg-[#d87532]/90 shadow-md transition-colors cursor-pointer"
                aria-label="Next Stage"
              >
                <ArrowRight className="size-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================= */}
      {/* 2. DESKTOP INTERACTIVE VECTOR CAD FLOWSHEET (LG+)             */}
      {/* ============================================================= */}
      <div ref={containerRef} className="hidden lg:block relative w-full py-8 lg:py-12">
        {/* Interactive Viewport Stage */}
        <div
          ref={stickyRef}
          className="relative w-full flex flex-col justify-between gap-3 px-6 sm:px-8 max-w-[1720px] mx-auto overflow-hidden"
        >
          {/* Background Ambient Radial Glow */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(216,117,50,0.07)_0%,transparent_70%)]" />

          {/* TOP HEADER */}
          <div className="relative z-10 shrink-0">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d87532]/10 border border-[#d87532]/30 font-mono text-[11px] uppercase tracking-[0.25em] text-[#d87532]">
                <span className="size-1.5 rounded-full bg-[#d87532] animate-pulse" />
                <span>07 {"//"} CIRCULAR CONVERSION PROCESS</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-[#11161d] border border-white/[0.1] font-mono text-[11px]">
                  <span className="text-zinc-500">ACTIVE UNIT:</span>
                  <span className="text-[#d87532] font-bold uppercase">
                    {currentStage.number} · {currentStage.title}
                  </span>
                  <span className="text-zinc-600">|</span>
                  <span className="text-white font-bold">{currentStage.metric}</span>
                </div>

                <button
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/[0.06] hover:bg-[#d87532] hover:text-black border border-white/[0.12] text-zinc-300 font-mono text-[11px] font-semibold transition-all duration-300 cursor-pointer"
                >
                  <Maximize2 className="size-3" />
                  <span>INSPECT SPEC</span>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <ScrollAnimatedHeading
                tag="h2"
                type="lines"
                className="text-3xl lg:text-4xl font-medium uppercase tracking-tight text-white leading-tight"
                trigger="#recycling-process"
                start="top 90%"
                stagger={0.12}
                duration={1}
                ease="power3.out"
                once
              >
                FROM SCRAP TO{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d87532] via-[#f7931e] to-white">
                  NEW LIFE.
                </span>
              </ScrollAnimatedHeading>

              <div className="flex items-center gap-3 font-mono text-[11px] text-zinc-400">
                <span className="text-zinc-500">SCROLL PROGRESS:</span>
                <div className="w-36 h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#d87532] to-[#ffab00] transition-all duration-150 ease-out"
                    style={{ width: `${Math.round(scrollProgress * 100)}%` }}
                  />
                </div>
                <span className="text-[#d87532] font-bold w-9 text-right">
                  {Math.round(scrollProgress * 100)}%
                </span>
              </div>
            </div>
          </div>

          {/* CENTER HERO: VECTOR CAD FLOWSHEET */}
          <div className="relative z-10 flex-1 my-2 flex items-center justify-center w-full min-h-0">
            <RecyclingFlowsheetSVG
              activeStep={activeStep}
              scrollProgress={scrollProgress}
              onSelectStep={handleSelectStep}
              hoveredStep={hoveredStep}
              setHoveredStep={setHoveredStep}
              onOpenSpec={() => setIsModalOpen(true)}
            />
          </div>

          {/* BOTTOM TICKER */}
          <div className="relative z-10 shrink-0 flex items-center justify-between px-2 pt-2 border-t border-white/[0.06] font-mono text-[11px] text-zinc-400">
            <div className="flex items-center gap-3">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              <span className="text-zinc-300 font-semibold">{currentStage.subtitle}</span>
              <span className="text-zinc-600">·</span>
              <span className="text-zinc-400 truncate max-w-xl">
                {currentStage.description}
              </span>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <span className="text-zinc-500">ISRI: {currentStage.isriCode.split(" ")[0]}</span>
              <span className="text-[#d87532] font-bold">
                STAGE 0{activeStep + 1} / 06
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* DETAILED ENGINEERING SPEC MODAL                               */}
      {/* ------------------------------------------------------------- */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200"
        >
          <div className="relative w-full max-w-2xl rounded-3xl bg-[#0f131a] border border-white/[0.15] p-6 sm:p-8 text-white shadow-2xl">
            {/* Close button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 size-9 rounded-full bg-white/[0.05] hover:bg-white/[0.15] flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="size-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-3 mb-4">
              <span className="px-2.5 py-1 rounded-md bg-[#d87532]/20 border border-[#d87532]/40 text-[#d87532] font-mono text-[10px] font-bold tracking-widest uppercase">
                STAGE {currentStage.number} SPEC SHEET
              </span>
              <span className="text-zinc-500 font-mono text-xs">DWG: MET-{currentStage.number}</span>
            </div>

            <div className="flex items-center gap-3 mb-2">
              <div className="size-10 rounded-xl bg-[#d87532]/10 border border-[#d87532]/40 text-[#d87532] flex items-center justify-center">
                <IconComponent className="size-5" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-medium uppercase tracking-tight text-white">
                  {currentStage.title}
                </h3>
                <p className="font-mono text-xs text-zinc-400 uppercase tracking-wider">
                  {currentStage.subtitle}
                </p>
              </div>
            </div>

            <div className="space-y-4 font-mono text-xs mt-4">
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                <span className="text-[10px] text-[#d87532] uppercase tracking-widest block mb-1">
                  DETAILED PROCESS DESCRIPTION
                </span>
                <p className="text-zinc-300 font-sans text-sm leading-relaxed">
                  {currentStage.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                  <span className="text-[10px] text-zinc-500 uppercase block mb-1">ISRI STANDARD CODE</span>
                  <span className="text-sm font-bold text-white block">{currentStage.isriCode}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                  <span className="text-[10px] text-zinc-500 uppercase block mb-1">KEY PERFORMANCE</span>
                  <span className="text-sm font-bold text-[#d87532] block">
                    {currentStage.metric} · {currentStage.metricLabel}
                  </span>
                </div>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {currentStage.specs.map((s, idx) => (
                  <div key={idx} className="p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                    <span className="text-[9px] text-zinc-400 uppercase block">{s.label}</span>
                    <span className="text-xs font-bold text-white block mt-0.5">{s.value}</span>
                  </div>
                ))}
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                <span className="text-[10px] text-sky-400 uppercase tracking-widest block mb-1">
                  METALLURGICAL / PHYSICAL TRANSFORMATION
                </span>
                <p className="text-zinc-300 font-mono text-xs leading-relaxed">
                  {currentStage.chemicalReaction}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#22c55e]/10 border border-[#22c55e]/30">
                <span className="text-[10px] text-emerald-400 uppercase tracking-widest block mb-1 flex items-center gap-1.5">
                  <CheckCircle2 className="size-3.5" />
                  ENVIRONMENTAL & CLOSED-LOOP IMPACT
                </span>
                <p className="text-zinc-200 font-sans text-xs leading-relaxed">
                  {currentStage.environmentalBenefit}
                </p>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-white/[0.08] flex items-center justify-between">
              <span className="font-mono text-[10px] text-zinc-500">
                SATYAM METALS CIRCULAR PROTOCOL // 2026
              </span>
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-5 py-2 rounded-xl bg-[#d87532] text-black font-mono text-xs font-bold hover:bg-[#ffab00] transition-colors cursor-pointer"
              >
                CLOSE SPEC
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
