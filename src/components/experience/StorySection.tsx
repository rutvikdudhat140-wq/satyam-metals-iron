"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ShieldCheck,
  Leaf,
  Handshake,
  ArrowRight,
  Play,
  X,
  MapPin,
  Volume2,
  VolumeX,
  Sparkles,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollAnimatedHeading, ScrollAnimatedText } from "@/components/ui/scroll-animated-text";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const STATS = [
  { value: 20, suffix: "+", label: "COUNTRIES", sub: "GLOBAL REACH" },
  { value: 500, suffix: "K+", label: "TONS", sub: "TRADING VOLUME" },
  { value: 100, suffix: "+", label: "INDUSTRY PARTNERS", sub: "WORLDWIDE" },
  { value: 15, suffix: "+", label: "YEARS", sub: "OF EXPERIENCE" },
];

export function StorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const visualColRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [isVideoMuted, setIsVideoMuted] = useState(false);
  const modalVideoRef = useRef<HTMLVideoElement>(null);

  // Parallax 3D tilt tracking for cards on mouse move
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!visualColRef.current) return;
      const rect = visualColRef.current.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        setMousePos({ x, y });
      } else {
        setMousePos({ x: 0, y: 0 });
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // GSAP ScrollTrigger Entrance Animations
  useEffect(() => {
    if (typeof window === "undefined") return;

    let ctx: gsap.Context | undefined;

    // Wait for refs to be populated
    const frameId = requestAnimationFrame(() => {
      if (!sectionRef.current) return;

      const sectionEl = sectionRef.current;
      const visualEl = visualColRef.current;
      const statsEl = statsRef.current;

      ctx = gsap.context(() => {
        // 1. Right Visual Showcase Cards Floating entrance
        gsap.fromTo(
          ".story-card-center",
          { scale: 0.92, y: 50, opacity: 0 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionEl,
              start: "top 70%",
            },
          }
        );

        gsap.fromTo(
          ".story-card-floating",
          { y: 40, opacity: 0, scale: 0.94 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.1,
            stagger: 0.18,
            ease: "back.out(1.2)",
            scrollTrigger: {
              trigger: sectionEl,
              start: "top 65%",
            },
          }
        );

        // 2. Stats row counters
        if (statsEl) {
          gsap.fromTo(
            ".stat-counter",
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: statsEl,
                start: "top 90%",
              },
            }
          );
        }

        // 3. Scroll-driven layered parallax depth
        if (visualEl) {
          gsap.to(visualEl, {
            yPercent: -10,
            ease: "none",
            scrollTrigger: {
              trigger: sectionEl,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      }, sectionEl);

    });

    return () => {
      cancelAnimationFrame(frameId);
      ctx?.revert();
    };
  }, []);

  // Scroll animations for left column pillars & buttons
  useEffect(() => {
    const leftCol = leftColRef.current;
    if (typeof window === "undefined" || !leftCol) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ctx: gsap.Context | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        ctx = gsap.context(() => {
          const pillars = leftCol.querySelectorAll(".story-value-pillar");
          const actions = leftCol.querySelectorAll(".story-actions > *");

          if (pillars.length > 0) {
            gsap.fromTo(
              pillars,
              { y: 30, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.7,
                stagger: 0.12,
                ease: "power3.out",
              }
            );
          }

          if (actions.length > 0) {
            gsap.fromTo(
              actions,
              { y: 20, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.6,
                stagger: 0.1,
                delay: 0.35,
                ease: "power2.out",
              }
            );
          }
        }, leftCol);

        observer.disconnect();
      },
      { threshold: 0.15 }
    );

    observer.observe(leftCol);
    return () => {
      observer.disconnect();
      ctx?.revert();
    };
  }, []);

  // Keyboard escape listener to close video modal
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && videoModalOpen) setVideoModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [videoModalOpen]);

  const toggleModalMute = () => {
    if (!modalVideoRef.current) return;
    const next = !isVideoMuted;
    modalVideoRef.current.muted = next;
    setIsVideoMuted(next);
  };

  return (
    <section
      ref={sectionRef}
      id="story"
      className="relative z-20 w-full bg-[#fbfbf9] text-[#0d0e11] overflow-hidden select-none border-t border-b border-zinc-200/80"
    >
      {/* Subtle blueprint grid overlay & soft warm ambient lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_65%_-10%,rgba(216,117,50,0.08),transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_10%_100%,rgba(216,117,50,0.04),transparent_60%)] pointer-events-none" />
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-12 pt-20 pb-16 lg:pt-28 lg:pb-20 relative z-10">
        {/* Main 2-Column Split: Left Copy & Right Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* ========================================================= */}
          {/* LEFT COLUMN: BRAND STORY & VALUES & ACTIONS               */}
          {/* ========================================================= */}
          <div ref={leftColRef} className="lg:col-span-6 flex flex-col justify-center">
            {/* 1. Section Eyebrow Tag */}
            <ScrollAnimatedText
              tag="div"
              type="lines"
              className="inline-flex items-center gap-3 mb-6"
              trigger="#story"
              start="top 75%"
              stagger={0.12}
              duration={0.9}
              ease="power3.out"
              once
            >
              <span className="font-mono text-xs sm:text-sm font-bold text-[#d87532] tracking-wider">
                01
              </span>
              <span className="font-mono text-xs sm:text-[13px] font-semibold text-zinc-500 uppercase tracking-[0.16em]">
                THE SATYAM STORY
              </span>
              <span className="h-px w-14 bg-zinc-300" />
            </ScrollAnimatedText>

            {/* 2. Monumental Headline */}
            <ScrollAnimatedHeading
              tag="h2"
              type="lines"
              className="font-sans text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-medium tracking-tight leading-[0.98] text-zinc-950 uppercase"
              trigger="#story"
              start="top 75%"
              stagger={0.12}
              duration={0.9}
              ease="power3.out"
              once
            >
              <div>TRUST BUILT</div>
              <div className="mt-1">THROUGH</div>
              <div className="mt-1 text-[#d87532]">METAL.</div>
            </ScrollAnimatedHeading>

{/* 3. Global Locations Subtitle */}
            <ScrollAnimatedText
              tag="div"
              type="lines"
              className="mt-5 font-mono text-[11px] sm:text-xs text-zinc-400 font-medium tracking-[0.22em] uppercase"
              trigger="#story"
              start="top 75%"
              stagger={0.12}
              duration={0.9}
              delay={0.1}
              ease="power3.out"
              once
            >
              DUBAI · FLORIDA · CENTRAL & SOUTH AMERICA · EUROPE · ASIA
            </ScrollAnimatedText>

            {/* 4. Brand Paragraph Narrative */}
            <ScrollAnimatedText
              tag="p"
              type="lines"
              className="mt-6 text-zinc-600 text-base sm:text-[17px] leading-relaxed max-w-xl font-normal"
              trigger="#story"
              start="top 75%"
              stagger={0.12}
              duration={0.9}
              delay={0.2}
              ease="power3.out"
              once
            >
              SATYAM Scrap & Metal Waste Trading LLC is a leading scrap and metal waste
              trader in the Middle East, based in the UAE. We trade ferrous and non-ferrous scrap,
              ferro-alloys, base metals and minor metals worldwide — to steel mills and foundries,
              sourced from major recycling companies and industries.
            </ScrollAnimatedText>

            {/* 5. Three Key Value Pillars (Responsive Cards) */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              {/* Pillar 1 */}
              <div className="group story-value-pillar flex flex-row sm:flex-col items-center sm:items-start gap-3 sm:gap-0 justify-start rounded-xl border border-zinc-200/80 bg-white p-3.5 sm:p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#d87532]/40 hover:shadow-[0_12px_28px_rgba(216,117,50,0.1)]">
                <div className="size-9 sm:size-10 shrink-0 rounded-lg sm:rounded-xl border border-orange-200/60 bg-orange-50 flex items-center justify-center text-[#d87532] transition-transform duration-300 group-hover:scale-105 sm:mb-3">
                  <ShieldCheck className="size-5" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-sans text-xs sm:text-sm font-medium leading-snug tracking-[-0.01em] text-zinc-900">
                    Responsible Trading
                  </h4>
                  <p className="mt-0.5 sm:mt-1 text-[11px] sm:text-xs leading-relaxed text-zinc-500">
                    Adhering to stringent global norms.
                  </p>
                </div>
              </div>

              {/* Pillar 2 */}
              <div className="group story-value-pillar flex flex-row sm:flex-col items-center sm:items-start gap-3 sm:gap-0 justify-start rounded-xl border border-zinc-200/80 bg-white p-3.5 sm:p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#d87532]/40 hover:shadow-[0_12px_28px_rgba(216,117,50,0.1)]">
                <div className="size-9 sm:size-10 shrink-0 rounded-lg sm:rounded-xl border border-orange-200/60 bg-orange-50 flex items-center justify-center text-[#d87532] transition-transform duration-300 group-hover:scale-105 sm:mb-3">
                  <Leaf className="size-5" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-sans text-xs sm:text-sm font-medium leading-snug tracking-[-0.01em] text-zinc-900">
                    Sustainable Supply
                  </h4>
                  <p className="mt-0.5 sm:mt-1 text-[11px] sm:text-xs leading-relaxed text-zinc-500">
                    Supporting a cleaner &amp; greener tomorrow.
                  </p>
                </div>
              </div>

              {/* Pillar 3 */}
              <div className="group story-value-pillar flex flex-row sm:flex-col items-center sm:items-start gap-3 sm:gap-0 justify-start rounded-xl border border-zinc-200/80 bg-white p-3.5 sm:p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#d87532]/40 hover:shadow-[0_12px_28px_rgba(216,117,50,0.1)]">
                <div className="size-9 sm:size-10 shrink-0 rounded-lg sm:rounded-xl border border-orange-200/60 bg-orange-50 flex items-center justify-center text-[#d87532] transition-transform duration-300 group-hover:scale-105 sm:mb-3">
                  <Handshake className="size-5" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-sans text-xs sm:text-sm font-medium leading-snug tracking-[-0.01em] text-zinc-900">
                    Long-Term Partnerships
                  </h4>
                  <p className="mt-0.5 sm:mt-1 text-[11px] sm:text-xs leading-relaxed text-zinc-500">
                    Built on trust, transparency &amp; integrity.
                  </p>
                </div>
              </div>
            </div>

            {/* 6. Action Buttons */}
            <div className="story-actions mt-8 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 w-full sm:w-auto">
              {/* Primary: See Our Global Reach */}
              <a
                href="#network"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 pl-6 pr-2.5 py-3 rounded-full bg-[#d87532] hover:bg-[#c66424] text-white font-mono text-xs sm:text-[13px] font-bold tracking-wider uppercase shadow-xl shadow-[#d87532]/25 hover:shadow-2xl hover:shadow-[#d87532]/35 transition-all duration-300 cursor-pointer text-center"
              >
                <span>SEE OUR GLOBAL REACH</span>
                <div className="size-8 rounded-full bg-white/20 group-hover:bg-white flex items-center justify-center text-white group-hover:text-[#d87532] transition-colors shrink-0">
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </a>

              {/* Secondary: Watch Our Story */}
              <button
                type="button"
                onClick={() => setVideoModalOpen(true)}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 py-2 text-zinc-800 hover:text-[#d87532] font-mono text-xs sm:text-[13px] font-bold tracking-wider uppercase transition-colors cursor-pointer"
              >
                <div className="relative size-10 rounded-full border border-zinc-300 group-hover:border-[#d87532] flex items-center justify-center transition-colors shrink-0">
                  <div className="absolute inset-0 rounded-full bg-[#d87532]/10 scale-0 group-hover:scale-100 transition-transform duration-300" />
                  <Play className="size-4 fill-current text-zinc-800 group-hover:text-[#d87532] transition-colors ml-0.5" />
                </div>
                <div className="flex flex-col text-left leading-none">
                  <span className="text-[10px] text-zinc-400 font-normal">WATCH</span>
                  <span className="mt-0.5">OUR STORY</span>
                </div>
              </button>
            </div>
          </div>

          {/* ========================================================= */}
          {/* RIGHT COLUMN: HIGH-END CARDS & GLOBAL MAP SHOWCASE         */}
          {/* ========================================================= */}
          <div
            ref={visualColRef}
            className="lg:col-span-6 relative w-full min-h-[480px] xs:min-h-[520px] sm:min-h-[640px] flex items-center justify-center pt-4 overflow-hidden lg:overflow-visible"
          >
            {/* A. World Trading Routes Background Map (Top Right) */}
            <div className="absolute -top-6 -right-6 w-[360px] sm:w-[460px] h-[220px] pointer-events-none opacity-85 z-0">
              {/* World Map Silhouette Vector */}
              <svg
                viewBox="0 0 600 320"
                className="w-full h-full text-zinc-300/70"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Subtle land contours */}
                <path
                  d="M120 70 Q 160 50 200 80 T 260 90 T 320 60 T 400 90 T 460 70 T 520 100"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeDasharray="3 4"
                />
                <path
                  d="M130 180 Q 180 150 230 190 T 300 170 T 420 200 T 500 170"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeDasharray="3 4"
                />

                {/* Animated Glowing Curved Trading Flight Routes to UAE Hub */}
                {/* UAE to USA */}
                <path
                  d="M380 135 Q 260 60 160 115"
                  stroke="#d87532"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  className="opacity-75"
                />
                {/* UAE to Europe */}
                <path
                  d="M380 135 Q 350 70 320 65"
                  stroke="#d87532"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  className="opacity-75"
                />
                {/* UAE to Asia */}
                <path
                  d="M380 135 Q 440 110 500 130"
                  stroke="#d87532"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  className="opacity-75"
                />
                {/* UAE to South America */}
                <path
                  d="M380 135 Q 280 200 200 220"
                  stroke="#d87532"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  className="opacity-75"
                />

                {/* UAE Central Hub Pulsing Beacon */}
                <circle cx="380" cy="135" r="4" fill="#d87532" />
                <circle
                  cx="380"
                  cy="135"
                  r="10"
                  stroke="#d87532"
                  strokeWidth="1.2"
                  className="animate-ping opacity-60"
                />
              </svg>

              {/* Map Hub Badges */}
              {/* EUROPE */}
              <div className="absolute top-[8%] right-[44%] px-2.5 py-0.5 rounded-md bg-white/90 border border-zinc-200/80 shadow-sm backdrop-blur-sm">
                <span className="font-mono text-[9px] font-bold tracking-wider text-zinc-700">
                  EUROPE
                </span>
              </div>

              {/* USA */}
              <div className="absolute top-[34%] left-[22%] px-2.5 py-0.5 rounded-md bg-white/90 border border-zinc-200/80 shadow-sm backdrop-blur-sm">
                <span className="font-mono text-[9px] font-bold tracking-wider text-zinc-700">
                  USA
                </span>
              </div>

              {/* ASIA */}
              <div className="absolute top-[36%] right-[12%] px-2.5 py-0.5 rounded-md bg-white/90 border border-zinc-200/80 shadow-sm backdrop-blur-sm">
                <span className="font-mono text-[9px] font-bold tracking-wider text-zinc-700">
                  ASIA
                </span>
              </div>

              {/* SOUTH AMERICA */}
              <div className="absolute bottom-[10%] left-[26%] px-2.5 py-0.5 rounded-md bg-white/90 border border-zinc-200/80 shadow-sm backdrop-blur-sm">
                <span className="font-mono text-[9px] font-bold tracking-wider text-zinc-700">
                  SOUTH AMERICA
                </span>
              </div>
            </div>

            {/* B. Main Large Vessel Card with 3D Parallax */}
            <div
              className="story-card-center relative z-10 w-[260px] xs:w-[290px] sm:w-[350px] md:w-[380px] h-[390px] xs:h-[440px] sm:h-[500px] rounded-[28px] sm:rounded-[36px] overflow-hidden shadow-[0_24px_60px_-15px_rgba(0,0,0,0.25)] border border-black/10 transition-transform duration-300 ease-out"
              style={{
                transform: `translate3d(${mousePos.x * 12}px, ${mousePos.y * 12}px, 0) rotateX(${
                  -mousePos.y * 6
                }deg) rotateY(${mousePos.x * 6}deg)`,
              }}
            >
              <Image
                src="/images/experience/quayside_logistics.jpg"
                alt="UAE Quayside Industrial Metal Shipyard"
                fill
                className="object-cover object-center scale-[1.02] filter contrast-[1.05]"
                sizes="(max-width: 768px) 300px, 420px"
                priority
              />

              {/* Soft gradient overlay for text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/15 pointer-events-none" />

              {/* Floating Pill on Top Left inside Card: UAE Main Trading Hub */}
              <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 z-20 flex items-center gap-2 sm:gap-2.5 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-white/95 backdrop-blur-md shadow-md border border-white/60">
                <div className="size-5 sm:size-6 rounded-full bg-[#d87532] flex items-center justify-center text-white shrink-0">
                  <MapPin className="size-3 sm:size-3.5 fill-current" />
                </div>
                <div className="flex flex-col text-left leading-none pr-1">
                  <span className="font-sans text-[10px] sm:text-[11px] font-medium text-zinc-900 uppercase tracking-tight">
                    UAE
                  </span>
                  <span className="text-[8.5px] sm:text-[9px] font-medium text-zinc-500 mt-0.5">
                    Main Trading Hub
                  </span>
                </div>
              </div>

              {/* Bottom Caption inside Main Card */}
              <div className="absolute bottom-4 sm:bottom-5 inset-x-4 sm:inset-x-5 z-20">
                <div className="font-mono text-[9px] sm:text-[11px] font-bold text-zinc-200 tracking-wider uppercase leading-snug">
                  CONNECTING METALS TO A STRONGER TOMORROW
                </div>
                <div className="mt-1.5 sm:mt-2 h-0.5 w-12 sm:w-16 bg-[#d87532] rounded-full" />
              </div>
            </div>

            {/* C. 3 Overlapping Modern Commodity Showcase Cards */}

            {/* Card 1: FERROUS SCRAP (Overlapping Top Right) */}
            <div
              className="story-card-floating absolute z-20 -top-2 sm:top-2 -right-1 sm:right-2 w-[145px] xs:w-[175px] sm:w-[230px] rounded-xl sm:rounded-2xl overflow-hidden shadow-[0_18px_40px_-10px_rgba(0,0,0,0.35)] border border-white/40 bg-zinc-900 group cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              style={{
                transform: `translate3d(${mousePos.x * -16}px, ${mousePos.y * -16}px, 0)`,
              }}
            >
              <div className="relative h-[85px] xs:h-[105px] sm:h-[135px] w-full overflow-hidden">
                <Image
                  src="/images/experience/pile.jpg"
                  alt="Ferrous Scrap Plates"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="230px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              </div>
              <div className="p-2 sm:p-3 bg-zinc-950/95 backdrop-blur-md flex items-center justify-between border-t border-white/10">
                <span className="font-mono text-[9.5px] sm:text-xs font-bold text-white uppercase tracking-wider truncate">
                  FERROUS SCRAP
                </span>
                <div className="size-5 sm:size-6 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white group-hover:bg-[#d87532] group-hover:border-[#d87532] transition-colors shrink-0">
                  <ArrowRight className="size-2.5 sm:size-3 transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            </div>

            {/* Card 2: BASE METALS (Overlapping Bottom Left) */}
            <div
              className="story-card-floating absolute z-20 -bottom-3 sm:bottom-0 -left-1 sm:left-2 w-[140px] xs:w-[170px] sm:w-[220px] rounded-xl sm:rounded-2xl overflow-hidden shadow-[0_18px_40px_-10px_rgba(0,0,0,0.35)] border border-white/40 bg-zinc-900 group cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              style={{
                transform: `translate3d(${mousePos.x * -20}px, ${mousePos.y * -20}px, 0)`,
              }}
            >
              <div className="relative h-[80px] xs:h-[100px] sm:h-[130px] w-full overflow-hidden">
                <Image
                  src="/images/experience/bars.jpg"
                  alt="Base Metals Steel Bars"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="220px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              </div>
              <div className="p-2 sm:p-3 bg-zinc-950/95 backdrop-blur-md flex items-center justify-between border-t border-white/10">
                <div className="flex flex-col text-left min-w-0">
                  <span className="font-mono text-[9.5px] sm:text-xs font-bold text-white uppercase tracking-wider truncate">
                    BASE METALS
                  </span>
                  <span className="text-[8px] sm:text-[9px] text-zinc-400 font-mono mt-0.5 truncate">
                    Steel &amp; Alloys
                  </span>
                </div>
                <div className="size-5 sm:size-6 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white group-hover:bg-[#d87532] group-hover:border-[#d87532] transition-colors shrink-0 ml-1">
                  <ArrowRight className="size-2.5 sm:size-3 transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            </div>

            {/* Card 3: NON-FERROUS METALS (Overlapping Bottom Right) */}
            <div
              className="story-card-floating absolute z-20 bottom-10 sm:bottom-16 -right-1 sm:-right-4 w-[145px] xs:w-[175px] sm:w-[230px] rounded-xl sm:rounded-2xl overflow-hidden shadow-[0_20px_45px_-10px_rgba(0,0,0,0.4)] border border-white/40 bg-zinc-900 group cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              style={{
                transform: `translate3d(${mousePos.x * -12}px, ${mousePos.y * -12}px, 0)`,
              }}
            >
              <div className="relative h-[85px] xs:h-[105px] sm:h-[135px] w-full overflow-hidden">
                <Image
                  src="/images/experience/alu.jpg"
                  alt="Non-Ferrous Coils and Aluminium"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="230px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              </div>
              <div className="p-2 sm:p-3 bg-zinc-950/95 backdrop-blur-md flex items-center justify-between border-t border-white/10">
                <div className="flex flex-col text-left min-w-0">
                  <span className="font-mono text-[9.5px] sm:text-xs font-bold text-white uppercase tracking-wider truncate">
                    NON-FERROUS
                  </span>
                  <span className="text-[8px] sm:text-[9px] text-zinc-400 font-mono mt-0.5 truncate">
                    Aluminium, Copper
                  </span>
                </div>
                <div className="size-5 sm:size-6 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white group-hover:bg-[#d87532] group-hover:border-[#d87532] transition-colors shrink-0 ml-1">
                  <ArrowRight className="size-2.5 sm:size-3 transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* BOTTOM METRICS BAR & SUSTAINABILITY MOTTO                */}
        {/* ========================================================= */}
        <div
          ref={statsRef}
          className="mt-16 sm:mt-20 pt-10 border-t border-zinc-200/90 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 sm:gap-8 items-center"
        >
          {STATS.map((s, idx) => (
            <div key={idx} className="stat-counter flex flex-col text-left">
              <div className="font-sans text-3xl sm:text-4xl md:text-[42px] font-medium text-zinc-950 tracking-tight leading-none">
                {s.value}
                <span className="text-[#d87532]">{s.suffix}</span>
              </div>
              <div className="mt-2 font-mono text-[11px] sm:text-xs font-medium text-zinc-800 tracking-wider uppercase">
                {s.label}
              </div>
              <div className="text-[10px] sm:text-[11px] font-mono text-zinc-400 uppercase tracking-widest mt-0.5">
                {s.sub}
              </div>
            </div>
          ))}

          {/* Far Right: Sustainability Motto & Concentric Rings */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 flex items-center gap-3.5 pt-4 lg:pt-0 border-t lg:border-t-0 border-zinc-200/80">
            <div className="relative size-12 shrink-0 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-orange-200 animate-spin-slow" />
              <div className="absolute inset-1.5 rounded-full border border-orange-300" />
              <div className="size-3 rounded-full bg-[#d87532]" />
            </div>
            <div className="flex flex-col text-left leading-tight">
              <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-wider">
                A CLEANER TOMORROW
              </span>
              <span className="font-mono text-[11px] font-bold text-zinc-800 uppercase tracking-tight mt-0.5">
                THROUGH RESPONSIBLE METALS
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* INTERACTIVE 4K VIDEO MODAL ("WATCH OUR STORY")             */}
      {/* ========================================================= */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="relative w-full max-w-5xl aspect-video rounded-2xl overflow-hidden bg-black shadow-2xl border border-white/15">
            <video
              ref={modalVideoRef}
              autoPlay
              controls
              playsInline
              className="w-full h-full object-cover"
            >
              <source src="/videos/16679638_3840_2160_24fps.mp4" type="video/mp4" />
            </video>

            {/* Modal Top Floating Bar */}
            <div className="absolute top-4 inset-x-4 flex items-center justify-between z-30 pointer-events-auto">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white font-mono text-xs">
                <Sparkles className="size-3.5 text-[#d87532]" />
                <span>SATYAM METALS · CINEMATIC PROFILE</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleModalMute}
                  className="p-2 rounded-full bg-black/60 border border-white/20 text-white hover:bg-white/20 transition-colors cursor-pointer"
                  title={isVideoMuted ? "Unmute" : "Mute"}
                >
                  {isVideoMuted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => setVideoModalOpen(false)}
                  className="p-2 rounded-full bg-black/60 border border-white/20 text-white hover:bg-[#d87532] transition-colors cursor-pointer"
                  title="Close Modal (Esc)"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
