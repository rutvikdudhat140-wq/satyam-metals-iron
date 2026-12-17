"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollAnimatedHeading } from "@/components/ui/scroll-animated-text";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function FactsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [c1, setC1] = useState(0);
  const [c2, setC2] = useState(0);
  const [c3, setC3] = useState(0);
  const [c4, setC4] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined" || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Animated counters on scroll enter
      const o1 = { v: 0 };
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 80%",
        once: true,
        onEnter: () => {
          gsap.to(o1, {
            v: 35000,
            duration: 2.2,
            ease: "power3.out",
            onUpdate: () => setC1(Math.round(o1.v)),
          });
          gsap.to(
            { v: 0 },
            {
              v: 3,
              duration: 2.2,
              ease: "power3.out",
              onUpdate: function () {
                setC2(Math.round(this.targets()[0].v));
              },
            }
          );
          gsap.to(
            { v: 0 },
            {
              v: 4000,
              duration: 2.2,
              ease: "power3.out",
              onUpdate: function () {
                setC3(Math.round(this.targets()[0].v));
              },
            }
          );
          gsap.to(
            { v: 0 },
            {
              v: 2,
              duration: 2.2,
              ease: "power3.out",
              onUpdate: function () {
                setC4(Math.round(this.targets()[0].v));
              },
            }
          );
        },
      });

      // 2. Image clip reveal with Ken-Burns settle + inner parallax (from index.html)
      const rvFigures = sectionRef.current?.querySelectorAll<HTMLElement>(".rv");
      rvFigures?.forEach((f) => {
        const img = f.querySelector("img");
        if (!img) return;

        gsap.set(f, { clipPath: "inset(100% 0 0 0)" });
        gsap.set(img, { scale: 1.25 });

        ScrollTrigger.create({
          trigger: f,
          start: "top 90%",
          once: true,
          onEnter: () => {
            gsap.to(f, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut" });
            gsap.to(img, { scale: 1, duration: 2, ease: "expo.out" });
          },
        });

        gsap.fromTo(
          img,
          { yPercent: -7 },
          {
            yPercent: 7,
            ease: "none",
            scrollTrigger: {
              trigger: f,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      // 3. 3D Hover tilt on cards and gallery figures (from index.html)
      const tiltElements = sectionRef.current?.querySelectorAll<HTMLElement>("[data-tilt]");
      tiltElements?.forEach((el) => {
        gsap.set(el, { transformPerspective: 900 });
        const rx = gsap.quickTo(el, "rotationX", { duration: 0.7, ease: "power3" });
        const ry = gsap.quickTo(el, "rotationY", { duration: 0.7, ease: "power3" });
        const max = +(el.dataset.tilt || 5);

        const onPointerMove = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          ry(px * max * 2);
          rx(-py * max * 2);
          el.style.setProperty("--gx", (px + 0.5) * 100 + "%");
          el.style.setProperty("--gy", (py + 0.5) * 100 + "%");
        };

        const onPointerLeave = () => {
          rx(0);
          ry(0);
        };

        el.addEventListener("pointermove", onPointerMove);
        el.addEventListener("pointerleave", onPointerLeave);
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} id="facts" className="light facts select-none">
      <div className="wrap">
        <div className="eyebrow mono">
          <span>08</span> Facts & credibility
        </div>
        <ScrollAnimatedHeading
          tag="h2"
          type="lines"
          className="mega"
          trigger="#facts"
          start="top 80%"
          stagger={0.12}
          duration={1}
          ease="power3.out"
          once
        >
          Built to
          <br />
          move volume.
        </ScrollAnimatedHeading>

        {/* Bento Grid */}
        <div className="bento">
          <article className="bn bn-a">
            <div className="bn-in bn-dark tilt" data-tilt="5">
              <Image src="/images/experience/hook.jpg" alt="" fill className="bgimg object-cover opacity-35" />
              <div className="top mono">
                <span>Per vessel</span>
                <span>South &amp; Central America</span>
              </div>
              <div className="body">
                <div className="n">
                  <span>{c1 ? c1.toLocaleString() : "35,000"}</span>
                  <small>MT</small>
                </div>
                <p>Loading capacity per vessel at our yards in South &amp; Central America.</p>
              </div>
            </div>
          </article>

          <article className="bn bn-b">
            <div className="bn-in bn-gold tilt" data-tilt="6">
              <div className="top mono">
                <span>Portfolio</span>
                <span>Global trade</span>
              </div>
              <div className="body">
                <div className="n">
                  <span>0{c2 || 3}</span>
                </div>
                <p>Core trading categories: Ferrous scrap, Non-ferrous scrap and Minor metals &amp; alloys.</p>
              </div>
            </div>
          </article>

          <article className="bn bn-c">
            <div className="bn-in bn-dark tilt" data-tilt="5">
              <div className="top mono">
                <span>Daily throughput</span>
                <span>Mechanized yards</span>
              </div>
              <div className="body">
                <div className="n">
                  <span>{c3 ? c3.toLocaleString() : "4,000"}</span>
                  <small>MT/day</small>
                </div>
                <p>Loading and processing capability achieved with modern material-handling machines.</p>
              </div>
            </div>
          </article>

          <article className="bn bn-d">
            <div className="bn-in bn-white tilt" data-tilt="6">
              <div className="top mono">
                <span>Offices</span>
                <span>Middle East &amp; Americas</span>
              </div>
              <div className="body">
                <div className="n">
                  <span>0{c4 || 2}</span>
                </div>
                <div className="offices mono">
                  <div>
                    <b>Dubai</b>
                    <span>UAE · Headquarters</span>
                  </div>
                  <div>
                    <b>Doral</b>
                    <span>Florida, USA</span>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* ------------------------------------------------------------- */}
        {/* OUR VESSELS GALLERY (Identical same-to-same from index.html)   */}
        {/* ------------------------------------------------------------- */}
        <div className="vgal">
          <div className="vg-head">
            <div>
              <div className="mono" style={{ opacity: 0.6, marginBottom: 18 }}>
                Our vessels
              </div>
              <h3>
                CS Satira
                <br />
                Cielo Di Palermo
              </h3>
            </div>
            <p>
              Our first and second vessels. SATYAM Metals LLC in Florida specialises exclusively in the bulk vessel business of HMS/HBI.
            </p>
          </div>

          <div className="vg-grid">
            <figure className="rv vg vg1 tilt" data-tilt="4">
              <Image src="/images/experience/stern.jpg" alt="CS Satira, SATYAM's first vessel" width={600} height={400} className="w-full h-full object-cover" />
              <figcaption className="cap mono">CS Satira · first vessel</figcaption>
            </figure>

            <figure className="rv vg vg2 tilt" data-tilt="4">
              <Image src="/images/experience/dock.jpg" alt="Cielo Di Palermo at the quay" width={600} height={400} className="w-full h-full object-cover" />
              <figcaption className="cap mono">Cielo Di Palermo · second vessel</figcaption>
            </figure>

            <figure className="rv vg vg3 tilt" data-tilt="4">
              <Image src="/images/experience/hook.jpg" alt="Crane lifting scrap from a cargo hold" width={600} height={400} className="w-full h-full object-cover" />
              <figcaption className="cap mono">Cargo-hold loading</figcaption>
            </figure>

            <figure className="rv vg vg4 tilt" data-tilt="4">
              <Image src="/images/experience/truck.jpg" alt="Scrap container being loaded from truck to vessel" width={600} height={400} className="w-full h-full object-cover" />
              <figcaption className="cap mono">Quayside logistics</figcaption>
            </figure>
          </div>
        </div>

        {/* Community */}
        <div className="community mt-10">
          <div className="mono" style={{ opacity: 0.6 }}>
            Community
          </div>
          <p>Beyond metal: SATYAM supports education and healthcare in the communities it works with.</p>
          <p className="mono" style={{ opacity: 0.5, maxWidth: "30ch" }}>
            Operational figures audited &amp; verified by SATYAM Metals LLC.
          </p>
        </div>
      </div>
    </section>
  );
}
