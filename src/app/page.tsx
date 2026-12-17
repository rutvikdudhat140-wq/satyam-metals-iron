"use client";

import React from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SmoothScroll } from "@/components/common/SmoothScroll";
import { SatyamLoader } from "@/components/experience/SatyamLoader";
import { SatyamNav } from "@/components/experience/SatyamNav";
import { SatyamCursor } from "@/components/experience/SatyamCursor";
import { Satyam3DScene } from "@/components/experience/Satyam3DScene";
import { GlobalMotionManager } from "@/components/common/GlobalMotionManager";
import { HeroSection } from "@/components/experience/HeroSection";
import { MarqueeSection } from "@/components/experience/MarqueeSection";
import { StorySection } from "@/components/experience/StorySection";
import { NetworkSection } from "@/components/experience/NetworkSection";
import { CommoditiesSection } from "@/components/experience/CommoditiesSection";
import { HorizontalShowcase } from "@/components/experience/HorizontalShowcase";
import { ValueChapters } from "@/components/experience/ValueChapters";
import { TrustSection } from "@/components/experience/TrustSection";
import { SecondLifeSection } from "@/components/experience/SecondLifeSection";
import { RecyclingProcessSection } from "@/components/experience/RecyclingProcessSection";
import { ContactSection } from "@/components/experience/ContactSection";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const [videoReady, setVideoReady] = React.useState(false);

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      const timer = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <SmoothScroll>
      {/* 3D WebGL Procedural Scrap Metal Monolith Background Canvas */}
      <Satyam3DScene />

      {/* Welcome Screen Logo Mark Loader — Synchronized with Hero Video */}
      <SatyamLoader isReady={videoReady} onComplete={() => ScrollTrigger.refresh()} />

      {/* Custom Pointer Cursor */}
      <SatyamCursor />

      {/* Global Scroll Animation Engine (Data Reveal, Word Highlights, Parallax) */}
      <GlobalMotionManager />

      {/* Floating Navigation Header & Progress Bar */}
      <SatyamNav />

      {/* Main Experience Container */}
      <main id="top">
        {/* A · Hero Section */}
        <HeroSection onVideoReady={() => setVideoReady(true)} />

        {/* Marquee Typography with Circular Curtain */}
        <MarqueeSection />

        {/* B · The Story Section */}
        <StorySection />

        {/* C · Global Trading Network with Dotted Canvas Map */}
        <NetworkSection />

        {/* D · Commodities Accordion & Peek Preview */}
        <CommoditiesSection />

        {/* D2 · Horizontal Scroll Showcase */}
        <HorizontalShowcase />

        {/* E · Value Chapters */}
        <ValueChapters />

        {/* F · Transparency & Trust with SVG Diagram */}
        <TrustSection />

        {/* G · Sustainability Second Life */}
        <SecondLifeSection />

        {/* G2 · Circular Recycling Process (From Scrap to New Life) */}
        <RecyclingProcessSection />

        {/* I · Commercial Contact Desk & Footer */}
        <ContactSection />
      </main>
    </SmoothScroll>
  );
}
