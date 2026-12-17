"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollAnimatedHeading } from "@/components/ui/scroll-animated-text";
import {
  Warehouse,
  CircleDollarSign,
  Scale,
  Ship,
  Factory,
  Globe,
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface FoundationPillar {
  id: string;
  code: string;
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  bgColor: string;
}

const FOUNDATIONS: FoundationPillar[] = [
  {
    id: "ferrous",
    code: "01",
    name: "FERROUS SCRAP",
    description: "HMS 1&2, shredded, plate & structural. High-grade feedstock for global steel mills and foundries.",
    icon: Warehouse,
    accentColor: "#d87532",
    bgColor: "bg-orange-50 border-orange-200",
  },
  {
    id: "non-ferrous",
    code: "02",
    name: "NON-FERROUS",
    description: "Aluminium, copper, brass, zinc & lead. Sorted, processed & delivered to specification worldwide.",
    icon: Factory,
    accentColor: "#eab308",
    bgColor: "bg-yellow-50 border-yellow-200",
  },
  {
    id: "minor-metals",
    code: "03",
    name: "MINOR METALS & ALLOYS",
    description: "Nickel, chrome, manganese, molybdenum. Critical alloys for stainless & specialty steel production.",
    icon: Scale,
    accentColor: "#0ea5e9",
    bgColor: "bg-sky-50 border-sky-200",
  },
  {
    id: "ferro-alloys",
    code: "04",
    name: "FERRO-ALLOYS",
    description: "FeSi, FeMn, FeCr, SiMn. Essential additives for steelmaking & foundry applications globally.",
    icon: CircleDollarSign,
    accentColor: "#f97316",
    bgColor: "bg-orange-50 border-orange-200",
  },
  {
    id: "logistics",
    code: "05",
    name: "GLOBAL LOGISTICS",
    description: "Bulk vessels, containers & multimodal solutions. 35,000+ MT per vessel from owned yards.",
    icon: Ship,
    accentColor: "#84cc16",
    bgColor: "bg-lime-50 border-lime-200",
  },
  {
    id: "trading",
    code: "06",
    name: "TRADING NETWORK",
    description: "20+ countries, 100+ partners. Dubai HQ, Florida office — connecting supply to demand seamlessly.",
    icon: Globe,
    accentColor: "#ec4899",
    bgColor: "bg-pink-50 border-pink-200",
  },
];

export function SixFoundationMetallics() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !sectionRef.current) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      const cards = gridRef.current?.querySelectorAll(".foundation-card");
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 40, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 85%",
              end: "top 40%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      const icons = gridRef.current?.querySelectorAll(".foundation-icon");
      if (icons && icons.length > 0) {
        gsap.fromTo(
          icons,
          { scale: 0, rotate: -15 },
          {
            scale: 1,
            rotate: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: "back.out(1.4)",
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      const codes = gridRef.current?.querySelectorAll(".foundation-code");
      if (codes && codes.length > 0) {
        gsap.fromTo(
          codes,
          { x: -20, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.06,
            ease: "power2.out",
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="six-foundation-metallics"
      className="relative w-full bg-[#f6f6f4] text-[#090a0b] py-16 sm:py-24 lg:py-32 select-none border-t border-b border-black/[0.08]"
      aria-label="Six Foundation Metallics"
    >
      <div className="wrap relative z-10 max-w-[1480px] mx-auto px-6 sm:px-10">
        {/* Eyebrow Label */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/[0.04] border border-black/[0.08] font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#d87532] mb-6">
          <span className="size-1.5 rounded-full bg-[#d87532] animate-pulse" />
          <span>07 {"//"} SIX FOUNDATION METALLICS</span>
        </div>

        {/* Section Headline */}
        <ScrollAnimatedHeading
          tag="h2"
          type="lines"
          className="text-3xl sm:text-5xl lg:text-6xl font-medium uppercase tracking-tight text-[#090a0b] leading-[1.02] max-w-4xl"
          trigger="#six-foundation-metallics"
          start="top 85%"
          stagger={0.12}
          duration={1}
          ease="power3.out"
          once
        >
          The six pillars powering
          <br />
          <span className="text-[#d87532]">global metal trade</span>
        </ScrollAnimatedHeading>

        {/* Description */}
        <p className="mt-6 font-mono text-xs sm:text-[13px] text-zinc-600 leading-relaxed font-light max-w-2xl">
          From ferrous scrap to minor metals, logistics to trading networks — six integrated
          foundations that move volume, build trust, and deliver value across the supply chain.
        </p>

        {/* Grid of 6 Foundation Cards */}
        <div
          ref={gridRef}
          className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
          role="list"
          aria-label="Six foundation metallics"
        >
          {FOUNDATIONS.map((pillar) => (
            <article
              key={pillar.id}
              className={`foundation-card group relative rounded-2xl border ${pillar.bgColor} bg-white p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[${pillar.accentColor}]/50 hover:shadow-[0_16px_40px_-10px_rgba(0,0,0,0.1)]`}
              role="listitem"
            >
              {/* Icon Wrapper */}
              <div className={`foundation-icon relative size-12 sm:size-14 shrink-0 rounded-xl bg-[${pillar.accentColor}]/10 border border-[${pillar.accentColor}]/20 flex items-center justify-center mb-4 sm:mb-5 transition-all duration-300 group-hover:scale-105 group-hover:bg-[${pillar.accentColor}]/20 group-hover:border-[${pillar.accentColor}]`}>
                <pillar.icon className={`size-6 sm:size-7 text-[${pillar.accentColor}]`} />
              </div>

              {/* Code & Name */}
              <div className="mb-3">
                <span className={`foundation-code inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-[${pillar.accentColor}]`}>
                  <span>{pillar.code}</span>
                  <span className={`size-px h-4 bg-[${pillar.accentColor}]/40`} />
                </span>
                <h3 className="mt-1.5 font-sans text-lg sm:text-xl font-medium uppercase text-[#090a0b] tracking-tight leading-snug">
                  {pillar.name}
                </h3>
              </div>

              {/* Description */}
              <p className="text-zinc-600 text-sm sm:text-base leading-relaxed font-light">
                {pillar.description}
              </p>

              {/* Bottom Accent Line */}
              <div className={`mt-4 h-px bg-gradient-to-r from-transparent via-[${pillar.accentColor}]/40 to-transparent`} />
            </article>
          ))}
        </div>

        {/* Bottom Summary Bar */}
        <div className="mt-12 sm:mt-16 pt-6 border-t border-black/[0.08] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-6 text-center sm:text-left">
          {FOUNDATIONS.map((pillar) => (
            <div key={pillar.id} className="flex flex-col items-center sm:items-start gap-1">
              <span className={`font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[${pillar.accentColor}]`}>
                {pillar.code}
              </span>
              <span className="font-mono text-[10px] sm:text-[11px] text-zinc-500 uppercase tracking-wider hidden sm:inline">
                {pillar.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}