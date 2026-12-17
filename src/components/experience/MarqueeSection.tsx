"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { S, D, st } from "@/lib/satyam3DState";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const WORDS = ["Source", "Trade", "Transform", "Reuse"];
const SMALL_WORDS = ["Ferrous", "Non-ferrous", "Ferro-alloys", "Base metals", "Minor metals"];

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !sectionRef.current || !pinRef.current) return;

    const r1 = row1Ref.current;
    const r2 = row2Ref.current;
    if (!r1 || !r2) return;

    const ctx = gsap.context(() => {
      const updateWordHighlight = () => {
        const mid = window.innerWidth / 2;
        r1.querySelectorAll<HTMLElement>(".it").forEach((it) => {
          const rect = it.getBoundingClientRect();
          const isCenter = Math.abs(rect.left + rect.width / 2 - mid) < window.innerWidth * 0.22;
          it.classList.toggle("on", isCenter);
        });
        r2.querySelectorAll<HTMLElement>(".it").forEach((it) => {
          const rect = it.getBoundingClientRect();
          const isCenter = Math.abs(rect.left + rect.width / 2 - mid) < window.innerWidth * 0.16;
          it.classList.toggle("on", isCenter);
        });
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=220%",
          scrub: 1,
          pin: pinRef.current,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: updateWordHighlight,
        },
      });

      tl.fromTo(
        r1,
        { x: () => window.innerWidth * 0.55 },
        {
          x: () => -(r1.scrollWidth - window.innerWidth * 0.45),
          ease: "none",
          duration: 3,
        },
        0
      ).fromTo(
        r2,
        { x: () => -(r2.scrollWidth - window.innerWidth * 0.9) },
        {
          x: () => window.innerWidth * 0.05,
          ease: "none",
          duration: 3,
        },
        0
      ).fromTo(
        S,
        { ...D, scale: 1.4, immediateRender: false },
        st({
          scale: 0.62,
          y: 0.2,
          orbitY: 6.283 + 1.4,
          explode: 0.12,
          amber: 0.2,
          duration: 2,
          ease: "power2.inOut",
        }),
        0
      );

      // Centered circular white iris curtain wipe into StorySection
      if (curtainRef.current) {
        tl.fromTo(
          curtainRef.current,
          { clipPath: "circle(0% at 50% 50%)" },
          {
            clipPath: "circle(150% at 50% 50%)",
            ease: "power2.in",
            duration: 0.85,
            immediateRender: false,
          },
          2.15
        );
      }

      // Initial check in case it's in view
      updateWordHighlight();
    }, sectionRef);

    // Refresh after DOM layout
    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="marquee"
      className="marq select-none relative z-10 w-full bg-[#090A0B]"
      aria-label="Source, trade, transform, reuse"
    >
      <div ref={pinRef} className="pin bg-[#090A0B]">
        {/* Row 1: Source · Trade · Transform · Reuse */}
        <div ref={row1Ref} className="mq-row" id="mq1" aria-hidden="true">
          {[0, 1, 2, 3].map((k) => (
            <React.Fragment key={k}>
              {WORDS.map((w) => (
                <React.Fragment key={`${k}-${w}`}>
                  <span className="it">{w}.</span>
                  <span className="dot" />
                </React.Fragment>
              ))}
            </React.Fragment>
          ))}
        </div>

        {/* Row 2: Ferrous · Non-ferrous · Ferro-alloys · Base metals · Minor metals */}
        <div ref={row2Ref} className="mq-row small" id="mq2" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((k) => (
            <React.Fragment key={k}>
              {SMALL_WORDS.map((w) => (
                <React.Fragment key={`${k}-${w}`}>
                  <span className="it">{w}</span>
                  <span className="dot" />
                </React.Fragment>
              ))}
            </React.Fragment>
          ))}
        </div>

        {/* Bottom Cap Strip */}
        <div className="mq-cap mono">
          <span>Ferrous · Non-ferrous · Ferro-alloys · Base metals · Minor metals</span>
          <span>Scroll →</span>
        </div>

        <h2 className="sr-only" style={{ position: "absolute", left: "-9999px" }}>
          Source. Trade. Transform. Reuse.
        </h2>

        {/* Circular Expansion White Curtain wiping into StorySection */}
        <div ref={curtainRef} className="curtain" id="curtain" />
      </div>
    </section>
  );
}