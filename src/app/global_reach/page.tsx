"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Ship,
  CheckCircle2,
  ShieldCheck,
  ChevronRight,
  Building2,
  TrendingUp,
  Scale
} from "lucide-react";
import { SatyamNav } from "@/components/experience/SatyamNav";
import { SatyamCursor } from "@/components/experience/SatyamCursor";
import { SatyamFooter } from "@/components/experience/SatyamFooter";
import { SmoothScroll } from "@/components/common/SmoothScroll";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// 6 Core Trading Services
const SERVICES = [
  {
    id: "ferrous",
    title: "Ferrous Scrap Trading",
    description: "Heavy Melting Steel (HMS 1&2), clean bushelling, plate & structural, and shredded fragment conforming strictly to international ISRI standards.",
    badge: "ISRI 200–211",
    link: "/#commodities",
  },
  {
    id: "nonferrous",
    title: "Non-Ferrous Scrap",
    description: "High-value aluminium tense, taint/tabor, automotive alloy wheels, copper millberry wire, brass billets, and remelt secondary ingots.",
    badge: "High-Purity Alloys",
    link: "/#commodities",
  },
  {
    id: "processing",
    title: "Recycling & Processing",
    description: "Heavy hydraulic baling, quayside shears, and cyclonic magnetic shredding engineered to maximize packing density and furnace melting yield.",
    badge: "Mechanical Sorting",
    link: "/#commodities",
  },
  {
    id: "shipping",
    title: "Global Bulk Vessel Logistics",
    description: "Chartered Handysize and Supramax bulk carriers moving up to 35,000 MT per voyage with guaranteed zero-demurrage turnaround protocols.",
    badge: "Ocean Chartering",
    link: "/#commodities",
  },
  {
    id: "quality",
    title: "Quality & Spectrometry Assay",
    description: "Certified chemical spectrographic analysis and radiation screening conducted by SGS and Alex Stewart at every loading and discharge berth.",
    badge: "SGS / Alex Stewart",
    link: "/#commodities",
  },
  {
    id: "sustainability",
    title: "Circular Smelting Efficiency",
    description: "Supplying induction and electric-arc furnaces with high-density recycled metal charge, cutting energy consumption by up to 85% versus primary ore.",
    badge: "Green Steelmaking",
    link: "/#commodities",
  },
];

// 4-Step Process
const PROCESS_STEPS = [
  {
    step: "01",
    title: "Collection & Yard Sorting",
    description: "Heavy industrial scrap sourced directly from vetted demolition sites, precision auto-stamping plants, and coastal recovery yards.",
    image: "/images/experience/pile.jpg",
    highlight: "ISRI Vetted Sourcing",
  },
  {
    step: "02",
    title: "Mechanical Processing",
    description: "Multi-stage magnetic separation and heavy hydraulic compaction producing clean, homogeneous high-density melt fragments.",
    image: "/images/compressed-scrap-cubes.jpg",
    highlight: "Double Magnet Cleaned",
  },
  {
    step: "03",
    title: "Quality & Spectrometry Check",
    description: "Full XRF chemical assay verification ensuring ultra-low copper residuals, zero moisture, and certified radioactive clearance.",
    image: "/images/experience/bars.jpg",
    highlight: "SGS Assay Certified",
  },
  {
    step: "04",
    title: "Ocean-Going Global Delivery",
    description: "Handysize bulk vessels chartered directly to deepwater industrial discharge berths feeding induction furnaces worldwide.",
    image: "/images/experience/vessel_palermo.jpg",
    highlight: "Handysize Bulk Charters",
  },
];

// 4 Product Showcase Cards
const PRODUCTS = [
  {
    id: "steel",
    title: "Steel Scrap (HMS 1&2)",
    sector: "Construction & Rebar Foundries",
    description: "Heavy structural cuts and machinery castings engineered for coreless induction and electric arc furnace charging.",
    image: "/images/experience/pile.jpg",
    spec: "ISRI 200–202",
  },
  {
    id: "alu",
    title: "Aluminium Scrap",
    sector: "Automotive & Casting Foundries",
    description: "Stripped A356 alloy wheels and clean tense scrap delivering up to 96% recovery yield for precision secondary extrusions.",
    image: "/images/experience/alu.jpg",
    spec: "Tense / Tabor",
  },
  {
    id: "copper",
    title: "Copper Scrap",
    sector: "Electrical & Brass Foundries",
    description: "Clean unalloyed copper millberry wire and birch/cliff pipes offering 99%+ electrolytic purity.",
    image: "/images/experience/pipes.jpg",
    spec: "Millberry / Birch",
  },
  {
    id: "specialty",
    title: "Specialty Alloys & Rails",
    sector: "Merchant Bar Rerolling Mills",
    description: "Certified R50 and R65 heavy cut rails providing maximum metallurgical density and low tramp element content.",
    image: "/images/experience/wheels.jpg",
    spec: "R50 / R65 Cuts",
  },
];

// Regional Desks
const REGIONAL_DESKS = [
  {
    id: "uae",
    country: "United Arab Emirates",
    city: "Dubai (Global Corporate HQ)",
    role: "Central governance, LME hedging, Asian corridor allocation & group charter fleet management.",
    coords: "25.2048° N, 55.2708° E",
    cargo: "Handysize Vessel Charters · Container Consignments",
    vesselImg: "/images/experience/vessel_palermo.jpg",
  },
  {
    id: "usa",
    country: "United States",
    city: "Tampa & Miami, Florida",
    role: "Western Hemisphere scrap sourcing, yard aggregation & Handymax ocean vessel breakbulk loading.",
    coords: "27.9506° N, 82.4572° W",
    cargo: "ISRI 200-206 (HMS 1 & 2) · Industrial Demolition Scrap",
    vesselImg: "/images/experience/dock.jpg",
  },
  {
    id: "india",
    country: "India",
    city: "Kandla & Mundra Port, Gujarat",
    role: "Quayside vessel stevedoring, optical spectrometry laboratory testing & direct induction furnace supply.",
    coords: "23.0041° N, 70.2173° E",
    cargo: "Discharge Terminal · Spectrometry Chemical Assays",
    vesselImg: "/images/experience/cargohold_crane.jpg",
  },
  {
    id: "europe",
    country: "Europe",
    city: "Rotterdam & Antwerp Gateway",
    role: "European secondary metals sourcing, EU-compliant environmental recycling & green melt distribution.",
    coords: "51.9244° N, 4.4777° E",
    cargo: "Non-Ferrous Tense · Automotive Secondary Ingot",
    vesselImg: "/images/experience/vessel_satira.jpg",
  },
];

export default function GlobalReachPage() {
  const [activeDeskId, setActiveDeskId] = useState<string>("uae");
  const heroRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeDesk = REGIONAL_DESKS.find((d) => d.id === activeDeskId) || REGIONAL_DESKS[0];

  useEffect(() => {
    if (typeof window === "undefined") return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gr-fade-up",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "all",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const winWithLenis = window as unknown as { lenis?: { scrollTo: (target: HTMLElement | string) => void } };
    if (winWithLenis.lenis) {
      winWithLenis.lenis.scrollTo(el);
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <SmoothScroll>
      <div
        ref={containerRef}
        className="global-reach-page min-h-screen bg-[#090A0B] text-[#F5F5F3] antialiased selection:bg-[#F26A21] selection:text-white"
        style={{ fontFamily: 'var(--font-rubik, "Rubik", sans-serif)' }}
      >
        <SatyamCursor />
        <SatyamNav theme="dark" />

        {/* Ambient Top Glow */}
        <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-[radial-gradient(ellipse_at_top,rgba(242,106,33,0.14),transparent_75%)] pointer-events-none -z-0" />

        <main className="relative z-10">
          {/* ========================================================= */}
          {/* 1. HERO SECTION (STYLED EXACTLY LIKE IMAGE 2 / BANNER)    */}
          {/* ========================================================= */}
          <section ref={heroRef} className="relative min-h-[460px] sm:min-h-[580px] flex items-center pt-20 sm:pt-24 pb-12 sm:pb-16 overflow-hidden">
            {/* Background Image with Cinematic Dark Gradient (Exactly like Image 2) */}
            <Image
              src="/images/experience/dock.jpg"
              alt="Deepwater berth, shipping containers and cargo vessels"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center filter brightness-[0.4]"
            />
            <div className="absolute inset-0 bg-black/55 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090A0B] via-transparent to-black/40 pointer-events-none" />

            <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-8 w-full text-center">
              <div className="max-w-4xl mx-auto text-center">
                {/* Back Link */}
                <div className="gr-fade-up mb-3 sm:mb-4 flex justify-center">
                  <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-zinc-400 hover:text-[#F26A21] transition-colors"
                  >
                    <ArrowRight className="w-3.5 h-3.5 rotate-180 text-[#F26A21]" />
                    <span>Return to Central Operational Desk</span>
                  </Link>
                </div>

                <div className="gr-fade-up text-[10px] sm:text-xs uppercase tracking-wider text-[#F26A21] font-semibold mb-2">
                  SCRAP METAL · RECYCLING · GLOBAL MARITIME TRADE
                </div>

                <h1 className="gr-fade-up text-2xl xs:text-3xl sm:text-5xl lg:text-6xl font-medium uppercase tracking-tight text-white leading-tight mb-2.5 sm:mb-3">
                  TURNING INDUSTRIAL WASTE <br />
                  <span className="text-[#F26A21]">INTO A SUSTAINABLE TOMORROW.</span>
                </h1>

                <p className="gr-fade-up text-xs sm:text-sm md:text-base text-zinc-300 font-normal leading-relaxed mb-5 sm:mb-6 max-w-xl mx-auto">
                  We recycle, process, and trade ferrous and non-ferrous scrap across global maritime trade routes for modern induction and electric arc furnaces worldwide.
                </p>

                <div className="gr-fade-up flex flex-col xs:flex-row flex-wrap items-stretch xs:items-center justify-center gap-2.5 sm:gap-3">
                  <button
                    onClick={() => scrollToSection("services")}
                    className="w-full xs:w-auto px-6 py-2.5 rounded-lg bg-[#F26A21] text-black font-semibold text-xs uppercase tracking-wider hover:bg-white hover:text-black transition-all shadow-md shadow-[#F26A21]/30 inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>EXPLORE OUR SERVICES</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <Link
                    href="/contact"
                    className="w-full xs:w-auto px-6 py-2.5 rounded-lg bg-[#15171C]/90 hover:bg-[#1E232B] border border-white/15 text-white text-xs font-semibold uppercase tracking-wider transition-all inline-flex items-center justify-center"
                  >
                    <span>CONTACT US</span>
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================= */}
          {/* 2. OUR GLOBAL REACH (CLEAN 2-COLUMN, NO CRUDE MAP)        */}
          {/* ========================================================= */}
          <section id="network" className="py-10 sm:py-16 bg-[#0B0D12] border-t border-b border-white/10 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-8">
              {/* Left Heading + Right 3 Metrics (Clean, Left-Aligned) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-end">
                <div className="lg:col-span-7">
                  <div className="text-[10px] uppercase tracking-wider text-[#F26A21] font-semibold mb-1">
                    OUR GLOBAL REACH
                  </div>
                  <h2 className="text-xl xs:text-2xl sm:text-3xl lg:text-4xl font-medium uppercase tracking-tight text-white leading-tight">
                    A STRONG NETWORK. <span className="text-[#F26A21]">BUILT ON TRUST.</span>
                  </h2>
                  <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed max-w-lg">
                    We connect global markets with reliable metal supply, ensuring quality, consistency, and long-term industrial partnerships.
                  </p>
                </div>

                {/* Right 3 Metric Badges */}
                <div className="lg:col-span-5 grid grid-cols-3 gap-1.5 sm:gap-2.5">
                  <div className="p-2 sm:p-3.5 rounded-xl bg-[#12161E] border border-white/15 text-center shadow-md">
                    <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F26A21] mx-auto mb-1" />
                    <div className="text-base sm:text-xl font-bold text-white">25+</div>
                    <div className="text-[9px] sm:text-[10px] text-zinc-400 uppercase mt-0.5 truncate">Countries</div>
                  </div>
                  <div className="p-2 sm:p-3.5 rounded-xl bg-[#12161E] border border-white/15 text-center shadow-md">
                    <Building2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F26A21] mx-auto mb-1" />
                    <div className="text-base sm:text-xl font-bold text-white">50+</div>
                    <div className="text-[9px] sm:text-[10px] text-zinc-400 uppercase mt-0.5 truncate">Partners</div>
                  </div>
                  <div className="p-2 sm:p-3.5 rounded-xl bg-[#12161E] border border-white/15 text-center shadow-md">
                    <Scale className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 mx-auto mb-1" />
                    <div className="text-base sm:text-xl font-bold text-white">1M+</div>
                    <div className="text-[9px] sm:text-[10px] text-zinc-400 uppercase mt-0.5 truncate">Tons</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================= */}
          {/* 3. OUR SERVICES (GLOBAL TRADING & SUPPLY CHAIN SOLUTIONS)  */}
          {/* ========================================================= */}
          <section id="services" className="py-10 sm:py-16 bg-[#090A0B]">
            <div className="max-w-7xl mx-auto px-4 sm:px-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-[#F26A21] font-semibold mb-1">
                    OUR SERVICES
                  </div>
                  <h2 className="text-xl xs:text-2xl sm:text-3xl font-medium uppercase tracking-tight text-white leading-tight">
                    GLOBAL TRADING &amp; <span className="text-[#F26A21]">SUPPLY CHAIN SOLUTIONS.</span>
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed max-w-lg">
                    We handle the entire process — from sourcing and processing to logistics and quayside delivery — with efficiency and transparency.
                  </p>
                </div>

                <Link
                  href="/#commodities"
                  className="w-full sm:w-auto px-4 py-2 rounded-lg bg-white/[0.05] hover:bg-white/10 border border-white/15 text-xs text-white font-medium uppercase tracking-wider transition-all inline-flex items-center justify-center gap-1.5 shrink-0"
                >
                  <span>Explore All Services</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* 6 Clean Service Cards (3x2 Grid) */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
                {SERVICES.map((srv) => (
                  <div
                    key={srv.id}
                    className="p-4 sm:p-5 rounded-xl bg-[#11141A] border border-white/10 hover:border-[#F26A21]/50 transition-all duration-300 flex flex-col justify-between group shadow-sm hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] font-semibold text-[#F26A21] px-2 py-0.5 rounded bg-[#F26A21]/10 border border-[#F26A21]/20">
                          {srv.badge}
                        </span>
                        <div className="w-2 h-2 rounded-full bg-emerald-400" />
                      </div>

                      <h3 className="text-base sm:text-lg font-bold text-white mb-2 group-hover:text-[#F26A21] transition-colors">
                        {srv.title}
                      </h3>
                      <p className="text-xs text-zinc-300 font-normal leading-relaxed mb-4">
                        {srv.description}
                      </p>
                    </div>

                    <Link
                      href={srv.link}
                      className="text-xs font-semibold text-[#F26A21] hover:text-white transition-colors inline-flex items-center gap-1.5 pt-3 border-t border-white/10"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ========================================================= */}
          {/* 4. OUR OPERATIONS (MOVING METAL. CONNECTING MARKETS.)       */}
          {/* ========================================================= */}
          <section className="py-10 sm:py-16 bg-[#0D1016] border-t border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-center">
                {/* Left Big Scrapyard Photo */}
                <div className="lg:col-span-7">
                  <div className="relative w-full h-[200px] xs:h-[260px] sm:h-[320px] rounded-2xl overflow-hidden border border-white/15 shadow-xl group">
                    <Image
                      src="/images/scrap-yard.jpg"
                      alt="Excavator claw operating in scrap yard"
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-[0.9]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
                      <div className="flex items-center gap-2 bg-black/80 backdrop-blur-md px-2.5 sm:px-3 py-1 rounded-lg border border-white/15">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                        <span className="font-semibold text-[11px] sm:text-xs">Deepwater Facility</span>
                      </div>
                      <span className="font-mono text-[10px] sm:text-[11px] text-zinc-300 hidden xs:inline">24/7 Operations</span>
                    </div>
                  </div>
                </div>

                {/* Right Dark Card */}
                <div className="lg:col-span-5 p-4 sm:p-7 rounded-2xl bg-[#11141A] border border-white/15 shadow-xl flex flex-col justify-between">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-[#F26A21] font-semibold mb-1">
                      OUR OPERATIONS
                    </div>
                    <h2 className="text-lg sm:text-2xl font-bold uppercase tracking-tight text-white mb-2 leading-tight">
                      MOVING METAL. <br />
                      <span className="text-[#F26A21]">CONNECTING MARKETS.</span>
                    </h2>
                    <p className="text-xs text-zinc-300 leading-relaxed font-normal mb-4 sm:mb-5">
                      From scrap yards to global ports, our operations are built for efficiency, strict safety, and sustainable metal circularity.
                    </p>

                    <div className="space-y-2 text-xs text-zinc-200 mb-5 sm:mb-6">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Modern quayside processing facilities</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Advanced multi-stage sorting &amp; chemical assay</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Trusted global breakbulk maritime charter network</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => scrollToSection("process")}
                    className="w-full py-2.5 px-4 rounded-lg bg-[#F26A21] text-black text-xs font-semibold uppercase tracking-wider hover:bg-white hover:text-black transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                  >
                    <span>Our Operations</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================= */}
          {/* 5. OUR PROCESS (ENGINEERED FOR HEAVY OPERATIONS.)          */}
          {/* ========================================================= */}
          <section id="process" className="py-10 sm:py-16 bg-[#090A0B]">
            <div className="max-w-7xl mx-auto px-4 sm:px-8">
              <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
                <div className="text-[10px] uppercase tracking-wider text-[#F26A21] font-semibold mb-1">
                  OUR PROCESS
                </div>
                <h2 className="text-xl xs:text-2xl sm:text-3xl font-medium uppercase tracking-tight text-white leading-tight">
                  ENGINEERED FOR <span className="text-[#F26A21]">HEAVY OPERATIONS.</span>
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-zinc-400 font-normal">
                  From collection to global delivery, our process ensures maximum value and minimal environmental impact.
                </p>
              </div>

              {/* 4 Process Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
                {PROCESS_STEPS.map((step) => (
                  <div
                    key={step.step}
                    className="rounded-xl overflow-hidden bg-[#11141A] border border-white/10 hover:border-[#F26A21]/50 transition-all duration-300 flex flex-col group shadow-sm"
                  >
                    <div className="relative h-36 sm:h-40 w-full overflow-hidden">
                      <Image
                        src={step.image}
                        alt={step.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-[0.9]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#11141A] via-transparent to-transparent pointer-events-none" />
                      <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-black/80 border border-white/15 text-[10px] font-bold text-[#F26A21]">
                        STEP {step.step}
                      </div>
                    </div>

                    <div className="p-3.5 sm:p-4 flex flex-col justify-between flex-grow">
                      <div>
                        <h3 className="text-sm font-bold text-white mb-1.5 group-hover:text-[#F26A21] transition-colors">
                          {step.title}
                        </h3>
                        <p className="text-xs text-zinc-300 font-normal leading-relaxed mb-3">
                          {step.description}
                        </p>
                      </div>

                      <div className="text-[10px] font-semibold text-emerald-400 pt-2 border-t border-white/10 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        <span>{step.highlight}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ========================================================= */}
          {/* 6. FROM REGIONAL YARDS TO OCEAN-GOING FLEET               */}
          {/* ========================================================= */}
          <section id="presence" className="py-10 sm:py-16 bg-[#0D1016] border-t border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
                {/* Left Stats Block */}
                <div className="lg:col-span-5">
                  <div className="text-[10px] uppercase tracking-wider text-[#F26A21] font-semibold mb-1">
                    OUR PRESENCE
                  </div>
                  <h2 className="text-xl xs:text-2xl sm:text-3xl font-medium uppercase tracking-tight text-white mb-2 leading-tight">
                    FROM REGIONAL YARDS TO <br />
                    <span className="text-[#F26A21]">OCEAN-GOING FLEET.</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed mb-5 sm:mb-6">
                    Our operations span across key regions, connecting coastal resources to primary melt industries worldwide.
                  </p>

                  {/* 3 Metric Boxes */}
                  <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5 p-2.5 sm:p-3 rounded-xl bg-[#11141A] border border-white/10 mb-4 text-center">
                    <div>
                      <div className="text-sm sm:text-base lg:text-lg font-bold text-[#F26A21]">4,000 MT+</div>
                      <div className="text-[9px] text-zinc-400 uppercase mt-0.5 truncate">Daily Load</div>
                    </div>
                    <div>
                      <div className="text-sm sm:text-base lg:text-lg font-bold text-white">35,000 MT</div>
                      <div className="text-[9px] text-zinc-400 uppercase mt-0.5 truncate">Capacity</div>
                    </div>
                    <div>
                      <div className="text-sm sm:text-base lg:text-lg font-bold text-emerald-400">24/7</div>
                      <div className="text-[9px] text-zinc-400 uppercase mt-0.5 truncate">Operations</div>
                    </div>
                  </div>
                </div>

                {/* Right Regional Map Route Illustration */}
                <div className="lg:col-span-7 p-3 sm:p-5 rounded-2xl bg-[#11141A] border border-white/15 overflow-hidden">
                  <div className="relative h-44 sm:h-56 md:h-64 w-full flex items-center justify-center">
                    <svg viewBox="0 0 800 360" className="w-full h-full opacity-70">
                      {/* Connection Curves */}
                      <path d="M140,120 Q320,60 480,140" fill="none" stroke="#F26A21" strokeWidth="2" strokeDasharray="3 3" />
                      <path d="M480,140 Q580,180 660,190" fill="none" stroke="#F26A21" strokeWidth="2" strokeDasharray="3 3" />
                      <path d="M380,100 Q430,120 480,140" fill="none" stroke="#10B981" strokeWidth="2" strokeDasharray="3 3" />
                      <path d="M480,140 Q520,240 500,280" fill="none" stroke="#10B981" strokeWidth="2" strokeDasharray="3 3" />

                      {/* Region Tags */}
                      <circle cx="140" cy="120" r="5" fill="#F26A21" />
                      <text x="90" y="105" fill="#FFFFFF" fontSize="12" fontWeight="600">North America</text>

                      <circle cx="380" cy="100" r="5" fill="#10B981" />
                      <text x="360" y="85" fill="#FFFFFF" fontSize="12" fontWeight="600">Europe</text>

                      <circle cx="480" cy="140" r="7" fill="#F26A21" />
                      <circle cx="480" cy="140" r="14" fill="#F26A21" opacity="0.3" className="animate-ping" />
                      <text x="460" y="125" fill="#F26A21" fontSize="13" fontWeight="bold">Middle East</text>

                      <circle cx="660" cy="190" r="6" fill="#F26A21" />
                      <text x="670" y="195" fill="#FFFFFF" fontSize="12" fontWeight="600">Asia</text>

                      <circle cx="500" cy="280" r="5" fill="#10B981" />
                      <text x="510" y="295" fill="#FFFFFF" fontSize="12" fontWeight="600">Africa</text>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================= */}
          {/* 7. LOCAL EXPERTISE. GLOBAL CONNECTIONS.                   */}
          {/* ========================================================= */}
          <section className="py-10 sm:py-16 bg-[#090A0B]">
            <div className="max-w-7xl mx-auto px-4 sm:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
                {/* Left Description & 4 Pillars */}
                <div className="lg:col-span-7">
                  <h2 className="text-xl xs:text-2xl sm:text-3xl font-medium uppercase tracking-tight text-white mb-2 leading-tight">
                    LOCAL EXPERTISE. <span className="text-[#F26A21]">GLOBAL CONNECTIONS.</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed mb-5 sm:mb-6 max-w-lg">
                    Our presence in key trading capitals allows us to serve clients worldwide with rapid speed, verified assays, and contractual dependability.
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
                    <div className="p-2.5 sm:p-3 rounded-xl bg-[#11141A] border border-white/10 text-center">
                      <ShieldCheck className="w-4 h-4 text-[#F26A21] mx-auto mb-1" />
                      <div className="text-[11px] sm:text-xs font-semibold text-white">Transparent Trade</div>
                    </div>
                    <div className="p-2.5 sm:p-3 rounded-xl bg-[#11141A] border border-white/10 text-center">
                      <Ship className="w-4 h-4 text-[#F26A21] mx-auto mb-1" />
                      <div className="text-[11px] sm:text-xs font-semibold text-white">Reliable Supply</div>
                    </div>
                    <div className="p-2.5 sm:p-3 rounded-xl bg-[#11141A] border border-white/10 text-center">
                      <TrendingUp className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
                      <div className="text-[11px] sm:text-xs font-semibold text-white">Sustainable Growth</div>
                    </div>
                    <div className="p-2.5 sm:p-3 rounded-xl bg-[#11141A] border border-white/10 text-center">
                      <Building2 className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
                      <div className="text-[11px] sm:text-xs font-semibold text-white">Long-Term Contracts</div>
                    </div>
                  </div>
                </div>

                {/* Right Interactive Desk Switcher */}
                <div className="lg:col-span-5 p-4 sm:p-5 rounded-2xl bg-[#11141A] border border-white/15 shadow-xl">
                  <div className="text-[10px] uppercase tracking-wider text-[#F26A21] font-semibold mb-2.5">
                    OUR PHYSICAL PRESENCE
                  </div>

                  {/* Buttons */}
                  <div className="flex flex-wrap gap-1.5 mb-3.5">
                    {REGIONAL_DESKS.map((d) => (
                      <button
                        key={d.id}
                        onClick={() => setActiveDeskId(d.id)}
                        className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium transition-all cursor-pointer ${
                          activeDeskId === d.id
                            ? "bg-[#F26A21] text-black font-semibold shadow-sm"
                            : "bg-white/[0.04] text-zinc-300 hover:text-white border border-white/10"
                        }`}
                      >
                        {d.country}
                      </button>
                    ))}
                  </div>

                  {/* Desk Details Card */}
                  <div className="p-3.5 sm:p-4 rounded-xl bg-black/60 border border-white/10 space-y-2.5">
                    <div className="flex items-center justify-between pb-2 border-b border-white/10">
                      <span className="text-xs sm:text-sm font-bold text-white">{activeDesk.city}</span>
                      <span className="text-[9px] sm:text-[10px] text-emerald-400 font-mono">{activeDesk.coords}</span>
                    </div>

                    <p className="text-xs text-zinc-300 leading-relaxed font-normal">
                      {activeDesk.role}
                    </p>

                    <div className="relative h-28 w-full rounded-lg overflow-hidden border border-white/10">
                      <Image
                        src={activeDesk.vesselImg}
                        alt={activeDesk.city}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                      <div className="absolute bottom-2 left-2 text-[10px] text-zinc-300 font-medium">
                        {activeDesk.cargo}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================= */}
          {/* 8. OUR PRODUCTS (CERTIFIED METALS. TRUSTED WORLDWIDE.)     */}
          {/* ========================================================= */}
          <section className="py-10 sm:py-16 bg-[#0D1016] border-t border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-8">
              <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
                <div className="text-[10px] uppercase tracking-wider text-[#F26A21] font-semibold mb-1">
                  OUR PRODUCTS
                </div>
                <h2 className="text-xl xs:text-2xl sm:text-3xl font-medium uppercase tracking-tight text-white leading-tight">
                  CERTIFIED METALS. <span className="text-[#F26A21]">TRUSTED WORLDWIDE.</span>
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-zinc-400 font-normal">
                  We supply high-grade recycled metals meeting strict international ISRI specifications.
                </p>
              </div>

              {/* 4 Product Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
                {PRODUCTS.map((prod) => (
                  <div
                    key={prod.id}
                    className="rounded-xl overflow-hidden bg-[#11141A] border border-white/10 hover:border-[#F26A21]/50 transition-all duration-300 flex flex-col group shadow-sm"
                  >
                    <div className="relative h-36 w-full overflow-hidden">
                      <Image
                        src={prod.image}
                        alt={prod.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-[0.9]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#11141A] via-transparent to-transparent pointer-events-none" />
                      <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-black/80 border border-white/15 text-[10px] font-semibold text-[#F26A21]">
                        {prod.spec}
                      </div>
                    </div>

                    <div className="p-3.5 sm:p-4 flex flex-col justify-between flex-grow">
                      <div>
                        <h3 className="text-sm font-bold text-white mb-0.5 group-hover:text-[#F26A21] transition-colors">
                          {prod.title}
                        </h3>
                        <div className="text-[10px] text-zinc-400 mb-2 font-medium">
                          {prod.sector}
                        </div>
                        <p className="text-xs text-zinc-300 font-normal leading-relaxed mb-3">
                          {prod.description}
                        </p>
                      </div>

                      <Link
                        href="/contact"
                        className="text-xs font-semibold text-[#F26A21] hover:text-white transition-colors inline-flex items-center justify-between pt-2 border-t border-white/10"
                      >
                        <span>Inquire Spec</span>
                        <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ========================================================= */}
          {/* 9. LET'S BUILD A SUSTAINABLE FUTURE (CLOSING CTA BANNER)   */}
          {/* ========================================================= */}
          <section className="relative py-12 sm:py-20 overflow-hidden">
            <Image
              src="/images/experience/dock.jpg"
              alt="Panoramic deepwater berth and cargo cranes"
              fill
              className="object-cover object-center filter brightness-[0.35]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent pointer-events-none" />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
              <div className="max-w-2xl">
                <div className="text-[10px] uppercase tracking-wider text-[#F26A21] font-semibold mb-1">
                  COMMERCIAL ENGAGEMENT
                </div>
                <h2 className="text-xl xs:text-2xl sm:text-4xl font-medium uppercase tracking-tight text-white leading-tight mb-2">
                  LET&apos;S BUILD A <span className="text-[#F26A21]">CLEANER TOMORROW.</span>
                </h2>
                <p className="text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed mb-5 sm:mb-6">
                  Partner with SATYAM Metals for long-term scrap off-take agreements, spot Handysize vessel allocations, and reliable circular metal solutions.
                </p>

                <div className="flex flex-col xs:flex-row flex-wrap items-stretch xs:items-center gap-2.5 sm:gap-3">
                  <Link
                    href="/contact"
                    className="w-full xs:w-auto px-6 py-2.5 rounded-lg bg-[#F26A21] text-black font-semibold text-xs uppercase tracking-wider hover:bg-white hover:text-black transition-all shadow-md shadow-[#F26A21]/30 inline-flex items-center justify-center gap-2"
                  >
                    <span>Get a Quote</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/contact"
                    className="w-full xs:w-auto px-6 py-2.5 rounded-lg bg-white/[0.08] hover:bg-white/15 border border-white/20 text-white text-xs font-semibold uppercase tracking-wider transition-all inline-flex items-center justify-center"
                  >
                    <span>Contact Us</span>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </main>

        <SatyamFooter />
      </div>
    </SmoothScroll>
  );
}
