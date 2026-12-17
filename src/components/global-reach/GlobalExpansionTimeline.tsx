"use client";

import React, { useState } from "react";
import { Anchor, TrendingUp, CheckCircle } from "lucide-react";

interface Milestone {
  year: string;
  phase: string;
  title: string;
  subtitle: string;
  metrics: string;
  description: string;
  achievements: string[];
}

const MILESTONES: Milestone[] = [
  {
    year: "FOUNDATIONS",
    phase: "PHASE 01",
    title: "Regional Trade Desk & Inception",
    subtitle: "Dubai, United Arab Emirates",
    metrics: "50,000 MT Initial Annual Flow",
    description:
      "Establishment of SATYAM Scrap & Metal Waste Trading LLC in Dubai. Built direct partnerships with automotive fabricators, demolition contractors, and induction foundries across the Middle East and Indian Subcontinent.",
    achievements: [
      "Secured exclusive procurement contracts with regional industrial scrap generators",
      "Formed banking relationships for secure multi-currency Letter of Credit issuance",
      "Established strict internal ISRI spectrographic grading protocols",
    ],
  },
  {
    year: "INFRASTRUCTURE",
    phase: "PHASE 02",
    title: "Americas Scrap Yard Stakes",
    subtitle: "Central & South American Ports",
    metrics: "Deep-Water Quayside Consolidation",
    description:
      "Strategic capital investments in dedicated scrap shearing, sorting, and baling yards situated directly adjacent to deep-water berths in Central and South America.",
    achievements: [
      "Acquired direct equity stakes in high-capacity coastal scrap processing facilities",
      "Deployed modern crawler material handlers with up to 4,000 MT daily loading speed",
      "Eliminated trucking bottlenecks with direct quayside ship loading",
    ],
  },
  {
    year: "EXPANSION",
    phase: "PHASE 03",
    title: "US Subsidiary & First Charter Bulk Carrier",
    subtitle: "Florida, USA — SATYAM Metals LLC",
    metrics: "Inaugural Voyage: CS Satira",
    description:
      "Incorporated SATYAM Metals LLC in Florida to spearhead Western Hemisphere bulk exports. Chartered our first Handysize bulk vessel, CS Satira, opening direct transatlantic trade lanes to international steel mills.",
    achievements: [
      "Successfully loaded and discharged first full transatlantic Handysize bulk parcel",
      "Zero demurrage claims achieved on maiden voyage with rapid port turnaround",
      "Formed long-term supply agreements with leading European and Asian steel mills",
    ],
  },
  {
    year: "INDUSTRIAL SCALE",
    phase: "PHASE 04",
    title: "Deep-Sea Fleet & 35,000 MT Parcels",
    subtitle: "Transatlantic & Trans-Pacific Corridors",
    metrics: "Cielo Di Palermo Bulk Carrier",
    description:
      "Chartered Cielo Di Palermo, a high-capacity deep-sea bulk carrier designed for heavy breakbulk melts and multi-hold self-trimming cargo stowage carrying up to 35,000 MT per voyage.",
    achievements: [
      "Expanded single-vessel parcel capabilities to 35,000 metric tons",
      "Broadened trade network to 42+ synchronized commercial ports worldwide",
      "Introduced continuous EAF furnace charge delivery for green induction foundries",
    ],
  },
  {
    year: "PRESENT DAY",
    phase: "PHASE 05",
    title: "Global Circular Metals Authority",
    subtitle: "World Trade Desks & Green Steel Ecosystem",
    metrics: "500,000+ MT Annual Metal Movement",
    description:
      "Today, SATYAM stands as an executive leader in global secondary metals trading, connecting supply and demand across North America, Europe, the Middle East, and Asia with certified ISRI/SGS metallurgical integrity.",
    achievements: [
      "Over half a million metric tons of secondary metals circulated annually",
      "Active participant in global decarbonization and green circular economy",
      "Unbroken record of contractual compliance, quality adherence, and timely laycan delivery",
    ],
  },
];

export function GlobalExpansionTimeline() {
  const [activeIdx, setActiveIdx] = useState<number>(3); // Default to deep-sea fleet

  const activeMilestone = MILESTONES[activeIdx];

  return (
    <section className="py-24 sm:py-32 bg-[#0C0E12] text-white relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 mb-16">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-[#F26A21] mb-2 flex items-center gap-2">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>MARITIME FLEET &amp; COMMERCIAL EXPANSION</span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-medium uppercase tracking-tight text-white leading-tight">
              FROM REGIONAL YARDS <br />
              <span className="text-[#F26A21]">TO OCEANGOING FLEET.</span>
            </h2>
          </div>
          <p className="max-w-md text-zinc-400 text-sm leading-relaxed font-light">
            Tracing SATYAM’s systematic growth from domestic trading roots into a formidable transatlantic bulk shipping and secondary metals powerhouse.
          </p>
        </div>

        {/* Interactive Step Navigator */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-10">
          {MILESTONES.map((m, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={m.phase}
                onClick={() => setActiveIdx(idx)}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? "bg-[#F26A21]/15 border-[#F26A21] text-white shadow-[0_0_20px_rgba(242,106,33,0.3)]"
                    : "bg-white/[0.02] border-white/10 text-zinc-400 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                <div className="font-mono text-[10px] text-[#F26A21] font-bold">{m.phase}</div>
                <div className="text-sm sm:text-base font-bold uppercase text-white mt-1 mb-2 truncate">
                  {m.year}
                </div>
                <div className="font-mono text-[11px] text-zinc-400 truncate">
                  {m.title.split(" ")[0]} {m.title.split(" ")[1]}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Milestone Card */}
        <div className="p-8 sm:p-12 rounded-3xl border border-white/15 bg-gradient-to-b from-[#101318] to-[#07080a] shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Col (5 Cols) */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F26A21]/15 border border-[#F26A21]/30 font-mono text-xs text-[#F26A21] w-fit">
                <span>{activeMilestone.phase} {"//"} STRATEGIC MILESTONE</span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-bold uppercase text-white tracking-tight leading-tight">
                {activeMilestone.title}
              </h3>

              <div className="font-mono text-xs text-zinc-400 flex items-center gap-2">
                <Anchor className="w-3.5 h-3.5 text-[#F26A21]" />
                <span>{activeMilestone.subtitle}</span>
              </div>

              <div className="p-4 rounded-xl bg-black/60 border border-white/10 font-mono text-xs text-emerald-400 my-2">
                <span className="text-zinc-500 block text-[10px] uppercase">CAPACITY / IMPACT</span>
                <span className="font-bold text-white text-sm block mt-0.5">{activeMilestone.metrics}</span>
              </div>
            </div>

            {/* Right Col: Detailed Overview & Bulleted Achievements (7 Cols) */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed font-light">
                {activeMilestone.description}
              </p>

              <div className="space-y-3 pt-4 border-t border-white/10">
                <span className="font-mono text-xs uppercase tracking-wider text-[#F26A21] block">
                  KEY OPERATIONAL ACHIEVEMENTS:
                </span>
                {activeMilestone.achievements.map((ach, i) => (
                  <div key={i} className="flex items-start gap-3 text-xs sm:text-sm text-zinc-300 font-light">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{ach}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
