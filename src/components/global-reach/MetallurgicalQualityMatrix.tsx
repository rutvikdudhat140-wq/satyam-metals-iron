"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ShieldCheck, CheckCircle2, Award } from "lucide-react";

interface CommoditySpec {
  id: string;
  code: string;
  title: string;
  category: "FERROUS BULK" | "NON-FERROUS" | "SPECIALTY HEAVY";
  image: string;
  density: string;
  recoveryRate: string;
  moistureLimit: string;
  specDetails: {
    dimensions: string;
    thickness: string;
    copperResidual: string;
    impurities: string;
  };
  keyFeatures: string[];
  industrialApplication: string;
}

const COMMODITY_SPECS: CommoditySpec[] = [
  {
    id: "hms",
    code: "ISRI 200–202",
    title: "Heavy Melting Steel (HMS 1 & 2)",
    category: "FERROUS BULK",
    image: "/images/experience/pile.jpg",
    density: "65–75 lbs / cu.ft",
    recoveryRate: "92–95% Melt Yield",
    moistureLimit: "< 0.50% Guaranteed",
    specDetails: {
      dimensions: "Max 1500mm x 500mm",
      thickness: "Min 6.0mm / 4.0mm",
      copperResidual: "< 0.25% Maximum",
      impurities: "Zero sealed vessels, zero slag",
    },
    keyFeatures: [
      "Cut structural plates, beams, and heavy machinery castings",
      "Conforming to ISRI 200, 201, 202 standards with certified stowage",
      "Double magnet-separated to eliminate non-metallic contamination",
      "Full SGS / Alex Stewart chemical spectrographic certificates",
    ],
    industrialApplication:
      "Primary melting charge for electric arc and commercial induction furnaces producing reinforcement rebar, billets, and structural sections.",
  },
  {
    id: "bush",
    code: "ISRI 207",
    title: "Clean No. 1 Bushelling",
    category: "FERROUS BULK",
    image: "/images/experience/bars.jpg",
    density: "55–65 lbs / cu.ft",
    recoveryRate: "96–98% High Yield",
    moistureLimit: "< 0.25% Guaranteed",
    specDetails: {
      dimensions: "Under 300mm x 300mm",
      thickness: "New factory sheet stampings",
      copperResidual: "< 0.08% Ultra-Low",
      impurities: "Zero galvanized or tin coating",
    },
    keyFeatures: [
      "Direct off-take from automotive body pressing facilities",
      "Pristine low-residual steel offering tight melt chemistry control",
      "Zero oil, moisture, or non-ferrous attachments",
      "Optimal density for automated furnace basket charging",
    ],
    industrialApplication:
      "Specialty alloy steelmakers, precision automotive foundries, and high-spec forging plants demanding minimal tramp element contamination.",
  },
  {
    id: "shred",
    code: "ISRI 211",
    title: "Shredded Steel Scrap (Fragmentized)",
    category: "FERROUS BULK",
    image: "/images/compressed-scrap-cubes.jpg",
    density: "70–80 lbs / cu.ft",
    recoveryRate: "93–96% Rapid Melt",
    moistureLimit: "< 0.40% Guaranteed",
    specDetails: {
      dimensions: "Homogeneous nuggets (2–8 in)",
      thickness: "Shredded auto body & light plate",
      copperResidual: "< 0.20% Guaranteed",
      impurities: "Multi-stage magnetic & air-drum cleaned",
    },
    keyFeatures: [
      "Mechanically shred and cyclonically separated from auto bodies",
      "Flows freely like gravel, enabling automated continuous charging",
      "Reduces electrical furnace melting energy by up to 18%",
      "Uniform density and tight consistency across 35,000 MT bulk parcels",
    ],
    industrialApplication:
      "Continuous induction smelting, rapid furnace tap-to-tap reduction, and raw charge optimization.",
  },
  {
    id: "alu",
    code: "NON-FERROUS",
    title: "Aluminium Tense & Alloy Wheels",
    category: "NON-FERROUS",
    image: "/images/experience/wheels.jpg",
    density: "High Compacted",
    recoveryRate: "94–97% Ingot Yield",
    moistureLimit: "< 0.30% Guaranteed",
    specDetails: {
      dimensions: "Stripped automotive wheels / clean tense",
      thickness: "A356 foundry grade alloy",
      copperResidual: "< 0.10% Tense Specification",
      impurities: "Zero lead balance weights, zero valve stems",
    },
    keyFeatures: [
      "Sorted automotive alloy wheels stripped of balance weights",
      "Non-ferrous tense and taint/tabor scrap from recovery yards",
      "Saves up to 95% energy versus primary bauxite refining",
      "Conforms strictly to international ISRI non-ferrous specifications",
    ],
    industrialApplication:
      "Secondary aluminium refiners, automotive engine block foundries, and extrusion billet casting plants.",
  },
  {
    id: "rails",
    code: "SPECIALTY",
    title: "Used Cut Rails (R50 / R65)",
    category: "SPECIALTY HEAVY",
    image: "/images/experience/pipes.jpg",
    density: "Over 85 lbs / cu.ft",
    recoveryRate: "97–99% Melt Yield",
    moistureLimit: "0.00% Zero Moisture",
    specDetails: {
      dimensions: "Cut into 1.0m to 1.5m lengths",
      thickness: "Heavy rail profile (50–65 kg/m)",
      copperResidual: "Zero / Trace (<0.02%)",
      impurities: "Zero fishplates, zero explosive risk",
    },
    keyFeatures: [
      "High-manganese heavy carbon steel from rail decommissioning",
      "Highest metallurgical density and cleanest chemistry in scrap",
      "Cut to customer specification for rapid crane charging",
      "100% free of radioactive contaminants with international certs",
    ],
    industrialApplication:
      "Direct rerolling mills for merchant bars, rebar production, and high-carbon alloy casting foundries.",
  },
];

export function MetallurgicalQualityMatrix() {
  const [activeTab, setActiveTab] = useState<string>("hms");

  const activeSpec = COMMODITY_SPECS.find((c) => c.id === activeTab) || COMMODITY_SPECS[0];

  return (
    <section className="py-12 sm:py-16 bg-[#090A0B] text-white relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Compact Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-[#F26A21] font-semibold mb-1 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5" />
              <span>ISRI COMPLIANCE &amp; CHEMICAL INTEGRITY MATRIX</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-medium uppercase tracking-tight text-white leading-tight">
              CERTIFIED METALLURGY. <span className="text-[#F26A21]">UNCONDITIONAL PURITY.</span>
            </h2>
          </div>
          <p className="max-w-sm text-zinc-400 text-xs leading-relaxed font-normal">
            Independent spectrographic sampling by SGS &amp; Alex Stewart guarantees 100% compliance with international ISRI specifications.
          </p>
        </div>

        {/* Compact Commodity Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-white/[0.03] border border-white/10 mb-5 overflow-x-auto">
          {COMMODITY_SPECS.map((c) => {
            const isSelected = c.id === activeTab;
            return (
              <button
                key={c.id}
                onClick={() => setActiveTab(c.id)}
                className={`px-3 py-1.5 rounded-lg text-[11px] uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
                  isSelected
                    ? "bg-[#F26A21] text-black font-semibold shadow-md shadow-[#F26A21]/30"
                    : "text-zinc-400 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                <span className={isSelected ? "text-black font-bold" : "text-[#F26A21]"}>{c.code}</span>
                <span>{c.title.split(" (")[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Active Commodity Dossier Stage - Compact */}
        <div className="p-4 sm:p-6 rounded-2xl border border-white/15 bg-gradient-to-b from-[#0e1116] via-[#090a0d] to-[#07080a] shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            {/* Visual Display (5 Cols) */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              <div className="relative w-full h-56 sm:h-64 rounded-xl overflow-hidden border border-white/10 group">
                <Image
                  src={activeSpec.image}
                  alt={activeSpec.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-[0.92]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/80 border border-white/15 text-[10px] text-[#F26A21] font-semibold backdrop-blur-md">
                  {activeSpec.code} {"//"} {activeSpec.category}
                </div>

                <div className="absolute bottom-3 left-3 right-3">
                  <div className="text-lg sm:text-xl font-bold uppercase text-white tracking-tight">
                    {activeSpec.title}
                  </div>
                  <div className="text-[11px] text-emerald-400 mt-0.5 flex items-center gap-1 font-medium">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>SGS / ALEX STEWART CERTIFIED INSPECTION</span>
                  </div>
                </div>
              </div>

              {/* 3 Metric Pills */}
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5">
                  <div className="text-[9px] text-zinc-400 uppercase">Bulk Density</div>
                  <div className="text-xs font-bold text-white mt-0.5">{activeSpec.density}</div>
                </div>
                <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5">
                  <div className="text-[9px] text-zinc-400 uppercase">Melt Yield</div>
                  <div className="text-xs font-bold text-[#F26A21] mt-0.5">{activeSpec.recoveryRate}</div>
                </div>
                <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5">
                  <div className="text-[9px] text-zinc-400 uppercase">Moisture</div>
                  <div className="text-xs font-bold text-emerald-400 mt-0.5">{activeSpec.moistureLimit}</div>
                </div>
              </div>
            </div>

            {/* Technical Parameters & Key Features (7 Cols) */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-4">
              {/* Technical Specifications Grid */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-lg bg-black/50 border border-white/10">
                  <span className="text-zinc-500 block text-[9px] uppercase">DIMENSIONAL SIZING</span>
                  <span className="text-white font-medium block mt-0.5 text-xs">{activeSpec.specDetails.dimensions}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-black/50 border border-white/10">
                  <span className="text-zinc-500 block text-[9px] uppercase">THICKNESS TOLERANCE</span>
                  <span className="text-white font-medium block mt-0.5 text-xs">{activeSpec.specDetails.thickness}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-black/50 border border-white/10">
                  <span className="text-zinc-500 block text-[9px] uppercase">RESIDUAL COPPER (Cu)</span>
                  <span className="text-[#F26A21] font-semibold block mt-0.5 text-xs">{activeSpec.specDetails.copperResidual}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-black/50 border border-white/10">
                  <span className="text-zinc-500 block text-[9px] uppercase">PURITY GUARANTEE</span>
                  <span className="text-emerald-400 font-semibold block mt-0.5 text-xs">{activeSpec.specDetails.impurities}</span>
                </div>
              </div>

              {/* Key Features Bullet List */}
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase tracking-wider text-zinc-400 font-semibold block mb-0.5">
                  COMMODITY CHARACTERISTICS &amp; COMPLIANCE:
                </span>
                {activeSpec.keyFeatures.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-zinc-300 font-normal">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#F26A21] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* Industrial Application Box */}
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/10 text-xs">
                <span className="text-[#F26A21] font-semibold block mb-0.5 text-[11px]">PRIMARY MELT APPLICATION:</span>
                <span className="text-zinc-300 leading-relaxed font-normal">{activeSpec.industrialApplication}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
