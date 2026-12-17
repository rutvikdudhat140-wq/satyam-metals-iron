"use client";

import React from "react";
import Image from "next/image";
import { 
  ShieldCheck, 
  Globe2, 
  Anchor, 
  Timer, 
  TrendingUp, 
  Layers, 
  CheckCircle2, 
  Zap, 
  BarChart3, 
  Ship, 
  Flame
} from "lucide-react";

// Chapter 01 — Technical Knowledge (Metallurgical Quality & Real Photography)
export function FeatureTechKnowledge() {
  return (
    <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-white/[0.03] shadow-2xl group transition-all duration-500 hover:border-[#d87532]/60">
      <div className="relative w-full h-64 sm:h-72 overflow-hidden">
        <Image
          src="/images/compressed-scrap-cubes.jpg"
          alt="Technical Metallurgy & Scrap Cubes"
          fill
          className="object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-[0.92] contrast-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07080a] via-black/35 to-transparent pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 border border-white/15 backdrop-blur-md font-mono text-[11px] text-[#d87532]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#d87532]" />
            <span className="font-semibold uppercase tracking-wider">Metallurgical Quality</span>
          </div>
          <div className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 font-mono text-[10px] text-emerald-400 backdrop-blur-md">
            ISRI 200-206 CERTIFIED
          </div>
        </div>

        {/* Bottom Caption Overlay */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="text-white text-base sm:text-lg font-bold drop-shadow">
            HMS 1 &amp; 2 Heavy Melting Steel
          </div>
          <div className="flex flex-wrap items-center gap-3 mt-2 font-mono text-[11px] text-zinc-300">
            <span>PURITY YIELD: <b className="text-white font-semibold">99.8%</b></span>
            <span>•</span>
            <span>MOISTURE: <b className="text-emerald-400 font-semibold">&lt; 0.4%</b></span>
            <span>•</span>
            <span>INSPECTION: <b className="text-white font-semibold">SGS VERIFIED</b></span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Chapter 02 — Global Supplier Relationships (3D Concentric Orbital Radar & Nodes)
export function FeatureGlobalNetwork() {
  return (
    <div className="feat-card group">
      <div className="corner-bracket top-l" />
      <div className="corner-bracket top-r" />
      <div className="corner-bracket btm-l" />
      <div className="corner-bracket btm-r" />

      <div className="feat-glow -top-12 -right-12 bg-blue-500/20" />
      <div className="feat-scanline" />

      <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs font-mono tracking-wider uppercase">
        <div className="flex items-center gap-2 text-[#ff6a1a]">
          <Globe2 className="w-4 h-4 animate-spin text-[#ff6a1a]" style={{ animationDuration: "25s" }} />
          <span className="font-semibold">Global Maritime Network</span>
        </div>
        <div className="flex items-center gap-1.5 text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20 text-[10px]">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
          <span>5 Hubs Synchronized</span>
        </div>
      </div>

      {/* 3D Global Nodes Matrix */}
      <div className="my-4 space-y-2">
        <div className="flex items-center justify-between p-2.5 rounded-lg bg-white/[0.04] border border-white/5 hover:border-[#ff6a1a]/40 transition-colors">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff6a1a] shadow-[0_0_8px_#ff6a1a]" />
            <div>
              <div className="text-white text-xs font-semibold">Florida &amp; Caribbean Deep-Water Berth</div>
              <div className="text-white/40 font-mono text-[10px]">SATYAM Metals LLC · Bulk Vessel Terminal</div>
            </div>
          </div>
          <span className="font-mono text-[10px] text-[#ff6a1a] font-bold bg-[#ff6a1a]/10 px-2 py-0.5 rounded border border-[#ff6a1a]/20">
            PORT #01
          </span>
        </div>

        <div className="flex items-center justify-between p-2.5 rounded-lg bg-white/[0.04] border border-white/5 hover:border-blue-400/40 transition-colors">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-400 shadow-[0_0_8px_#60a5fa]" />
            <div>
              <div className="text-white text-xs font-semibold">Central &amp; South America Scrap Yards</div>
              <div className="text-white/40 font-mono text-[10px]">8 Dedicated Scrap Yards &amp; Shredders</div>
            </div>
          </div>
          <span className="font-mono text-[10px] text-white/80 bg-white/5 px-2 py-0.5 rounded">
            8 YARDS
          </span>
        </div>

        <div className="flex items-center justify-between p-2.5 rounded-lg bg-white/[0.04] border border-white/5 hover:border-emerald-400/40 transition-colors">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            <div>
              <div className="text-white text-xs font-semibold">Dubai HQ ➔ European &amp; Asian Steel Mills</div>
              <div className="text-white/40 font-mono text-[10px]">International Trading &amp; Direct Remelt Dispatch</div>
            </div>
          </div>
          <span className="font-mono text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            DIRECT DISPATCH
          </span>
        </div>
      </div>

      {/* Network High-Impact Stats */}
      <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-center">
        <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/5">
          <div className="text-xl font-bold text-white">50<span className="text-[#ff6a1a]">+</span></div>
          <div className="text-[10px] text-white/50 uppercase tracking-wider">Recycling Partners</div>
        </div>
        <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/5">
          <div className="text-xl font-bold text-white">Tier-1</div>
          <div className="text-[10px] text-white/50 uppercase tracking-wider">Freight Forwarders</div>
        </div>
      </div>
    </div>
  );
}

// Chapter 03 — Intelligent Logistics (Bulk-Vessel Cross Section Schematic)
export function FeatureLogistics() {
  return (
    <div className="feat-card group">
      <div className="corner-bracket top-l" />
      <div className="corner-bracket top-r" />
      <div className="corner-bracket btm-l" />
      <div className="corner-bracket btm-r" />

      <div className="feat-glow -top-12 -left-12 bg-amber-500/20" />
      <div className="feat-scanline" />

      <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs font-mono tracking-wider uppercase">
        <div className="flex items-center gap-2 text-[#ff6a1a]">
          <Ship className="w-4 h-4 text-[#ff6a1a]" />
          <span className="font-semibold">Handysize Vessel Operations</span>
        </div>
        <div className="flex items-center gap-1.5 text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 text-[10px] font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
          <span>Active Quayside Lift</span>
        </div>
      </div>

      {/* 4 Cargo Hold Compartment Schematics */}
      <div className="my-4 p-3.5 rounded-xl bg-gradient-to-r from-white/[0.06] via-white/[0.03] to-transparent border border-white/10">
        <div className="flex justify-between items-baseline mb-2">
          <span className="text-[11px] font-mono text-white/60 uppercase tracking-wider">Cargo-Hold Loading Matrix</span>
          <span className="text-xs font-mono text-[#ff6a1a] font-bold">35,000 MT CAPACITY</span>
        </div>

        {/* 4 Holds Visual */}
        <div className="grid grid-cols-4 gap-1.5 my-2.5">
          <div className="p-2 rounded bg-white/5 border border-white/10 text-center font-mono">
            <div className="text-[9px] text-white/40">HOLD 1</div>
            <div className="text-xs font-bold text-emerald-400 mt-1">100%</div>
            <div className="w-full bg-white/10 h-1 rounded mt-1 overflow-hidden">
              <div className="bg-emerald-400 h-full w-full" />
            </div>
          </div>
          <div className="p-2 rounded bg-white/5 border border-white/10 text-center font-mono">
            <div className="text-[9px] text-white/40">HOLD 2</div>
            <div className="text-xs font-bold text-emerald-400 mt-1">100%</div>
            <div className="w-full bg-white/10 h-1 rounded mt-1 overflow-hidden">
              <div className="bg-emerald-400 h-full w-full" />
            </div>
          </div>
          <div className="p-2 rounded bg-white/5 border border-white/10 text-center font-mono">
            <div className="text-[9px] text-white/40">HOLD 3</div>
            <div className="text-xs font-bold text-[#ff6a1a] mt-1">85%</div>
            <div className="w-full bg-white/10 h-1 rounded mt-1 overflow-hidden">
              <div className="bg-[#ff6a1a] h-full w-[85%]" />
            </div>
          </div>
          <div className="p-2 rounded bg-white/5 border border-white/10 text-center font-mono">
            <div className="text-[9px] text-white/40">HOLD 4</div>
            <div className="text-xs font-bold text-amber-400 mt-1">68%</div>
            <div className="w-full bg-white/10 h-1 rounded mt-1 overflow-hidden">
              <div className="bg-amber-400 h-full w-[68%]" />
            </div>
          </div>
        </div>

        <div className="flex justify-between text-[10px] font-mono text-white/50 pt-1">
          <span>Vessel: CS Satira</span>
          <span className="text-[#ff6a1a] font-semibold">Laytime: 4,000 MT / Day Lift</span>
        </div>
      </div>

      {/* Operational Velocity Badges */}
      <div className="grid grid-cols-2 gap-2 font-mono text-xs">
        <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/5">
          <div className="flex items-center gap-1.5 text-white/50 text-[10px] uppercase">
            <Zap className="w-3.5 h-3.5 text-[#ff6a1a]" />
            Loading Speed
          </div>
          <div className="text-white text-base font-bold mt-1">4,000 <span className="text-xs font-normal text-white/60">MT / Day</span></div>
        </div>
        <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/5">
          <div className="flex items-center gap-1.5 text-white/50 text-[10px] uppercase">
            <Anchor className="w-3.5 h-3.5 text-blue-400" />
            Chartered Fleet
          </div>
          <div className="text-white text-xs font-bold mt-1">2 Bulk Vessels</div>
        </div>
      </div>
    </div>
  );
}

// Chapter 04 — Timely Delivery (Precision Radar Chronometer & SLA Dial)
export function FeatureTimelyDelivery() {
  return (
    <div className="feat-card group">
      <div className="corner-bracket top-l" />
      <div className="corner-bracket top-r" />
      <div className="corner-bracket btm-l" />
      <div className="corner-bracket btm-r" />

      <div className="feat-glow -top-12 -right-12 bg-emerald-500/20" />
      <div className="feat-scanline" />

      <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs font-mono tracking-wider uppercase">
        <div className="flex items-center gap-2 text-[#ff6a1a]">
          <Timer className="w-4 h-4 text-[#ff6a1a]" />
          <span className="font-semibold">Precision Laytime SLA</span>
        </div>
        <div className="flex items-center gap-1.5 text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 text-[10px]">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>Zero Demurrage</span>
        </div>
      </div>

      {/* Radar Dial */}
      <div className="my-4 flex items-center justify-center relative py-2">
        <div className="w-32 h-32 rounded-full border border-white/10 relative flex items-center justify-center">
          <div className="w-24 h-24 rounded-full border border-white/5 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full border border-[#ff6a1a]/40 bg-[#ff6a1a]/10 flex flex-col items-center justify-center shadow-[0_0_25px_rgba(255,106,26,0.25)]">
              <span className="font-mono text-lg font-bold text-white">99.4%</span>
              <span className="font-mono text-[7px] text-emerald-400 tracking-wider uppercase">On-Time</span>
            </div>
          </div>
          {/* Rotating Radar Sweep Line */}
          <div className="absolute inset-0 rounded-full border-t-2 border-[#ff6a1a] animate-spin opacity-80" style={{ animationDuration: "3.5s" }} />
        </div>
      </div>

      {/* The 3 Pillars Badges */}
      <div className="grid grid-cols-3 gap-1.5 font-mono text-xs">
        <div className="p-2 rounded-lg bg-white/[0.04] border border-white/5 text-center">
          <div className="text-[9px] text-[#ff6a1a] font-bold">PILLAR I</div>
          <div className="text-white font-semibold text-xs mt-0.5">Quality</div>
          <div className="text-[8px] text-white/40">ISRI Std</div>
        </div>
        <div className="p-2 rounded-lg bg-white/[0.04] border border-white/5 text-center">
          <div className="text-[9px] text-[#ff6a1a] font-bold">PILLAR II</div>
          <div className="text-white font-semibold text-xs mt-0.5">Timeliness</div>
          <div className="text-[8px] text-emerald-400">Guaranteed</div>
        </div>
        <div className="p-2 rounded-lg bg-white/[0.04] border border-white/5 text-center">
          <div className="text-[9px] text-[#ff6a1a] font-bold">PILLAR III</div>
          <div className="text-white font-semibold text-xs mt-0.5">Integrity</div>
          <div className="text-[8px] text-white/40">Open-Book</div>
        </div>
      </div>
    </div>
  );
}

// Chapter 05 — Transparent Information (Open-Book Market Feed & Digital Certificate)
export function FeatureTransparentInfo() {
  return (
    <div className="feat-card group">
      <div className="corner-bracket top-l" />
      <div className="corner-bracket top-r" />
      <div className="corner-bracket btm-l" />
      <div className="corner-bracket btm-r" />

      <div className="feat-glow -top-12 -left-12 bg-purple-500/20" />
      <div className="feat-scanline" />

      <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs font-mono tracking-wider uppercase">
        <div className="flex items-center gap-2 text-[#ff6a1a]">
          <BarChart3 className="w-4 h-4 text-[#ff6a1a]" />
          <span className="font-semibold">Open-Book Market Feeds</span>
        </div>
        <div className="flex items-center gap-1.5 text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20 text-[10px]">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
          <span>Transparent Index</span>
        </div>
      </div>

      {/* Live Market Feeds */}
      <div className="my-4 space-y-2 font-mono text-xs">
        <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/5 flex items-center justify-between">
          <div>
            <div className="text-white font-semibold flex items-center gap-1.5 text-xs">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
              LME / Platts HMS 1 &amp; 2 Index
            </div>
            <div className="text-white/40 text-[10px] mt-0.5">Verified Global Spot Price Sharing</div>
          </div>
          <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold">
            NO HIDDEN SPREADS
          </span>
        </div>

        <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/5 flex items-center justify-between">
          <div>
            <div className="text-white font-semibold flex items-center gap-1.5 text-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-[#ff6a1a]" />
              SGS &amp; CCIC Pre-Shipment Audit
            </div>
            <div className="text-white/40 text-[10px] mt-0.5">Weight, Assay &amp; Radioactive Free Seals</div>
          </div>
          <span className="px-2 py-0.5 rounded bg-[#ff6a1a]/10 text-[#ff6a1a] border border-[#ff6a1a]/20 text-[10px] font-bold">
            100% VERIFIED
          </span>
        </div>
      </div>

      {/* Digital Weight Certificate Preview */}
      <div className="p-2.5 rounded-lg bg-gradient-to-r from-purple-500/10 via-transparent to-transparent border border-white/5 flex items-center justify-between font-mono text-xs">
        <div>
          <div className="text-white/70 text-[10px] uppercase">Verified Documentation</div>
          <div className="text-white font-bold mt-0.5 text-xs">Digital Weight Slip &amp; Inspection Seal</div>
        </div>
        <CheckCircle2 className="w-5 h-5 text-emerald-400" />
      </div>
    </div>
  );
}

// Chapter 06 — Customer-Focused Solutions (Tailored Industry Sector Matrices)
export function FeatureCustomerSolutions() {
  return (
    <div className="feat-card group">
      <div className="corner-bracket top-l" />
      <div className="corner-bracket top-r" />
      <div className="corner-bracket btm-l" />
      <div className="corner-bracket btm-r" />

      <div className="feat-glow -top-12 -right-12 bg-[#ff6a1a]/25" />
      <div className="feat-scanline" />

      <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs font-mono tracking-wider uppercase">
        <div className="flex items-center gap-2 text-[#ff6a1a]">
          <Layers className="w-4 h-4 text-[#ff6a1a]" />
          <span className="font-semibold">Tailored Industry Matrices</span>
        </div>
        <div className="flex items-center gap-1.5 text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 text-[10px]">
          <Flame className="w-3.5 h-3.5 text-[#ff6a1a]" />
          <span>Melt-Ready</span>
        </div>
      </div>

      {/* 3 Sector Solutions */}
      <div className="my-4 grid grid-cols-1 gap-2 font-mono text-xs">
        <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/5 hover:border-[#ff6a1a]/40 transition-colors flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded bg-[#ff6a1a]/10 border border-[#ff6a1a]/20 flex items-center justify-center text-[#ff6a1a] font-bold text-xs">
              01
            </span>
            <div>
              <div className="text-white font-bold text-xs">Foundry Induction Furnace Spec</div>
              <div className="text-white/40 text-[10px]">1-2 Inch sheared clean scrap, low residual</div>
            </div>
          </div>
          <span className="text-[10px] text-emerald-400 font-semibold">CUSTOM SIZED</span>
        </div>

        <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/5 hover:border-[#ff6a1a]/40 transition-colors flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-xs">
              02
            </span>
            <div>
              <div className="text-white font-bold text-xs">Steel Rolling Mills</div>
              <div className="text-white/40 text-[10px]">Secondary plates, heavy structurals &amp; pipes</div>
            </div>
          </div>
          <span className="text-[10px] text-white/60">HIGH YIELD</span>
        </div>

        <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/5 hover:border-[#ff6a1a]/40 transition-colors flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-xs">
              03
            </span>
            <div>
              <div className="text-white font-bold text-xs">European Automotive Alloys</div>
              <div className="text-white/40 text-[10px]">Tense, alloy wheels &amp; non-ferrous recovery</div>
            </div>
          </div>
          <span className="text-[10px] text-[#ff6a1a] font-semibold">PREMIUM</span>
        </div>
      </div>

      <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5 text-center font-mono text-[10px] text-white/70">
        Direct Melt-Ready Feedstock Delivered to Your Furnace Gate
      </div>
    </div>
  );
}
