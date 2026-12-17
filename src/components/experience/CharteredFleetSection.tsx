"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Anchor, ShieldCheck } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// 10 Curated Cards for the 3D Cylindrical Arc Ribbon (Frames 3-11)
const ARC_CARDS = [
  {
    id: "arc-1",
    title: "CS SATIRA",
    category: "Vessel #01",
    badge: "Handysize Bulk",
    image: "/images/experience/vessel_satira.jpg",
  },
  {
    id: "arc-2",
    title: "CIELO DI PALERMO",
    category: "Vessel #02",
    badge: "Berth Terminal",
    image: "/images/experience/vessel_palermo.jpg",
  },
  {
    id: "arc-3",
    title: "CARGO-HOLD CRANE",
    category: "35K MT Lift",
    badge: "Hydraulic Grab",
    image: "/images/experience/cargohold_crane.jpg",
  },
  {
    id: "arc-4",
    title: "QUAYSIDE DISPATCH",
    category: "Operations",
    badge: "Direct Stuffing",
    image: "/images/experience/quayside_logistics.jpg",
  },
  {
    id: "arc-5",
    title: "OCEAN TRANSIT",
    category: "Corridor #01",
    badge: "Transatlantic",
    image: "/images/experience/ship_aerial.jpg",
  },
  {
    id: "arc-6",
    title: "STERN & PROPELLER",
    category: "Drydock Specs",
    badge: "Engineering",
    image: "/images/experience/stern.jpg",
  },
  {
    id: "arc-7",
    title: "DEEPWATER DOCK",
    category: "Berth Terminal",
    badge: "Jebel Ali / Mundra",
    image: "/images/experience/dock.jpg",
  },
  {
    id: "arc-8",
    title: "HEAVY LOADER",
    category: "Handling",
    badge: "4,000 MT / Day",
    image: "/images/experience/cat.jpg",
  },
  {
    id: "arc-9",
    title: "CUTTING OCEAN",
    category: "Bow Wave",
    badge: "Direct Route",
    image: "/images/experience/bow.jpg",
  },
  {
    id: "arc-10",
    title: "HEAVY LIFT HOOK",
    category: "Rigging",
    badge: "Breakbulk Yield",
    image: "/images/experience/hook.jpg",
  },
  {
    id: "arc-11",
    title: "REBAR & BILLETS",
    category: "Secondary Steel",
    badge: "Direct Remelt",
    image: "/images/experience/bars.jpg",
  },
  {
    id: "arc-12",
    title: "FERROUS SCRAP",
    category: "Scrap Yard",
    badge: "Heavy Melting",
    image: "/images/experience/pile.jpg",
  },
];

// 6 Cards for the Final Organized Grid (Frame 12)
const FINAL_GRID_CARDS = [
  {
    id: "grid-1",
    title: "CS Satira",
    subtitle: "First Chartered Handysize Carrier",
    metric: "35,000 MT DWT",
    status: "Active Route",
    image: "/images/experience/vessel_satira.jpg",
  },
  {
    id: "grid-2",
    title: "Cielo di Palermo",
    subtitle: "Second Chartered Bulk Vessel",
    metric: "Direct Berth Loading",
    status: "Port Operation",
    image: "/images/experience/vessel_palermo.jpg",
  },
  {
    id: "grid-3",
    title: "Heavy Cargo Lift",
    subtitle: "Quayside 4,000 MT/Day Load Rate",
    metric: "Breakbulk Crane",
    status: "High Efficiency",
    image: "/images/experience/cargohold_crane.jpg",
  },
  {
    id: "grid-4",
    title: "Quayside Terminal",
    subtitle: "Dedicated Scrap Export Logistics",
    metric: "Deepwater Port",
    status: "Verified Transit",
    image: "/images/experience/quayside_logistics.jpg",
  },
  {
    id: "grid-5",
    title: "Transatlantic Transit",
    subtitle: "Gulf Coast ➔ West Coast India & SE Asia",
    metric: "42+ Sea Ports",
    status: "Global Network",
    image: "/images/experience/ship_aerial.jpg",
  },
  {
    id: "grid-6",
    title: "Marine Engineering",
    subtitle: "Handysize Heavy Bulk Structural Rig",
    metric: "Lloyd's Register",
    status: "Safety Classed",
    image: "/images/experience/stern.jpg",
  },
];

export function CharteredFleetSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const leftTextRef = useRef<HTMLDivElement>(null);
  const rightTextRef = useRef<HTMLDivElement>(null);
  const centerMetaRef = useRef<HTMLDivElement>(null);
  const arcMasterRef = useRef<HTMLDivElement>(null);
  const gridContainerRef = useRef<HTMLDivElement>(null);
  const gridCardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !sectionRef.current || !stickyRef.current) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      // MASTER SCROLL TIMELINE (Pinned Scroll Scrub - Slow & Gradual)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=600%",
          pin: stickyRef.current,
          scrub: 1.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // -------------------------------------------------------------
      // PHASE 1: Slow Headline Gathering from Left & Right (Frames 1 -> 3)
      // Left Word "CS SATIRA" slides in gradually
      // Right Word "PALERMO" slides in gradually
      // -------------------------------------------------------------
      tl.fromTo(
        leftTextRef.current,
        { xPercent: -130, opacity: 0 },
        { xPercent: 0, opacity: 1, ease: "power2.out", duration: 2.8 },
        0
      )
        .fromTo(
          rightTextRef.current,
          { xPercent: 130, opacity: 0 },
          { xPercent: 0, opacity: 1, ease: "power2.out", duration: 2.8 },
          0
        )
        .fromTo(
          centerMetaRef.current,
          { scale: 0.75, opacity: 0, y: 35 },
          { scale: 1, opacity: 1, y: 0, ease: "power2.out", duration: 2.2 },
          0.8
        );

      // Brief hold in the center so user sees full title (Frames 2-3)
      tl.to({}, { duration: 1.0 });

      // -------------------------------------------------------------
      // PHASE 2: 3D Cylindrical Curved Arc Ribbon (Frames 4 -> 10)
      // Rises slowly from bottom and curves in a perfect 3D circle wheel
      // -------------------------------------------------------------
      if (arcMasterRef.current) {
        tl.fromTo(
          arcMasterRef.current,
          {
            yPercent: 125,
            rotateX: -16,
            rotateY: -70,
            rotateZ: 20,
            scale: 0.95,
            opacity: 0,
          },
          {
            yPercent: 0,
            rotateX: -14,
            rotateY: 35,
            rotateZ: 18,
            scale: 1.0,
            opacity: 1,
            ease: "power1.inOut",
            duration: 4.5,
          },
          3.2
        )
          // Continue gentle rotation across the screen along perfect circle (Frames 7 -> 10)
          .to(
            arcMasterRef.current,
            {
              rotateY: 155,
              yPercent: -25,
              scale: 1.02,
              ease: "none",
              duration: 3.8,
            },
            7.5
          )
          // Disperse and fly outward (Frame 11)
          .to(
            arcMasterRef.current,
            {
              yPercent: -130,
              rotateY: 220,
              scale: 1.25,
              opacity: 0,
              ease: "power2.in",
              duration: 2.2,
            },
            11.2
          );
      }

      // Background headline gently softens as cards sweep across
      tl.to(
        [leftTextRef.current, rightTextRef.current],
        {
          opacity: 0.18,
          scale: 0.94,
          duration: 3.5,
          ease: "power1.inOut",
        },
        4.0
      );

      // -------------------------------------------------------------
      // PHASE 3: Final Clean 6-Card Showcase Grid (Frame 12)
      // Identical to Frame 12 in storyboard
      // -------------------------------------------------------------
      if (gridContainerRef.current && gridCardsRef.current) {
        tl.fromTo(
          gridContainerRef.current,
          {
            autoAlpha: 0,
            scale: 0.92,
            y: 55,
          },
          {
            autoAlpha: 1,
            scale: 1,
            y: 0,
            ease: "power3.out",
            duration: 2.6,
          },
          11.0
        );

        // Stagger cards settling into place
        const gridItems = gridCardsRef.current.querySelectorAll(".final-grid-item");
        tl.fromTo(
          gridItems,
          {
            y: 40,
            opacity: 0,
            scale: 0.95,
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            stagger: 0.12,
            ease: "back.out(1.2)",
            duration: 2.0,
          },
          11.5
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="fleet"
      className="relative w-full bg-[#dededc] text-[#111111] select-none"
      style={{ height: "700vh" }}
      aria-label="CS Satira and Cielo di Palermo Chartered Fleet Showcase"
    >
      {/* PINNED VIEWPORT */}
      <div
        ref={stickyRef}
        className="h-screen w-full sticky top-0 overflow-hidden flex flex-col justify-between p-6 sm:p-12"
      >
        {/* Subtle Background Concrete Texture */}
        <div
          className="absolute inset-0 pointer-events-none opacity-40"
          style={{
            backgroundImage: `
              radial-gradient(circle at 50% 50%, rgba(255,255,255,0.7) 0%, transparent 80%),
              linear-gradient(to right, rgba(0,0,0,0.02) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(0,0,0,0.02) 1px, transparent 1px)
            `,
            backgroundSize: "100% 100%, 64px 64px, 64px 64px",
          }}
        />

        {/* TOP BAR: Section Number, Category, Live GPS */}
        <div className="relative z-20 w-full flex items-center justify-between font-mono text-[11px] sm:text-xs text-zinc-600 uppercase tracking-widest border-b border-black/10 pb-4">
          <div className="flex items-center gap-2">
            <Anchor className="size-3.5 text-[#d87532]" />
            <span className="font-semibold text-black">05 // CHARTERED MARITIME FLEET</span>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>TRANSATLANTIC CORRIDOR ACTIVE</span>
          </div>
          <div className="text-zinc-500">
            35,000 MT BULK HANDYSIZE
          </div>
        </div>

        {/* BACKGROUND TYPOGRAPHY: LEFT & RIGHT SPLIT WORDS (Frames 1 -> 3) */}
        <div className="absolute inset-0 flex items-center justify-between px-4 sm:px-10 pointer-events-none z-10 overflow-hidden">
          {/* Left Word: CS SATIRA */}
          <div
            ref={leftTextRef}
            className="text-[clamp(44px,8.5vw,135px)] font-medium uppercase tracking-tight text-[#111111] leading-none whitespace-nowrap will-change-transform drop-shadow-sm select-none"
          >
            CS SATIRA
          </div>

          {/* Right Word: PALERMO */}
          <div
            ref={rightTextRef}
            className="text-[clamp(44px,8.5vw,135px)] font-medium uppercase tracking-tight text-[#111111] leading-none whitespace-nowrap will-change-transform drop-shadow-sm select-none text-right"
          >
            PALERMO
          </div>
        </div>

        {/* Center Subtitle Metadata between Words */}
        <div
          ref={centerMetaRef}
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex flex-col items-center justify-center text-center pointer-events-none z-15 px-4"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/5 border border-black/10 font-mono text-[10px] text-zinc-600 uppercase tracking-wider mb-2 backdrop-blur-sm">
            <span>VESSEL SPECIFICATION // 2026</span>
          </div>
          <p className="font-mono text-xs sm:text-sm text-zinc-600 max-w-md uppercase tracking-wider">
            Breakbulk &amp; Heavy Scrap Tonnage Logistics
          </p>
        </div>

        {/* 3D CYLINDRICAL CURVED ARC RIBBON (Frames 4 -> 10) - PERFECT 360 CIRCLE */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none z-25 overflow-visible"
          style={{ perspective: "1500px", transformStyle: "preserve-3d" }}
        >
          <div
            ref={arcMasterRef}
            className="relative will-change-transform"
            style={{
              width: "100%",
              height: "100%",
              transformStyle: "preserve-3d",
            }}
          >
            {ARC_CARDS.map((card, i) => {
              // Mathematical layout: 12 cards evenly distributed at 30-degree intervals
              // forming a 100% geometrically perfect circular cylinder
              const count = ARC_CARDS.length; // 12
              const theta = i * (360 / count); // Exact 30 deg steps
              const radius = 480; // Compact radius for a tight, elegant circular ribbon

              return (
                <div
                  key={card.id}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[210px] sm:w-[250px] md:w-[275px] h-[135px] sm:h-[155px] md:h-[170px] rounded-xl overflow-hidden bg-white shadow-[0_16px_40px_rgba(0,0,0,0.16)] border border-white p-1.5 flex flex-col justify-between pointer-events-auto group cursor-pointer"
                  style={{
                    transformStyle: "preserve-3d",
                    transform: `rotateY(${theta}deg) translateZ(${radius}px)`,
                  }}
                >
                  <div className="relative w-full h-full rounded-lg overflow-hidden">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="300px"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/30" />

                    {/* Top Tag & Category Badge */}
                    <div className="absolute top-2 left-2 right-2 flex items-center justify-between font-mono text-[8px] sm:text-[9px] uppercase tracking-wider text-white">
                      <span className="px-2 py-0.5 rounded bg-black/60 backdrop-blur-md border border-white/20 font-semibold">
                        {card.category}
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-[#d87532] text-black font-bold text-[8px]">
                        {card.badge}
                      </span>
                    </div>

                    {/* Bottom Title & Specs */}
                    <div className="absolute bottom-2 left-2.5 right-2.5 text-white">
                      <div className="text-[8px] font-mono text-zinc-300 uppercase tracking-widest leading-none mb-0.5">
                        2026 // FLEET
                      </div>
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs sm:text-sm font-medium uppercase tracking-tight text-white drop-shadow truncate pr-1">
                          {card.title}
                        </h4>
                        <div className="size-5 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center group-hover:bg-[#d87532] transition-colors shrink-0">
                          <ArrowUpRight className="size-3 text-white group-hover:text-black transition-colors" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* FINAL ORGANIZED 6-CARD GRID (Frame 12 - Full-Screen Editorial Showcase) */}
        <div
          ref={gridContainerRef}
          className="absolute inset-0 z-30 flex flex-col justify-between items-center px-4 sm:px-10 py-6 sm:py-8 bg-[#dededc]/98 backdrop-blur-md invisible opacity-0"
        >
          <div className="w-full max-w-7xl mx-auto h-full flex flex-col justify-between">
            {/* Grid Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 pb-3 border-b border-black/10 shrink-0">
              <div>
                <span className="font-mono text-[11px] text-[#d87532] tracking-widest uppercase block mb-1 font-medium">
                  FLEET ASSET PORTFOLIO
                </span>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-medium uppercase text-[#111111] tracking-tight leading-none">
                  CHARTERED BULK FLEET SHOWCASE
                </h3>
              </div>
              <p className="font-mono text-xs sm:text-sm text-zinc-600 max-w-sm text-left sm:text-right">
                Dedicated Handysize bulk vessels connecting transatlantic scrap supply to global induction steelmaking.
              </p>
            </div>

            {/* 2x3 Responsive Image Cards Grid - Fills Vertical Screen with Zero Dead Space */}
            <div
              ref={gridCardsRef}
              className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 my-3 flex-grow items-stretch"
            >
              {FINAL_GRID_CARDS.map((item, index) => (
                <div
                  key={item.id}
                  className="final-grid-item group relative rounded-2xl overflow-hidden bg-[#0f1318] shadow-lg hover:shadow-2xl border border-white/80 transition-all duration-500 cursor-pointer hover:scale-[1.01] flex flex-col justify-between w-full h-full min-h-[220px] sm:min-h-[260px] md:min-h-[280px]"
                >
                  {/* Full-Bleed High-Res Vessel Photo */}
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover object-center group-hover:scale-108 transition-transform duration-700 filter brightness-[0.92] contrast-[1.05]"
                  />
                  {/* Multi-layered cinematic overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/20 pointer-events-none" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-white z-10">
                    <span className="font-bold bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/20">
                      2026 // 0{index + 1}
                    </span>
                    <span className="font-semibold text-black bg-[#d87532] px-2.5 py-1 rounded shadow-sm">
                      {item.status}
                    </span>
                  </div>

                  {/* Bottom Typography & Specs Overlay */}
                  <div className="absolute bottom-3.5 left-4 right-4 text-white z-10">
                    <div className="font-mono text-[10px] text-zinc-300 uppercase tracking-widest leading-none mb-1 font-medium">
                      {item.subtitle}
                    </div>
                    <div className="flex items-center justify-between">
                      <h4 className="text-lg sm:text-xl font-medium uppercase tracking-tight text-white drop-shadow">
                        {item.title}
                      </h4>
                      <div className="size-7 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center group-hover:bg-[#d87532] transition-colors shrink-0">
                        <ArrowUpRight className="size-4 text-white group-hover:text-black transition-colors" />
                      </div>
                    </div>
                    <div className="font-mono text-[10px] sm:text-[11px] text-zinc-300 mt-1 flex items-center gap-2">
                      <span className="text-[#d87532] font-semibold">{item.metric}</span>
                      <span>•</span>
                      <span>35,000 MT BULK HANDYSIZE</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Grid Bottom Stats Strip */}
            <div className="pt-3 border-t border-black/10 flex flex-wrap items-center justify-between gap-4 font-mono text-xs sm:text-[13px] text-zinc-700 shrink-0">
              <div className="flex items-center gap-6">
                <div>
                  <b className="text-black text-sm sm:text-base font-bold">35,000 MT</b> Deadweight per vessel
                </div>
                <div className="hidden sm:block text-zinc-400">•</div>
                <div>
                  <b className="text-black text-sm sm:text-base font-bold">4,000 MT / Day</b> Quayside crane lift
                </div>
              </div>
              <div className="inline-flex items-center gap-2 text-[#d87532] font-semibold">
                <ShieldCheck className="size-4" />
                <span>ISRI SPECIFICATION &amp; LLOYD&apos;S REGISTER COMPLIANT</span>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM TICKER / PROGRESS HINT */}
        <div className="relative z-20 w-full flex items-center justify-between font-mono text-[10px] sm:text-[11px] text-zinc-500 border-t border-black/10 pt-3">
          <div>
            <span>[ SCROLL TO EXPLORE FLEET ]</span>
          </div>
          <div className="flex items-center gap-3">
            <span>CS SATIRA</span>
            <span>✦</span>
            <span>CIELO DI PALERMO</span>
            <span>✦</span>
            <span>35,000 MT DWT</span>
          </div>
          <div>
            <span>HANDYSIZE BULK FLEET</span>
          </div>
        </div>
      </div>
    </section>
  );
}

