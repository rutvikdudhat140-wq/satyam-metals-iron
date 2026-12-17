"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  Globe,
  ChevronUp,
  Copy,
  Check,
  CheckCircle2,
} from "lucide-react";

// =========================================================================
// TYPEWRITER ANIMATION HELPERS
// =========================================================================
function TypewriterWord({
  word = "SATYAM",
  speed = 180,
  delay = 300,
}: {
  word?: string;
  speed?: number;
  delay?: number;
}) {
  const [displayText, setDisplayText] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  const startedRef = useRef(false);

  const startTyping = React.useCallback(() => {
    setDisplayText("");
    let i = 0;
    const interval = setInterval(() => {
      if (i <= word.length) {
        setDisplayText(word.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, speed);
  }, [word, speed]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const timer = setTimeout(() => {
            startTyping();
          }, delay);
          return () => clearTimeout(timer);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [startTyping, delay]);

  return (
    <div
      ref={ref}
      onClick={startTyping}
      title="Click to replay typing animation"
      className="inline-flex items-baseline justify-center cursor-pointer select-none group"
    >
      <span
        className="font-sans font-medium tracking-[0.03em] sm:tracking-[0.06em] uppercase text-center leading-none"
        style={{
          fontSize: "clamp(42px, 13vw, 220px)",
          background: "linear-gradient(180deg, #FFFFFF 0%, #D8DBDE 45%, #8B9096 85%, #585C62 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          filter: "drop-shadow(0 2px 20px rgba(0,0,0,0.8))",
        }}
      >
        {displayText || " "}
      </span>
      <span
        className="inline-block w-[4px] sm:w-[8px] md:w-[14px] h-[0.72em] ml-1 sm:ml-2 bg-[#d87532] rounded-sm animate-pulse shadow-[0_0_24px_rgba(216,117,50,0.9)]"
        style={{
          verticalAlign: "baseline",
        }}
      />
    </div>
  );
}

function LoopingTypewriter({
  phrases,
  typeSpeed = 45,
  deleteSpeed = 25,
  pauseTime = 2400,
  className = "",
  cursorColor = "text-[#d87532]",
}: {
  phrases: string[];
  typeSpeed?: number;
  deleteSpeed?: number;
  pauseTime?: number;
  className?: string;
  cursorColor?: string;
}) {
  const [text, setText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex % phrases.length];
    let timer: NodeJS.Timeout;

    if (!isDeleting && text === currentPhrase) {
      timer = setTimeout(() => setIsDeleting(true), pauseTime);
    } else if (isDeleting && text === "") {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((prev) => prev + 1);
      }, 0);
    } else {
      const speed = isDeleting ? deleteSpeed : typeSpeed;
      timer = setTimeout(() => {
        setText((prev) =>
          isDeleting
            ? currentPhrase.substring(0, prev.length - 1)
            : currentPhrase.substring(0, prev.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, phraseIndex, phrases, typeSpeed, deleteSpeed, pauseTime]);

  return (
    <span className={className}>
      <span>{text}</span>
      <span className={`inline-block ml-0.5 animate-pulse font-normal ${cursorColor}`}>
        |
      </span>
    </span>
  );
}

function SingleTypewriter({
  text,
  speed = 35,
  delay = 200,
  className = "",
}: {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
}) {
  const [displayed, setDisplayed] = useState("");
  const ref = useRef<HTMLSpanElement>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !startedRef.current) {
          startedRef.current = true;
          let i = 0;
          const timer = setTimeout(() => {
            const interval = setInterval(() => {
              if (i <= text.length) {
                setDisplayed(text.slice(0, i));
                i++;
              } else {
                clearInterval(interval);
              }
            }, speed);
            return () => clearInterval(interval);
          }, delay);

          return () => clearTimeout(timer);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [text, speed, delay]);

  return (
    <span ref={ref} className={className}>
      {displayed}
    </span>
  );
}

const TOP_TYPING_PHRASES = [
  "GLOBAL SCRAP RECYCLING & CHARTER FLEET",
  "TRANSATLANTIC SECONDARY METALS CORRIDOR",
  "CONNECTING 52 INTERNATIONAL SEAPORTS",
  "HIGH-PURITY SECONDARY RAW MATERIALS",
];

const BOTTOM_TYPING_PHRASES = [
  "SUSTAINABLE SECONDARY METALS",
  "ZERO-DEFAULT CONTRACTUAL INTEGRITY",
  "HIGH-EFFICIENCY INDUCTION FEEDSTOCK",
  "100% AUDITED CHEMICAL ASSAY",
];

export function SatyamFooter() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("contact@satyam-metals.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer id="contact" className="relative w-full bg-[#08090A] text-[#E5E7EB] border-t border-white/[0.08] overflow-hidden select-none">
      {/* Subtle warm industrial glow in top-center */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[70vw] max-w-[1000px] h-[180px] bg-[radial-gradient(ellipse_at_top,rgba(216,117,50,0.12)_0%,transparent_70%)]" />

      {/* ------------------------------------------------------------- */}
      {/* 1. TOP ACTION & ENGAGEMENT BANNER (Trionn Magnetic Style)      */}
      {/* ------------------------------------------------------------- */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-10 py-6 sm:pt-14 sm:pb-12 border-b border-white/[0.08]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-center justify-between">
          {/* Left: Inspiring Industrial CTA (Centered on Mobile) */}
          <div className="lg:col-span-7 flex flex-col items-center sm:items-start text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 sm:gap-2 font-mono text-[9px] sm:text-[11px] text-[#d87532] uppercase tracking-[0.15em] sm:tracking-[0.25em] mb-2 sm:mb-3">
              <span className="size-1.5 sm:size-2 rounded-full bg-[#d87532] animate-pulse" />
              <span>COMMERCIAL TRADING DESK · 24/7 BULK FLOW</span>
            </div>
            <h2 className="text-[clamp(17px,4.8vw,48px)] font-medium uppercase tracking-tight text-white leading-[1.12]">
              <span className="block whitespace-nowrap">MOVING SECONDARY METALS.</span>
              <span className="block whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-r from-[#d87532] via-[#f7931e] to-white">
                AT INDUSTRIAL SCALE.
              </span>
            </h2>
            <p className="mt-2 sm:mt-3 text-zinc-400 text-xs sm:text-base font-light max-w-xl mx-auto sm:mx-0 leading-relaxed">
              Initiate spot cargo or annual charter contracts directly with our global desks in Dubai and Florida.
            </p>
          </div>

          {/* Right: Quick Interactive Actions (Centered on Mobile) */}
          <div className="lg:col-span-5 flex flex-col items-center sm:items-start lg:items-end justify-center gap-2.5 sm:gap-3 w-full">
            {/* Direct Email Action with Copy Button */}
            <div className="flex items-center justify-between sm:justify-start gap-2 p-1.5 pl-3.5 sm:pl-4 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#d87532]/50 transition-colors w-full sm:w-auto max-w-md">
              <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
                <Mail className="size-3.5 sm:size-4 text-[#d87532] shrink-0" />
                <a
                  href="mailto:contact@satyam-metals.com"
                  className="font-mono text-xs sm:text-sm text-white hover:text-[#d87532] transition-colors truncate"
                >
                  contact@satyam-metals.com
                </a>
              </div>
              <button
                onClick={copyEmail}
                title="Copy Email Address"
                className="p-1.5 sm:p-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-all cursor-pointer shrink-0"
              >
                {copied ? <Check className="size-3.5 text-emerald-400" /> : <Copy className="size-3.5" />}
              </button>
            </div>

            {/* Quick Contact Desk Links */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-0 sm:pt-1 font-mono text-[10px] sm:text-[11px] w-full sm:w-auto">
              <a
                href="tel:+97142511181"
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08] text-zinc-300 hover:text-white hover:border-white/20 transition-all cursor-pointer"
              >
                <Phone className="size-3 text-[#d87532]" />
                <span>Dubai: +971 4 2511181</span>
              </a>
              <a
                href="tel:+17868782921"
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08] text-zinc-300 hover:text-white hover:border-white/20 transition-all cursor-pointer"
              >
                <Phone className="size-3 text-[#d87532]" />
                <span>USA: +1 786 878 2921</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 2. MAIN 4-COLUMN ARCHITECTURE GRID                            */}
      {/* ------------------------------------------------------------- */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Col 1: Identity & Credentials (4 cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              {/* SATYAM INTERNATIONAL Ship Emblem */}
              <div className="flex items-center gap-3 mb-4">
                <div className="relative h-12 w-auto shrink-0">
                  <Image
                    src="/images/satyam_international_official.png"
                    alt="SATYAM INTERNATIONAL Logo"
                    width={984}
                    height={1024}
                    className="h-11 w-auto object-contain mix-blend-screen filter brightness-110 contrast-105 drop-shadow-[0_0_12px_rgba(216,117,50,0.3)]"
                  />
                </div>
                <div className="flex flex-col leading-none">
                  <span className="font-sans text-lg font-medium tracking-wider text-white uppercase">
                    Satyam
                  </span>
                  <span className="font-mono text-[9px] font-bold tracking-[0.25em] text-[#d87532] uppercase mt-0.5">
                    International
                  </span>
                </div>
              </div>

              <p className="text-zinc-400 text-xs sm:text-[13px] leading-relaxed font-light mb-6 max-w-sm">
                SATYAM Scrap &amp; Metal Waste Trading LLC — Premier international processor, chartered bulk vessel operator, and secondary metal supplier connecting transatlantic recycling yards to high-efficiency induction furnaces.
              </p>
            </div>

            {/* Certifications and Compliance Pill */}
            <div className="space-y-2 font-mono text-[10px] text-zinc-400">
              <div className="flex items-center gap-2 text-zinc-300">
                <ShieldCheck className="size-3.5 text-[#d87532]" />
                <span>ISRI SPECIFICATION CONFORMING</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-3.5 text-emerald-400" />
                <span>LLOYD&apos;S REGISTERED BULK CARRIERS</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="size-3.5 text-[#d87532]" />
                <span>DUAL PRE-SHIPMENT RADIATION INSPECTION</span>
              </div>
            </div>
          </div>

          {/* Col 2: Navigation Links (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#d87532] mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 font-sans text-xs sm:text-sm text-zinc-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors flex items-center justify-between group">
                  <span>Home</span>
                  <span className="text-zinc-600 group-hover:text-[#d87532] font-mono text-[10px]">01</span>
                </Link>
              </li>
              <li>
                <Link href="/founders" className="hover:text-white transition-colors flex items-center justify-between group">
                  <span>Executive Founders</span>
                  <span className="text-zinc-600 group-hover:text-[#d87532] font-mono text-[10px]">02</span>
                </Link>
              </li>
              <li>
                <Link href="/global_reach" className="hover:text-white transition-colors flex items-center justify-between group">
                  <span>Global Reach</span>
                  <span className="text-zinc-600 group-hover:text-[#d87532] font-mono text-[10px]">03</span>
                </Link>
              </li>
              <li>
                <Link href="/global_reach#vessels" className="hover:text-white transition-colors flex items-center justify-between group">
                  <span>Chartered Fleet</span>
                  <span className="text-zinc-600 group-hover:text-[#d87532] font-mono text-[10px]">04</span>
                </Link>
              </li>
              <li>
                <Link href="/#commodities" className="hover:text-white transition-colors flex items-center justify-between group">
                  <span>Metals Portfolio</span>
                  <span className="text-zinc-600 group-hover:text-[#d87532] font-mono text-[10px]">05</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors flex items-center justify-between group">
                  <span>Commercial Desk</span>
                  <span className="text-zinc-600 group-hover:text-[#d87532] font-mono text-[10px]">06</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Commodities (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#d87532] mb-4">
              Commodities Traded
            </h4>
            <ul className="space-y-2 font-mono text-[11px] text-zinc-400">
              <li className="flex items-center justify-between py-1 border-b border-white/[0.04]">
                <span className="text-zinc-300">HMS 1 &amp; 2 (80:20)</span>
                <span className="text-zinc-500 text-[10px]">Ferrous</span>
              </li>
              <li className="flex items-center justify-between py-1 border-b border-white/[0.04]">
                <span className="text-zinc-300">Shredded Steel 211</span>
                <span className="text-zinc-500 text-[10px]">High Density</span>
              </li>
              <li className="flex items-center justify-between py-1 border-b border-white/[0.04]">
                <span className="text-zinc-300">Millberry Copper</span>
                <span className="text-[#d87532] text-[10px]">99.9% Cu</span>
              </li>
              <li className="flex items-center justify-between py-1 border-b border-white/[0.04]">
                <span className="text-zinc-300">Aluminium Tense / Tabor</span>
                <span className="text-zinc-500 text-[10px]">Foundry</span>
              </li>
              <li className="flex items-center justify-between py-1 border-b border-white/[0.04]">
                <span className="text-zinc-300">Brass Honey / Billets</span>
                <span className="text-zinc-500 text-[10px]">ISRI Spec</span>
              </li>
              <li className="flex items-center justify-between py-1 border-b border-white/[0.04]">
                <span className="text-zinc-300">Stainless 304 &amp; 316</span>
                <span className="text-zinc-500 text-[10px]">Ni/Cr Alloy</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Global Hubs & Locations (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#d87532] mb-4">
              Operational Hubs
            </h4>
            <div className="space-y-4 text-xs font-mono">
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                <div className="flex items-center gap-2 text-white font-bold mb-1">
                  <MapPin className="size-3 text-[#d87532]" />
                  <span>DUBAI · GLOBAL HEADQUARTERS</span>
                </div>
                <p className="text-zinc-400 text-[11px] leading-relaxed">
                  Burjuman Business Tower, 18th Fl, Office #1829, Al Mankhool, Bur Dubai, Dubai, UAE
                </p>
                <div className="mt-1 text-zinc-500 text-[10px]">Tel: +971 4 2511181</div>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                <div className="flex items-center gap-2 text-white font-bold mb-1">
                  <MapPin className="size-3 text-[#d87532]" />
                  <span>USA · COMMERCIAL TRADING DESK</span>
                </div>
                <p className="text-zinc-400 text-[11px] leading-relaxed">
                  8400 NW 36th St, Suite 450, Doral, Florida 33166
                </p>
                <div className="mt-1 text-zinc-500 text-[10px]">Tel: +1 786 878 2921</div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-zinc-400 px-1">
                <span>Discharge Ports:</span>
                <span className="text-zinc-200 font-semibold">Mundra · Kandla (India)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 3. THE GRAND HIGH-CONTRAST SATYAM TYPOGRAPHY (WITH TYPEWRITER) */}
      {/* ------------------------------------------------------------- */}
      <div className="relative z-10 w-full overflow-hidden border-t border-b border-white/[0.08] bg-[#050607] py-6 sm:py-8">
        {/* Subtle grid lines */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(to right, #ffffff 1px, transparent 1px)",
            backgroundSize: "60px 100%",
          }}
        />

        <div className="max-w-[1600px] mx-auto px-4 flex flex-col items-center justify-center">
          {/* Top Wordmark Details Bar with Typewriter */}
          <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-1 sm:gap-0 font-mono text-[9px] sm:text-[11px] text-zinc-500 uppercase tracking-[0.15em] sm:tracking-[0.25em] mb-2 px-2 text-center">
            <SingleTypewriter text="[ EST. 2018 ]" delay={200} />
            <span className="text-[#d87532] font-semibold text-center">
              <LoopingTypewriter
                phrases={TOP_TYPING_PHRASES}
                typeSpeed={40}
                deleteSpeed={25}
                pauseTime={2500}
                cursorColor="text-[#d87532]"
              />
            </span>
            <SingleTypewriter text="[ WORLDWIDE REACH ]" delay={400} />
          </div>

          {/* Solid, Visible, Master Wordmark with Real Typewriter Animation */}
          <div className="w-full text-center py-2 select-none flex items-center justify-center">
            <TypewriterWord word="SATYAM" speed={160} delay={300} />
          </div>

          {/* Bottom Wordmark Details Bar with Typewriter */}
          <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[9px] sm:text-[10px] text-zinc-400 uppercase tracking-widest mt-2 px-2 border-t border-white/[0.05] pt-3">
            <SingleTypewriter text="FERROUS & NON-FERROUS COMMODITIES" delay={500} />
            <span className="text-[#d87532] font-semibold tracking-[0.25em] text-center">
              <LoopingTypewriter
                phrases={BOTTOM_TYPING_PHRASES}
                typeSpeed={40}
                deleteSpeed={25}
                pauseTime={2800}
                cursorColor="text-[#d87532]"
              />
            </span>
            <SingleTypewriter text="FLORIDA · DUBAI · MUNDRA · GLOBAL" delay={600} />
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 4. BOTTOM LEGAL & TELEMETRY BAR (Zero wasted space)          */}
      {/* ------------------------------------------------------------- */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-zinc-500">
        <div>
          <span>© {new Date().getFullYear()} SATYAM Scrap &amp; Metal Waste Trading LLC. All rights reserved.</span>
        </div>

        <div className="flex items-center gap-2 text-zinc-400">
          <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>ALL GLOBAL TRADING DESKS OPERATIONAL · UTC+4</span>
        </div>

        <div>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-[#d87532] transition-colors cursor-pointer group"
          >
            <span>Back to top</span>
            <ChevronUp className="size-4 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
