"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Box,
  Image as ImageIcon,
} from "lucide-react";
import { Metal3DViewer } from "./Metal3DViewer";
import { CardContainer, CardBody, CardItem } from "@/components/ui/3d-card";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollAnimatedHeading } from "@/components/ui/scroll-animated-text";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface CommodityCategory {
  id: string;
  n: string;
  title: string;
  tag: string;
  countLabel: string;
  description: string;
  spec: string;
  image: string;
  items: string[];
}

const COMMODITIES: CommodityCategory[] = [
  {
    id: "ferrous",
    n: "01",
    title: "Ferrous Scrap",
    tag: "HEAVY MELTING & SHREDDED STEEL",
    countLabel: "15 Verified Grades",
    description:
      "Iron- and steel-based secondary materials engineered for electric arc furnaces and coreless induction melting — including heavy structural steel, bushelling, shredded fragment, and cast iron borings.",
    spec: "ISRI 200–211 CONFORMING",
    image: "/images/experience/pile.jpg",
    items: [
      "HMS 1 & 2 (80:20 / 90:10)",
      "Bushelling Scrap (Clean Industrial Clips)",
      "Shredded 211 (High-Density)",
      "Used Rails (R50 / R65 Cuts)",
      "Cast Iron Borings & Solids",
      "Steel Turnings (Dry / Degreased)",
      "Secondary Coils, Plates & Pipes",
      "Tin Can Shredded & Circles",
    ],
  },
  {
    id: "nonferrous",
    n: "02",
    title: "Non-Ferrous Scrap",
    tag: "ALUMINIUM, COPPER, BRASS & ALLOYS",
    countLabel: "6 Primary Streams",
    description:
      "High-value non-iron metallic alloys recovered, chemically assayed, and packaged for specialized automotive foundries, copper remelters, and secondary extrusion mills globally.",
    spec: "ISRI TABLE SPECS & BIR VERIFIED",
    image: "/images/experience/alu.jpg",
    items: [
      "Aluminium Tense & Taint/Tabor",
      "Brass Honey & Ocean Billets",
      "Alloy Wheels (A-356 Purity)",
      "Millberry Copper (99.9% Cu)",
      "Magnesium Automotive Scrap",
      "Electric Motors & Generators",
    ],
  },
  {
    id: "alloy",
    n: "03",
    title: "Ferro-Alloys",
    tag: "FURNACE MASTER ADDITIONS",
    countLabel: "On Enquiry",
    description:
      "Essential master alloys and metallurgical additives supplied directly to induction furnace operators for precision steel deoxidation, grain refinement, and high-tensile alloy batching.",
    spec: "CERTIFIED CHEMICAL ASSAY",
    image: "/images/experience/bars.jpg",
    items: [
      "Ferro Silicon (FeSi 70/75)",
      "Ferro Manganese (High/Medium Carbon)",
      "Silico Manganese (SiMn 60/14)",
      "Ferro Chrome (High Carbon Charge)",
      "Ferro Molybdenum & Ferro Vanadium",
    ],
  },
  {
    id: "base",
    n: "04",
    title: "Base Metals",
    tag: "PRIMARY & SECONDARY CATHODES",
    countLabel: "On Enquiry",
    description:
      "Refined industrial base metals traded in ingots, sows, billets, and electrolytic cathodes to bridge supply gaps across major Asian and European manufacturing hubs.",
    spec: "LME DELIVERABLE BRANDS",
    image: "/images/experience/pipes.jpg",
    items: [
      "Electrolytic Copper Cathodes (Grade A)",
      "Zinc Ingots (Special High Grade 99.995%)",
      "Primary Aluminium Ingots (A7 / A8)",
      "Refined Lead Bullion & Remelt Sows",
      "Nickel Briquettes & Cathode Full Plates",
    ],
  },
  {
    id: "minor",
    n: "05",
    title: "Minor Metals",
    tag: "SPECIALTY HIGH-TEMP ELEMENTS",
    countLabel: "On Enquiry",
    description:
      "Critical minor and strategic metals required for superalloys, thermal resistance coatings, catalyst chemistry, and high-specification electronics manufacturing.",
    spec: "PURITY ASSAY CERTIFICATE",
    image: "/images/experience/wheels.jpg",
    items: [
      "Cobalt Metal Rounds & Broken Cathodes",
      "Titanium Scrap & Sponge (CP & 6Al-4V)",
      "Molybdenum Metal & Roasted Concentrates",
      "Tungsten Heavy Alloys & Carbide Scrap",
      "Antimony Metal Trioxide & Ingots",
    ],
  },
  {
    id: "reuse",
    n: "06",
    title: "Reusable & Structural",
    tag: "REUSABLE STEEL & EQUIPMENT",
    countLabel: "3 Product Lines",
    description:
      "Heavy industrial machinery, structural plates, rerollable rails, and manufacturing components given a direct productive second life without undergoing energy-intensive melting.",
    spec: "STRUCTURAL SOUNDNESS CHECKED",
    image: "/images/experience/grabs.jpg",
    items: [
      "Heavy Reusable Sheets & Rerolling Plates",
      "Decommissioned Industrial Robotics & Pumps",
      "Surplus Oilfield Casing & Seamless Tubing",
      "Industrial OCC Paper & Secondary Packaging",
    ],
  },
];

export function CommoditiesSection() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [expandedMobile, setExpandedMobile] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<"3d" | "image">("image");
  const [selectedGrade, setSelectedGrade] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const active = COMMODITIES[activeIdx];

  return (
    <section
      ref={sectionRef}
      id="commodities"
      className="relative w-full bg-[#08090a] text-white py-16 sm:py-24 select-none border-t border-b border-white/[0.08] overflow-hidden"
      aria-label="Metals and Commodities Traded"
    >
      {/* Background ambient radial glow */}
      <div className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[75vw] max-w-[1200px] h-[350px] bg-[radial-gradient(ellipse,rgba(216,117,50,0.08)_0%,transparent_70%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 mb-12 sm:mb-16 pb-6 border-b border-white/[0.08]">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] text-[#d87532] uppercase tracking-[0.25em] mb-3">
              <span className="size-2 rounded-full bg-[#d87532] animate-pulse" />
              <span>03 // PORTFOLIO SPECIFICATIONS</span>
            </div>
            <ScrollAnimatedHeading
              tag="h2"
              type="words"
              className="whitespace-nowrap text-[clamp(1.25rem,6.8vw,3rem)] sm:text-5xl font-medium uppercase tracking-tight text-white leading-tight"
              trigger="#commodities"
              start="top 80%"
              stagger={0.12}
              duration={1}
              ease="power3.out"
              once
            >
              WHAT WE{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d87532] via-[#f7931e] to-white">
                TRADE.
              </span>
            </ScrollAnimatedHeading>
          </div>

          <div className="max-w-md font-mono text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
            Select any commodity category to inspect verified ISRI grades, chemical assay guarantees, and deepwater bulk vessel shipping specifications.
          </div>
        </div>

        {/* ------------------------------------------------------------- */}
        {/* INTERACTIVE SPLIT STAGE: CATEGORY MENU (LEFT) + HUD (RIGHT)   */}
        {/* ------------------------------------------------------------- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Interactive Category Selector (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="space-y-2">
              {COMMODITIES.map((c, idx) => {
                const isActive = activeIdx === idx;
                const isExpanded = expandedMobile === idx;

                return (
                  <div
                    key={c.id}
                    className="border-b border-white/[0.08] last:border-b-0 transition-colors"
                  >
                    {/* Compact Interactive Row (Desktop Hover / Mobile Tap) */}
                    <button
                      onClick={() => {
                        setActiveIdx(idx);
                        setViewMode("image");
                        setSelectedGrade(null);
                        setExpandedMobile(isExpanded ? null : idx);
                      }}
                      onMouseEnter={() => {
                        setActiveIdx(idx);
                        setViewMode("image");
                        setSelectedGrade(null);
                      }}
                      className={`group w-full py-3.5 sm:py-6 flex items-center justify-between text-left transition-all duration-300 cursor-pointer ${
                        isActive ? "translate-x-1 sm:translate-x-2" : "hover:translate-x-1"
                      }`}
                    >
                      <div className="flex items-center gap-3 sm:gap-6 min-w-0">
                        <span
                          className={`font-mono text-xs sm:text-sm font-bold transition-colors shrink-0 ${
                            isActive ? "text-[#d87532]" : "text-zinc-600 group-hover:text-zinc-400"
                          }`}
                        >
                          {c.n}
                        </span>

                        <div className="flex flex-col min-w-0">
                          <span
                            className={`text-base sm:text-3xl lg:text-4xl font-medium uppercase tracking-tight transition-all duration-300 truncate ${
                              isActive
                                ? "text-white drop-shadow-[0_0_12px_rgba(216,117,50,0.3)]"
                                : "text-zinc-400 group-hover:text-white"
                            }`}
                          >
                            {c.title}
                          </span>
                          <span className="font-mono text-[8.5px] sm:text-[10px] text-zinc-500 uppercase tracking-wider truncate mt-0.5">
                            {c.tag}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 sm:gap-3 shrink-0 ml-2">
                        <span
                          className={`font-mono text-[9.5px] sm:text-xs uppercase px-2 py-0.5 sm:px-0 sm:py-0 rounded bg-white/[0.04] sm:bg-transparent border border-white/10 sm:border-0 transition-colors ${
                            isActive ? "text-[#d87532] font-semibold border-[#d87532]/40" : "text-zinc-400 sm:text-zinc-500"
                          }`}
                        >
                          {c.countLabel}
                        </span>

                        <div
                          className={`size-6 sm:size-8 rounded-full border flex items-center justify-center transition-all duration-300 shrink-0 ${
                            isExpanded || isActive
                              ? "bg-[#d87532] border-[#d87532] text-black shadow-[0_0_12px_rgba(216,117,50,0.4)] rotate-90 sm:rotate-0"
                              : "border-white/10 text-zinc-500 group-hover:border-white/30 group-hover:text-white -rotate-45"
                          }`}
                        >
                          <ArrowRight className="size-3 sm:size-3.5" />
                        </div>
                      </div>
                    </button>

                    {/* Clean Compact Mobile Expandable Drawer */}
                    <div className="block lg:hidden">
                      {isExpanded && (
                        <div className="pb-5 pt-1 space-y-3 animate-in fade-in duration-200">
                          <div className="relative h-36 w-full rounded-xl overflow-hidden border border-white/10">
                            <Image
                              src={c.image}
                              alt={c.title}
                              fill
                              className="object-cover object-center"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                            <div className="absolute bottom-2 left-2.5 font-mono text-[9px] text-white">
                              <span className="text-[#d87532] font-bold">{c.spec}</span>
                            </div>
                          </div>

                          <p className="text-[11px] text-zinc-300 font-light leading-relaxed">
                            {c.description}
                          </p>

                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {c.items.map((item) => (
                              <span
                                key={item}
                                className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/10 text-[9.5px] font-mono text-zinc-300"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Sticky 3D Visual Stage & Specs Telemetry (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-5 sticky top-28">
            <CardContainer className="w-full">
              <CardBody className="rounded-3xl border border-white/15 bg-[#121417]/95 p-5 shadow-2xl backdrop-blur-xl">
                {/* View Mode Toggle Switch (3D Interactive vs High-Res Photo) */}
                <CardItem translateZ={30} className="w-full flex items-center justify-between mb-3 px-1">
                  <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full bg-[#d87532] animate-pulse" />
                    <span>METALLURGY SHOWCASE</span>
                  </span>

                  <div className="flex items-center p-0.5 rounded-lg bg-black/60 border border-white/10 font-mono text-[10px]">
                    <button
                      type="button"
                      onClick={() => setViewMode("image")}
                      className={`flex items-center gap-1.5 px-3 py-1 rounded-md transition-all cursor-pointer ${
                        viewMode === "image"
                          ? "bg-[#d87532] text-black font-bold shadow-md shadow-[#d87532]/30"
                          : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      <ImageIcon className="size-3" />
                      <span>Yard Photo</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setViewMode("3d")}
                      className={`flex items-center gap-1.5 px-3 py-1 rounded-md transition-all cursor-pointer ${
                        viewMode === "3d"
                          ? "bg-[#d87532] text-black font-bold shadow-md shadow-[#d87532]/30"
                          : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      <Box className="size-3" />
                      <span>3D Live Ingot</span>
                    </button>
                  </div>
                </CardItem>

                {/* Cinematic Container: 3D WebGL Inspector or Image */}
                <CardItem translateZ={50} className="w-full">
                  <div className="relative h-72 sm:h-80 w-full rounded-2xl overflow-hidden border border-white/10 bg-black mb-5 shadow-inner">
                    {viewMode === "3d" ? (
                      <Metal3DViewer category={active.id} className="w-full h-full" />
                    ) : (
                      COMMODITIES.map((c, i) => (
                        <div
                          key={`img-${c.id}`}
                          className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                            activeIdx === i ? "opacity-100 scale-100" : "opacity-0 scale-105 pointer-events-none"
                          }`}
                        >
                          <Image
                            src={c.image}
                            alt={c.title}
                            fill
                            priority={i < 2}
                            sizes="500px"
                            className="object-cover object-center filter brightness-95 contrast-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/30" />

                          {/* Top HUD Badges */}
                          <div className="absolute top-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] uppercase text-white z-10">
                            <span className="px-2.5 py-1 rounded bg-black/70 backdrop-blur-md border border-white/20 font-bold">
                              {c.spec}
                            </span>
                            <span className="px-2 py-0.5 rounded bg-[#d87532] text-black font-medium text-[9px]">
                              {c.countLabel}
                            </span>
                          </div>

                          {/* Bottom Floating Title */}
                          <div className="absolute bottom-3 left-4 right-4 text-white z-10">
                            <div className="font-mono text-[10px] text-zinc-300 uppercase tracking-widest leading-none mb-1 flex items-center gap-2">
                              <span>CATEGORY {c.n}</span>
                              {selectedGrade && (
                                <>
                                  <span className="text-[#d87532]">·</span>
                                  <span className="text-[#d87532] font-bold">{selectedGrade}</span>
                                </>
                              )}
                            </div>
                            <div className="text-2xl font-medium uppercase text-white drop-shadow">
                              {c.title}
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </CardItem>

                {/* Dynamic Description & Verification */}
                <CardItem translateZ={25} className="w-full px-2 pb-2">
                  <p className="text-zinc-300 text-xs leading-relaxed font-light mb-4 min-h-[48px]">
                    {active.description}
                  </p>

                  {/* Staggered Commodity Pills / Chips */}
                  <div className="space-y-1.5 mb-5">
                    <div className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest font-semibold flex items-center gap-1.5">
                      <Sparkles className="size-3 text-[#d87532]" />
                      <span>TRADED SPECIFICATION GRADES:</span>
                    </div>

                    <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto pr-1">
                      {active.items.map((item) => {
                        const isGradeActive = selectedGrade === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => {
                              setSelectedGrade(item);
                              setViewMode("image");
                            }}
                            className={`px-2.5 py-1 rounded-md text-[10.5px] font-mono transition-all cursor-pointer ${
                              isGradeActive
                                ? "bg-[#d87532] text-black font-bold shadow-sm shadow-[#d87532]/40 border border-[#d87532]"
                                : "bg-white/[0.04] border border-white/10 text-zinc-200 hover:border-[#d87532]/50 hover:text-white"
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* CTA Desk Button */}
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                    <div className="font-mono text-[10px] text-zinc-400 flex items-center gap-1.5">
                      <ShieldCheck className="size-3.5 text-[#d87532]" />
                      <span>DUAL INSPECTION AUDITED</span>
                    </div>

                    <Link
                      href="/#contact"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#d87532] text-black font-mono text-xs font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-all shadow-md shadow-[#d87532]/20 cursor-pointer"
                    >
                      <span>Inquire Now</span>
                      <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </CardItem>
              </CardBody>
            </CardContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
