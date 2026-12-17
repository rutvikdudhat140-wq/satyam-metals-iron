"use client";

import React, { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { S, D } from "@/lib/satyam3DState";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const TrionnHeroScene = dynamic(
  () => import("@/components/experience/TrionnHeroScene").then((mod) => mod.TrionnHeroScene),
  {
    ssr: false,
    loading: () => <div className="absolute inset-0 bg-transparent pointer-events-none" />,
  }
);

const FULL_LINE1 = "METAL HAS";
const FULL_LINE2 = "ANOTHER LIFE.";

export function HeroSection({ onVideoReady }: { onVideoReady?: () => void }) {
  const [isHolding, setIsHolding] = useState(false);
  const [show3D] = useState(false);

  // Typewriter state
  const [line1, setLine1] = useState("");
  const [line2, setLine2] = useState("");
  const [phase, setPhase] = useState<"line1" | "line2" | "done">("line1");

  const videoRef = useRef<HTMLVideoElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const ctaLinksRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);

  // Explicit video autoplay and preloading readiness check
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    vid.defaultMuted = true;
    vid.muted = true;
    vid.playsInline = true;

    const notifyReady = () => {
      onVideoReady?.();
    };

    if (vid.readyState >= 2 || vid.currentTime > 0) {
      notifyReady();
    } else {
      vid.addEventListener("playing", notifyReady, { once: true });
      vid.addEventListener("loadeddata", notifyReady, { once: true });
      vid.addEventListener("canplay", notifyReady, { once: true });
      vid.addEventListener("timeupdate", notifyReady, { once: true });
    }

    vid.play().catch(() => {
      notifyReady();
    });
  }, [onVideoReady]);

  useEffect(() => {
    let idx1 = 0;
    let timer1: NodeJS.Timeout | null = null;
    let timer2: NodeJS.Timeout | null = null;
    let pauseTimer: NodeJS.Timeout | null = null;

    const startDelay = setTimeout(() => {
      timer1 = setInterval(() => {
        if (idx1 < FULL_LINE1.length) {
          idx1++;
          setLine1(FULL_LINE1.slice(0, idx1));
        } else {
          if (timer1) clearInterval(timer1);
          pauseTimer = setTimeout(() => {
            setPhase("line2");
            let idx2 = 0;
            timer2 = setInterval(() => {
              if (idx2 < FULL_LINE2.length) {
                idx2++;
                setLine2(FULL_LINE2.slice(0, idx2));
              } else {
                if (timer2) clearInterval(timer2);
                setPhase("done");
              }
            }, 90);
          }, 350);
        }
      }, 95);
    }, 450);

    return () => {
      clearTimeout(startDelay);
      if (timer1) clearInterval(timer1);
      if (pauseTimer) clearTimeout(pauseTimer);
      if (timer2) clearInterval(timer2);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    if (eyebrowRef.current) {
      tl.fromTo(
        eyebrowRef.current,
        { y: -20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        0.05
      );
    }

    if (headlineRef.current) {
      tl.fromTo(
        headlineRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9 },
        0.15
      );
    }

    if (subheadlineRef.current) {
      tl.fromTo(
        subheadlineRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        0.3
      );
    }

    if (ctaLinksRef.current) {
      tl.fromTo(
        ctaLinksRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        0.45
      );
    }


    // Scroll-driven layered parallax depth
    if (videoRef.current) {
      gsap.to(videoRef.current, {
        yPercent: 18,
        scale: 1.1,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }

    const heroContent = document.getElementById("hero-content");
    if (heroContent) {
      gsap.to(heroContent, {
        yPercent: -20,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }

    gsap.fromTo(
      S,
      { ...D, immediateRender: false },
      {
        explode: 1,
        orbitY: 1.8,
        orbitX: 0.35,
        scale: 1.05,
        amber: 0.9,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      }
    );
  }, []);

  const handleMouseDown = () => setIsHolding(true);
  const handleMouseUp = () => setIsHolding(false);

  return (
    <section
      id="hero"
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onTouchStart={handleMouseDown}
      onTouchEnd={handleMouseUp}
      className="relative z-10 w-full h-screen min-h-screen min-h-[100svh] bg-[#07080a] text-white overflow-hidden select-none flex items-center justify-center cursor-default pt-[64px] sm:pt-[72px]"
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onPlaying={() => onVideoReady?.()}
          onLoadedData={() => onVideoReady?.()}
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01] transition-all duration-700"
        >
          <source src="/videos/16631548_3840_2160_24fps.mp4" type="video/mp4" />
          <source src="/videos/16679638_3840_2160_24fps.mp4" type="video/mp4" />
        </video>

        {/* Soft, light overlays — keeps colors vivid and bright */}
        <div className="absolute inset-0 bg-black/20 pointer-events-none" />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/50 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
      </div>

      {show3D && (
        <div className="absolute inset-0 pointer-events-none z-10 opacity-70 mix-blend-screen">
          <TrionnHeroScene isHolding={isHolding} />
        </div>
      )}

      <div id="hero-content" className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 text-center flex flex-col items-center justify-center my-auto w-full">
        <div
          ref={eyebrowRef}
          className="inline-flex items-center gap-2 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-black/55 border border-white/15 backdrop-blur-md mb-4 sm:mb-6 shadow-lg max-w-[94vw]"
        >
          <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80" />
            <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-emerald-500" />
          </span>
          <span className="font-mono text-[9.5px] sm:text-xs tracking-wider sm:tracking-widest uppercase text-zinc-100 font-medium truncate">
            AUM METALS // SATYAM GROUP • LIVE TRADING DESK
          </span>
        </div>

        <h1
          ref={headlineRef}
          className="text-2xl xs:text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight leading-[1.08] sm:leading-[0.96] text-white uppercase text-center drop-shadow-[0_4px_32px_rgba(0,0,0,0.95)]"
        >
          <div className="tracking-tight">
            {line1}
            {phase === "line1" && (
              <span className="inline-block w-[3px] h-[0.75em] bg-white animate-pulse ml-1 align-baseline" />
            )}
          </div>

          <div className="relative mt-1 sm:mt-2.5 min-h-[1.1em]">
            <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-100 to-[#d87532] tracking-tight">
              {line2}
              {phase !== "line1" && (
                <span className="inline-block w-[3px] h-[0.75em] bg-[#d87532] animate-pulse ml-1 align-baseline" />
              )}
              <span className="absolute -inset-3 blur-3xl opacity-40 bg-[#d87532] -z-10 rounded-full" />
            </span>
          </div>
        </h1>

        <p
          ref={subheadlineRef}
          className="mt-3.5 sm:mt-6 text-[12px] sm:text-base md:text-[17px] text-zinc-100 font-light leading-relaxed max-w-2xl mx-auto drop-shadow-[0_2px_16px_rgba(0,0,0,1)] text-center px-2 sm:px-0"
        >
          Transforming heavy industrial scrap into high-yield secondary raw materials. Supplying global induction furnaces and steel manufacturers with certified ISRI &amp; SGS metallurgical integrity.
        </p>

        <div
          ref={ctaLinksRef}
          className="mt-5 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-4 font-mono text-xs sm:text-sm tracking-wider uppercase mx-auto w-full sm:w-auto px-2 sm:px-0"
        >
          <a
            href="#commodities"
            className="group w-full max-w-[280px] xs:max-w-[320px] sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 sm:px-8 py-3 sm:py-3.5 rounded-xl bg-[#d87532] text-black font-semibold hover:bg-white hover:text-black transition-all duration-300 shadow-lg shadow-[#d87532]/30 active:scale-[0.98] cursor-pointer text-center"
          >
            <span className="text-black group-hover:text-black transition-colors font-semibold">EXPLORE COMMODITIES</span>
            <ArrowRight className="size-4 text-black group-hover:text-black transition-transform group-hover:translate-x-1" />
          </a>

          <a
            href="#contact"
            className="group w-full max-w-[280px] xs:max-w-[320px] sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 sm:px-8 py-3 sm:py-3.5 rounded-xl bg-black/60 border border-white/20 text-white hover:bg-white hover:text-black hover:border-white transition-all duration-300 backdrop-blur-md shadow-lg active:scale-[0.98] cursor-pointer text-center font-semibold"
          >
            <span className="text-white group-hover:text-black transition-colors font-semibold">DIRECT TRADING DESK</span>
            <span className="text-white group-hover:text-black transition-transform group-hover:translate-x-1 font-semibold">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}