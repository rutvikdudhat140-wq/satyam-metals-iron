"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollAnimatedHeading } from "@/components/ui/scroll-animated-text";
import {
  Recycle,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Atom,
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface LifePhase {
  id: string;
  num: string;
  tag: string;
  title: string;
  stageName: string;
  subtitle: string;
  description: string;
  image: string;
  metric: string;
  metricLabel: string;
  spec: string;
  bullet1: string;
  bullet2: string;
}

const PHASES: LifePhase[] = [
  {
    id: "scrap",
    num: "01",
    tag: "RAW SCRAP INTAKE",
    stageName: "SCRAP",
    title: "Secondary Scrap Recovery",
    subtitle: "Diverting Heavy Industrial Waste from Landfills",
    description:
      "Discarded steel structures, obsolete vessels, and demolition beams are consolidated at deepwater yards, preventing landfill contamination and preparing raw secondary feedstock.",
    image: "/images/experience/pile.jpg",
    metric: "35,000 MT",
    metricLabel: "Bulk Vessel Parcel",
    spec: "EU DIRECTIVE 2008/98/EC",
    bullet1: "Stringent EU scrap handling & radiation check",
    bullet2: "Direct dockside crane loading from rail and trucks",
  },
  {
    id: "sorted",
    num: "02",
    tag: "PRECISION ASSAY & SORTING",
    stageName: "SORTED",
    title: "Mechanized Segregation",
    subtitle: "Separating Ferrous, Non-Ferrous & Critical Alloys",
    description:
      "Automated magnetic drums, optical sorters, and eddy-current lines isolate heavy melting steel from copper, brass, and aluminium, ensuring laboratory-grade charge purity.",
    image: "/images/experience/alu.jpg",
    metric: "99.4%",
    metricLabel: "Chemical Assay Purity",
    spec: "ISRI SPECIFICATION (HMS 1&2)",
    bullet1: "Handheld XRF spectrometer grade assay per lot",
    bullet2: "Zero unsegregated non-metallic contaminants",
  },
  {
    id: "renewed",
    num: "03",
    tag: "CIRCULAR ALLOY RENEWAL",
    stageName: "RENEWED",
    title: "Low-Carbon Induction Remelt",
    subtitle: "Clean Feedstock for Modern Steelmakers",
    description:
      "Charged directly into induction and electric-arc furnaces at 1,650°C, recycled metal slashes melting energy by 85% compared to mining raw iron ore, reborn as structural billets.",
    image: "/images/experience/bars.jpg",
    metric: "-85% CO2",
    metricLabel: "Energy Reduction vs Ore",
    spec: "ASTM / DIN SECONDARY STEEL",
    bullet1: "Infinite recyclability with zero atomic degradation",
    bullet2: "Continuous cast secondary billets and merchant rods",
  },
];

export function SecondLifeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activePanel, setActivePanel] = useState(1); // Default to center panel (Phase 02) or 0

  useEffect(() => {
    if (typeof window === "undefined" || !sectionRef.current) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      // Scroll-driven progression that updates the active panel seamlessly
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 55%",
        end: "bottom 45%",
        onUpdate: (self) => {
          const p = self.progress;
          if (p < 0.33) setActivePanel(0);
          else if (p < 0.67) setActivePanel(1);
          else setActivePanel(2);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="second-life"
      className="relative w-full bg-[#08090A] text-white py-16 sm:py-24 select-none border-t border-b border-white/[0.08] overflow-hidden"
      aria-label="Sustainability — The Second Life of Metal"
    >
      {/* Background ambient circular glow */}
      <div className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[80vw] max-w-[1200px] h-[400px] bg-[radial-gradient(ellipse,rgba(216,117,50,0.1)_0%,transparent_70%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
        {/* ------------------------------------------------------------- */}
        {/* 1. EDITORIAL HEADER & TELEMETRY BADGE                         */}
        {/* ------------------------------------------------------------- */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8 mb-12 sm:mb-16 pb-6 border-b border-white/[0.08]">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] text-[#d87532] uppercase tracking-[0.25em] mb-3">
              <span className="size-2 rounded-full bg-[#d87532] animate-pulse" />
              <span>07 // CIRCULAR METAMORPHOSIS · SECOND LIFE</span>
            </div>
            <ScrollAnimatedHeading
              tag="h2"
              type="lines"
              className="text-3xl sm:text-5xl lg:text-5xl font-medium uppercase tracking-tight text-white leading-tight"
              trigger="#second-life"
              start="top 80%"
              stagger={0.12}
              duration={1}
              ease="power3.out"
              once
            >
              WASTE IS <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d87532] via-[#f7931e] to-white">
                A SECOND LIFE.
              </span>
            </ScrollAnimatedHeading>
            <p className="mt-4 text-zinc-300 text-sm sm:text-base font-light leading-relaxed max-w-xl">
              We believe in giving metal scrap a second life — responsible handling to stringent European Union norms, ensuring every discarded atom returns to high-grade production.
            </p>
          </div>

          {/* Right Live ESG Telemetry Badge */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col gap-3 font-mono text-xs text-zinc-400 w-full sm:w-auto">
            <div className="flex items-center justify-between sm:justify-start gap-6 border-b border-white/[0.06] pb-2.5">
              <span>ENERGY REDUCTION:</span>
              <b className="text-emerald-400 font-bold">-85% VS VIRGIN ORE</b>
            </div>
            <div className="flex items-center justify-between sm:justify-start gap-6 border-b border-white/[0.06] pb-2.5">
              <span>ATOMIC CIRCULARITY:</span>
              <b className="text-white font-bold">100% INFINITE REMELT</b>
            </div>
            <div className="flex items-center justify-between sm:justify-start gap-6">
              <span>ENVIRONMENTAL SPEC:</span>
              <b className="text-[#d87532] font-bold">EU 2008/98/EC NORMS</b>
            </div>
          </div>
        </div>

        {/* ------------------------------------------------------------- */}
        {/* 2. THE 3-PANEL EXPANDABLE PANORAMIC SPLIT DECK (New Layout)   */}
        {/* ------------------------------------------------------------- */}
        <div className="flex flex-col lg:flex-row gap-4 h-auto lg:h-[620px] mb-16">
          {PHASES.map((phase, idx) => {
            const isActive = activePanel === idx;

            return (
              <div
                key={phase.id}
                onClick={() => setActivePanel(idx)}
                onMouseEnter={() => setActivePanel(idx)}
                className={`relative rounded-2xl sm:rounded-3xl overflow-hidden border transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] cursor-pointer group flex flex-col justify-between p-4 sm:p-8 ${
                  isActive
                    ? "lg:flex-[2.8] bg-[#111316] border-[#d87532]/60 shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
                    : "lg:flex-1 bg-[#0c0d0f] border-white/10 hover:border-white/20"
                }`}
              >
                {/* Full-Bleed High-Res Photograph Background */}
                <div className="absolute inset-0 z-0">
                  <Image
                    src={phase.image}
                    alt={phase.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className={`object-cover object-center transition-transform duration-1000 ${
                      isActive ? "scale-105 filter brightness-[0.4] contrast-110" : "scale-100 filter brightness-[0.22] contrast-100 group-hover:brightness-[0.28]"
                    }`}
                  />
                  {/* Gradient Vignettes */}
                  <div
                    className={`absolute inset-0 transition-opacity duration-700 ${
                      isActive
                        ? "bg-gradient-to-t from-black via-black/60 to-black/30"
                        : "bg-gradient-to-t from-black/90 via-black/75 to-black/50"
                    }`}
                  />
                </div>

                {/* TOP BAR: Number, Stage Tag, Pill */}
                <div className="relative z-10 flex items-center justify-between font-mono">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`text-2xl sm:text-3xl font-medium transition-colors ${
                        isActive ? "text-[#d87532]" : "text-zinc-500 group-hover:text-zinc-300"
                      }`}
                    >
                      {phase.num}
                    </span>
                    <span className="text-[10px] sm:text-[11px] tracking-widest uppercase font-medium text-zinc-300">
                      {"//"} {phase.stageName}
                    </span>
                  </div>

                  <span
                    className={`px-2.5 py-1 rounded-md text-[9px] sm:text-[10px] font-medium uppercase tracking-wider transition-all ${
                      isActive
                        ? "bg-[#d87532] text-black shadow-md shadow-[#d87532]/30"
                        : "bg-black/60 text-zinc-400 border border-white/10"
                    }`}
                  >
                    {phase.spec}
                  </span>
                </div>

                {/* MIDDLE: Large Watermark when collapsed, or Narrative when active */}
                <div className="relative z-10 my-6 sm:my-auto">
                  {/* Collapsed view indicator (Desktop only) */}
                  <div
                    className={`hidden lg:block transition-all duration-500 ${
                      isActive ? "opacity-0 h-0 overflow-hidden" : "opacity-100"
                    }`}
                  >
                    <div className="font-mono text-xs text-zinc-400 uppercase tracking-widest mb-1">
                      {phase.tag}
                    </div>
                    <h3 className="text-xl font-medium uppercase text-white truncate">
                      {phase.title}
                    </h3>
                    <div className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-[#d87532]">
                      <span>EXPLORE STAGE</span>
                      <ArrowRight className="size-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>

                  {/* Expanded view content (Shown on active desktop & always on mobile) */}
                  <div
                    className={`transition-all duration-700 ${
                      isActive ? "opacity-100" : "lg:opacity-0 lg:h-0 lg:overflow-hidden"
                    }`}
                  >
                    <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#d87532]/20 border border-[#d87532]/40 text-[#d87532] font-mono text-[10px] font-medium uppercase tracking-widest mb-3">
                      <span>{phase.tag}</span>
                    </div>

                    <h3 className="text-2xl sm:text-4xl font-medium uppercase text-white tracking-tight leading-tight mb-2">
                      {phase.title}
                    </h3>

                    <div className="font-mono text-xs text-zinc-300 uppercase tracking-wider mb-4">
                      {phase.subtitle}
                    </div>

                    <p className="text-zinc-200 text-xs sm:text-sm font-light leading-relaxed max-w-xl mb-6">
                      {phase.description}
                    </p>

                    {/* Verification Checkpoints */}
                    <div className="space-y-2 pt-4 border-t border-white/15 font-mono text-xs text-zinc-300">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="size-4 text-[#d87532] shrink-0" />
                        <span>{phase.bullet1}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="size-4 text-[#d87532] shrink-0" />
                        <span>{phase.bullet2}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* BOTTOM: Stat Telemetry Bar */}
                <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between font-mono">
                  <div>
                    <div className="text-xl sm:text-2xl font-medium text-white">
                      {phase.metric}
                    </div>
                    <div className="text-[10px] text-zinc-400 uppercase tracking-widest">
                      {phase.metricLabel}
                    </div>
                  </div>

                  <div
                    className={`size-8 rounded-full flex items-center justify-center transition-all ${
                      isActive
                        ? "bg-[#d87532] text-black"
                        : "bg-white/10 text-white group-hover:bg-[#d87532] group-hover:text-black"
                    }`}
                  >
                    <ArrowRight className="size-4" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ------------------------------------------------------------- */}
        {/* 3. THREE VALUE PILLARS STRIP                                  */}
        {/* ------------------------------------------------------------- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-white/[0.08]">
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex items-start gap-4">
            <div className="size-10 rounded-xl bg-[#d87532]/10 border border-[#d87532]/30 flex items-center justify-center text-[#d87532] shrink-0">
              <Atom className="size-5" />
            </div>
            <div>
              <div className="font-mono text-[10px] text-[#d87532] uppercase tracking-widest font-medium mb-1">
                SUSTAINABILITY
              </div>
              <h4 className="text-base font-medium uppercase text-white mb-1.5">
                Infinite Molecular Loop
              </h4>
              <p className="text-zinc-400 text-xs font-light leading-relaxed">
                Metals do not degrade. Recycled scrap preserves raw iron and bauxite reserves for future generations.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex items-start gap-4">
            <div className="size-10 rounded-xl bg-[#d87532]/10 border border-[#d87532]/30 flex items-center justify-center text-[#d87532] shrink-0">
              <ShieldCheck className="size-5" />
            </div>
            <div>
              <div className="font-mono text-[10px] text-[#d87532] uppercase tracking-widest font-medium mb-1">
                OPEN BOOK APPROACH
              </div>
              <h4 className="text-base font-medium uppercase text-white mb-1.5">
                Full Chemical Transparency
              </h4>
              <p className="text-zinc-400 text-xs font-light leading-relaxed">
                Handheld XRF spectrometry, radiation assay, and dual weighbridge certifications are standard on all parcels.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex items-start gap-4">
            <div className="size-10 rounded-xl bg-[#d87532]/10 border border-[#d87532]/30 flex items-center justify-center text-[#d87532] shrink-0">
              <Recycle className="size-5" />
            </div>
            <div>
              <div className="font-mono text-[10px] text-[#d87532] uppercase tracking-widest font-medium mb-1">
                COMMUNITY INTEGRITY
              </div>
              <h4 className="text-base font-medium uppercase text-white mb-1.5">
                Ethical Yard Networks
              </h4>
              <p className="text-zinc-400 text-xs font-light leading-relaxed">
                Beyond trade: supporting safe working conditions, fair trade pricing, and formal recycling infrastructure.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
