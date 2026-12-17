"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { HS_DATA } from "@/lib/satyamData";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

export function HorizontalShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLElement>(null);
  const hsNowRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !sectionRef.current || !pinRef.current || !trackRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const track = trackRef.current;
      if (!track) return;

      const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const hsAnim = gsap.to(track, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => "+=" + Math.round(dist() * 1.05),
          scrub: 0.9,
          pin: pinRef.current,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (s) => {
            if (barRef.current) barRef.current.style.transform = `scaleX(${s.progress})`;
            if (hsNowRef.current) {
              const cur = Math.min(HS_DATA.length, Math.floor(s.progress * HS_DATA.length) + 1);
              hsNowRef.current.textContent = `0${cur} / 0${HS_DATA.length}`;
            }
          },
        },
      });

      // High-performance GSAP container animation (Zero layout reflows / no forced getBoundingClientRect)
      if (window.innerWidth >= 1024) {
        track.querySelectorAll(".hs-card figure").forEach((fig) => {
          gsap.fromTo(
            fig,
            { rotationY: 14, transformPerspective: 1200 },
            {
              rotationY: -14,
              ease: "none",
              scrollTrigger: {
                trigger: fig,
                containerAnimation: hsAnim,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            }
          );
        });
      }

      track.querySelectorAll(".hs-card").forEach((card) => {
        const fig = card.querySelector("figure");
        const img = card.querySelector("img");
        const meta = card.querySelector(".hs-meta");

        if (fig) {
          gsap.fromTo(
            fig,
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", ease: "none", scrollTrigger: { trigger: card, containerAnimation: hsAnim, start: "left 98%", end: "left 66%", scrub: true } }
          );
        }
        gsap.fromTo(
          card,
          { y: 70, opacity: 0 },
          { y: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: card, containerAnimation: hsAnim, start: "left 100%", end: "left 72%", scrub: true } }
        );
        if (img) {
          gsap.fromTo(
            img,
            { xPercent: -6, scale: 1.3 },
            { xPercent: 6, scale: 1.18, ease: "none", scrollTrigger: { trigger: card, containerAnimation: hsAnim, start: "left right", end: "right left", scrub: true } }
          );
        }
        if (meta) {
          gsap.fromTo(
            meta,
            { y: 28, opacity: 0 },
            { y: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: card, containerAnimation: hsAnim, start: "left 90%", end: "left 62%", scrub: true } }
          );
        }
      });

      const he = track.querySelector(".hs-end");
      if (he) {
        gsap.fromTo(
          he,
          { opacity: 0, x: 60 },
          { opacity: 1, x: 0, ease: "none", scrollTrigger: { trigger: he, containerAnimation: hsAnim, start: "left 100%", end: "left 70%", scrub: true } }
        );
      }
    }, sectionRef);

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 400);

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} id="work" className="hs select-none" aria-label="Selected materials and yards">
      <div ref={pinRef} className="hs-pin" id="hsPin">
        <div className="hs-note mono">Illustrative photography</div>

        <div ref={trackRef} className="hs-track" id="hsTrack">
          <div className="hs-intro">
            <div className="eyebrow mono">
              <span>04</span> Yards & materials
            </div>
            <h2 className="hs-title">
              Selected scrap
              <br />
              & operations
            </h2>
            <p>From the yard to the vessel — a look at the materials SATYAM handles. Keep scrolling.</p>
            <a className="hs-link mono" href="#commodities">
              <span>View all metals</span>
              <span>→</span>
            </a>
          </div>

          {HS_DATA.map((c) => (
            <article key={c.t} className="hs-card">
              <figure className="relative overflow-hidden rounded-[10px] aspect-[4/3] bg-[#1b1d20]">
                <Image src={c.img} alt={c.t} fill className="object-cover" />
                <span className="tag mono">{c.tag}</span>
              </figure>
              <div className="hs-meta">
                <div>
                  <h3>{c.t}</h3>
                  <p>{c.d}</p>
                </div>
                <a className="hs-btn mono" href="#commodities">
                  <span>Explore</span>
                  <span>→</span>
                </a>
              </div>
            </article>
          ))}

          <div className="hs-end">
            <div className="mono" style={{ opacity: 0.6 }}>
              Next
            </div>
            <h3>Let&apos;s move metal together.</h3>
            <a className="hs-link mono" href="#contact">
              <span>Contact us</span>
              <span>→</span>
            </a>
          </div>
        </div>

        <div className="hs-ui" aria-hidden="true">
          <span ref={hsNowRef} className="mono" id="hsNow">
            01 / 07
          </span>
          <div className="tr">
            <i ref={barRef} id="hsBar" style={{ transform: "scaleX(0)" }} />
          </div>
          <span className="mono">Scroll</span>
        </div>
      </div>
    </section>
  );
}