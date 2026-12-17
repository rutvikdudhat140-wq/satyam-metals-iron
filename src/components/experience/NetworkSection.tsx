"use client";

import React, { useEffect, useRef } from "react";
import { LAND } from "@/lib/satyamLand";
import { MAP_BOUNDS, MAP_NODES, MAP_ROUTES } from "@/lib/satyamData";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollAnimatedHeading } from "@/components/ui/scroll-animated-text";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

function inPoly(x: number, y: number, poly: [number, number][]) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}

const bez = (
  a: [number, number],
  c: [number, number],
  b: [number, number],
  t: number
): [number, number] => {
  const u = 1 - t;
  return [
    u * u * a[0] + 2 * u * t * c[0] + t * t * b[0],
    u * u * a[1] + 2 * u * t * c[1] + t * t * b[1],
  ];
};

export function NetworkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      !sectionRef.current ||
      !pinRef.current ||
      !canvasRef.current ||
      !boxRef.current
    ) {
      return;
    }

    const cv = canvasRef.current;
    const box = boxRef.current;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let W = box.clientWidth || 800;
    let H = box.clientHeight || 500;
    cv.width = W * dpr;
    cv.height = H * dpr;

    let base: HTMLCanvasElement | null = null;

    const proj = (lon: number, lat: number): [number, number] => [
      ((lon - MAP_BOUNDS.lon0) / (MAP_BOUNDS.lon1 - MAP_BOUNDS.lon0)) * W,
      ((MAP_BOUNDS.lat0 - lat) / (MAP_BOUNDS.lat0 - MAP_BOUNDS.lat1)) * H,
    ];

    const buildBase = () => {
      base = document.createElement("canvas");
      base.width = W * dpr;
      base.height = H * dpr;
      const bg = base.getContext("2d");
      if (bg) {
        bg.scale(dpr, dpr);
        const isMobile = W < 640;
        const step = isMobile ? 2.8 : 2.1;
        const rad = Math.max(0.9, W / 760);
        for (let lat = MAP_BOUNDS.lat0; lat > MAP_BOUNDS.lat1; lat -= step) {
          for (let lon = MAP_BOUNDS.lon0; lon < MAP_BOUNDS.lon1; lon += step * 1.0) {
            if (!LAND.some((p) => inPoly(lon, lat, p))) continue;
            const [x, y] = proj(lon, lat);
            bg.fillStyle = "rgba(168,173,178,.34)";
            bg.beginPath();
            bg.arc(x, y, rad, 0, 6.283);
            bg.fill();
          }
        }
      }
    };

    buildBase();

    const net = { p: 0, on: true };
    const nl = listRef.current ? Array.from(listRef.current.children) : [];

    const SHORT_LABELS: Record<string, { label: string; dx: number; dy: number; al: CanvasTextAlign }> = {
      fl: { label: "FLORIDA", dx: 8, dy: -5, al: "left" },
      am: { label: "S. AMERICA", dx: -8, dy: 14, al: "left" },
      eu: { label: "EUROPE", dx: 0, dy: -8, al: "center" },
      naf: { label: "N. AFRICA", dx: -6, dy: 12, al: "center" },
      dxb: { label: "DUBAI (HQ)", dx: 0, dy: 14, al: "center" },
      sa: { label: "S. ASIA", dx: 0, dy: 14, al: "center" },
      sea: { label: "SE ASIA", dx: 0, dy: 14, al: "center" },
    };

    const draw = (time: number) => {
      if (!net.on || !base) return;
      const g = cv.getContext("2d");
      if (!g) return;

      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, cv.width, cv.height);
      g.drawImage(base, 0, 0);
      g.scale(dpr, dpr);

      const isMobile = W < 640;
      const P: Record<string, [number, number]> = {};
      for (const k in MAP_NODES) {
        P[k] = proj(MAP_NODES[k].lon, MAP_NODES[k].lat);
      }

      const seg = 1 / MAP_ROUTES.length;
      const reached: Record<string, boolean> = {};

      MAP_ROUTES.forEach(([a, b], i) => {
        const A = P[a];
        const B = P[b];
        if (!A || !B) return;

        const mx = (A[0] + B[0]) / 2;
        const my = (A[1] + B[1]) / 2;
        const dist = Math.hypot(B[0] - A[0], B[1] - A[1]);
        const C: [number, number] = [mx, my - dist * 0.3];

        // Faint dashed reference arc
        g.strokeStyle = "rgba(168,173,178,.14)";
        g.lineWidth = isMobile ? 0.8 : 1;
        g.setLineDash([3, 5]);
        g.beginPath();
        g.moveTo(...A);
        for (let t = 0; t <= 1; t += 0.02) g.lineTo(...bez(A, C, B, t));
        g.stroke();
        g.setLineDash([]);

        // Progressive draw calculation based on progress
        const s = i * seg * 0.82;
        const tt = Math.max(0, Math.min(1, (net.p - s) / (seg * 1.1)));

        if (tt > 0) {
          reached[a] = true;
          if (tt >= 0.98) reached[b] = true;

          const grd = g.createLinearGradient(...A, ...B);
          grd.addColorStop(0, "rgba(216,117,50,.95)");
          grd.addColorStop(1, "rgba(245,245,243,.95)");

          g.strokeStyle = grd;
          g.lineWidth = isMobile ? 1.3 : 1.7;
          g.beginPath();
          g.moveTo(...A);
          for (let t = 0; t <= tt; t += 0.015) g.lineTo(...bez(A, C, B, t));
          g.stroke();

          // Comet head
          const hd = bez(A, C, B, tt);
          g.fillStyle = "#fff";
          g.shadowColor = "#D87532";
          g.shadowBlur = isMobile ? 8 : 14;
          g.beginPath();
          g.arc(hd[0], hd[1], isMobile ? 2.2 : 3, 0, 6.283);
          g.fill();
          g.shadowBlur = 0;

          // Continuous moving packet particles on completed routes
          if (tt >= 0.98) {
            const m = (time * 0.00035 + i * 0.37) % 1;
            const pp = bez(A, C, B, m);
            g.fillStyle = "rgba(245,245,243,.9)";
            g.beginPath();
            g.arc(pp[0], pp[1], isMobile ? 1.4 : 1.8, 0, 6.283);
            g.fill();
          }
        }
      });

      const fs = isMobile ? Math.max(7.5, Math.min(9.5, W / 44)) : Math.max(10, W / 110);
      for (const k in MAP_NODES) {
        const N = MAP_NODES[k];
        const [x, y] = P[k];
        const on = reached[k] || (k === "fl" && net.p >= 0);

        if (!on) {
          g.fillStyle = "rgba(168,173,178,.5)";
          g.beginPath();
          g.arc(x, y, isMobile ? 2 : 2.5, 0, 6.283);
          g.fill();
          continue;
        }

        const pulse = (time * 0.0009 + k.length * 0.3) % 1;
        const baseRing = isMobile ? (N.zone ? 14 : 5) : (N.zone ? 22 : 8);
        const pulseRing = isMobile ? (N.zone ? 18 : 12) : (N.zone ? 34 : 22);

        g.strokeStyle = `rgba(216,117,50,${0.7 * (1 - pulse)})`;
        g.lineWidth = isMobile ? 0.9 : 1.2;
        g.beginPath();
        g.arc(x, y, baseRing + pulse * pulseRing, 0, 6.283);
        g.stroke();

        if (N.zone) {
          const zRad = isMobile ? 24 : 46;
          const zg = g.createRadialGradient(x, y, 0, x, y, zRad);
          zg.addColorStop(0, "rgba(216,117,50,.28)");
          zg.addColorStop(1, "rgba(216,117,50,0)");
          g.fillStyle = zg;
          g.beginPath();
          g.arc(x, y, zRad, 0, 6.283);
          g.fill();
        }

        g.fillStyle = N.hub ? "#D87532" : "#F5F5F3";
        g.beginPath();
        g.arc(x, y, isMobile ? (N.hub ? 4 : 3) : (N.hub ? 5.5 : 4), 0, 6.283);
        g.fill();

        const labelText = isMobile && SHORT_LABELS[k] ? SHORT_LABELS[k].label : N.label.toUpperCase();
        const ldx = isMobile && SHORT_LABELS[k] ? SHORT_LABELS[k].dx : N.dx;
        const ldy = isMobile && SHORT_LABELS[k] ? SHORT_LABELS[k].dy : N.dy;
        const lal = isMobile && SHORT_LABELS[k] ? SHORT_LABELS[k].al : N.al;

        g.font = `500 ${fs}px "JetBrains Mono", monospace`;
        g.textAlign = lal;
        g.fillStyle = "#F5F5F3";
        g.fillText(labelText, x + ldx, y + ldy);
      }
    };

    let animId: number;
    const renderLoop = (time: number) => {
      draw(time);
      animId = requestAnimationFrame(renderLoop);
    };
    animId = requestAnimationFrame(renderLoop);

    // Resize handling to ensure crisp canvas display
    const resizeObserver = new ResizeObserver(() => {
      if (!box) return;
      const newW = box.clientWidth;
      const newH = box.clientHeight;
      if (newW > 0 && newH > 0 && (newW !== W || newH !== H)) {
        W = newW;
        H = newH;
        cv.width = W * dpr;
        cv.height = H * dpr;
        buildBase();
      }
    });
    resizeObserver.observe(box);

    // Responsive ScrollTrigger & Automatic Mobile Loop
    const ctx = gsap.context(() => {
      const pinEl = pinRef.current;
      const secEl = sectionRef.current;
      if (!pinEl || !secEl) return;

      const mm = gsap.matchMedia();

      // MOBILE (< 1024px): NO PINNING, NO SCROLL SCRUBBING -> AUTOMATIC SEAMLESS LOOP!
      mm.add("(max-width: 1023px)", () => {
        net.on = true;

        const updateList = (progress: number) => {
          const idx = Math.min(nl.length - 1, Math.floor(progress * (MAP_ROUTES.length + 0.4)));
          nl.forEach((li, i) => {
            li.classList.toggle(
              "on",
              (i <= idx && progress > 0.01) || (i === 0 && progress >= 0)
            );
          });
        };

        const autoLoop = gsap.timeline({ repeat: -1 });

        // 1. Progress from 0 to 1 automatically over 6.5s
        autoLoop.to(net, {
          p: 1,
          duration: 6.5,
          ease: "power1.inOut",
          onUpdate: () => updateList(net.p),
        });

        // 2. Pause 2.5s with all routes lit & packets flowing
        autoLoop.to({}, { duration: 2.5 });

        // 3. Smooth rewind back to 0 over 0.7s
        autoLoop.to(net, {
          p: 0,
          duration: 0.7,
          ease: "power2.inOut",
          onUpdate: () => updateList(net.p),
        });

        // 4. Brief pause before next cycle
        autoLoop.to({}, { duration: 0.4 });

        return () => {
          autoLoop.kill();
        };
      });

      // DESKTOP (>= 1024px): ORIGINAL PINNED SCROLL SCRUBBING
      mm.add("(min-width: 1024px)", () => {
        const netTl = gsap.timeline({
          scrollTrigger: {
            trigger: secEl,
            start: "top top",
            end: "+=320%",
            scrub: 1,
            pin: pinEl,
            anticipatePin: 1,
            pinSpacing: true,
            invalidateOnRefresh: true,
            onToggle: (s) => {
              net.on = s.isActive || true;
            },
            onUpdate: (s) => {
              net.p = s.progress;
              const idx = Math.min(nl.length - 1, Math.floor(s.progress * (MAP_ROUTES.length + 0.4)));
              nl.forEach((li, i) => {
                li.classList.toggle(
                  "on",
                  (i <= idx && s.progress > 0.01) || (i === 0 && s.progress >= 0)
                );
              });
            },
          },
        });

        netTl.to({}, { duration: 1 });
      });
    }, sectionRef);

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 400);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="network"
      className="dark net select-none relative z-20 w-full min-h-screen bg-[#090A0B]"
      aria-label="Global trading network"
    >
      <div ref={pinRef} className="pin bg-[#090A0B] relative z-20 w-full min-h-screen">
        <div className="eyebrow mono" style={{ marginBottom: 12 }}>
          <span>02</span> Global trading network
        </div>
        <ScrollAnimatedHeading
          tag="h2"
          type="lines"
          className="text-2xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-white uppercase"
          trigger="#network"
          start="top 80%"
          stagger={0.1}
          duration={1}
          ease="power3.out"
          once
        >
          Where metal moves.
        </ScrollAnimatedHeading>
        <div className="net-body">
          <div className="net-map" id="netMap">
            <div ref={boxRef} className="net-map-in" id="netIn">
              <canvas
                ref={canvasRef}
                id="netCv"
                aria-label="Dotted world map with trading corridors"
                role="img"
              />
            </div>
          </div>
          <ul ref={listRef} className="net-list" id="netList">
            <li data-s="0">
              <i />
              <div>
                <b>Florida, USA</b>
                <span>SATYAM Metals LLC — subsidiary, bulk vessel HMS/HBI</span>
              </div>
            </li>
            <li data-s="1">
              <i />
              <div>
                <b>Central &amp; South America</b>
                <span>Stakes in scrap yards · up to 35,000 MT per vessel</span>
              </div>
            </li>
            <li data-s="2">
              <i />
              <div>
                <b>Europe &amp; North Africa</b>
                <span>Scrap yards in Europe · key markets</span>
              </div>
            </li>
            <li data-s="3">
              <i />
              <div>
                <b>Dubai, UAE</b>
                <span>Headquarters — SATYAM Scrap &amp; Metal Waste Trading LLC</span>
              </div>
            </li>
            <li data-s="4">
              <i />
              <div>
                <b>South Asia</b>
                <span>Key market</span>
              </div>
            </li>
            <li data-s="5">
              <i />
              <div>
                <b>Southeast Asia</b>
                <span>Key market</span>
              </div>
            </li>
          </ul>
        </div>
        <div
          className="mono net-note"
          style={{ position: "absolute", right: "var(--pad)", top: "90px" }}
        >
          Illustrative corridors · regions as published by SATYAM
        </div>
      </div>
    </section>
  );
}