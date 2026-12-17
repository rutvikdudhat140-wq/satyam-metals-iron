"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import * as THREE from "three";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Radio,
  Send,
  ShieldCheck,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SatyamNav } from "@/components/experience/SatyamNav";
import { SatyamCursor } from "@/components/experience/SatyamCursor";
import { SatyamFooter } from "@/components/experience/SatyamFooter";
import { SmoothScroll } from "@/components/common/SmoothScroll";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// =========================================================================
// 1. INTERACTIVE 3D WEBGL AMBER COSMOS CANVAS (THREE.JS BACKGROUND)
// =========================================================================
function ContactThreeBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !canvasRef.current) return;

    const canvas = canvasRef.current;
    let animId: number;
    let mouseX = 0;
    let mouseY = 0;
    let windowHalfX = window.innerWidth / 2;
    let windowHalfY = window.innerHeight / 2;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      1,
      1200
    );
    camera.position.z = 450;

    const isMobile = window.innerWidth < 768;
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: !isMobile,
      powerPreference: "high-performance",
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));

    // Dual-Zone Particle Swarm
    const particleCount = isMobile ? 300 : 700;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const colorAmber = new THREE.Color(0xd87532);
    const colorGold = new THREE.Color(0xf7931e);
    const colorWhite = new THREE.Color(0xf5f5f3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 1400;
      positions[i + 1] = (Math.random() - 0.5) * 1400;
      positions[i + 2] = (Math.random() - 0.5) * 1000;

      const rnd = Math.random();
      const col = rnd < 0.6 ? colorAmber : rnd < 0.85 ? colorGold : colorWhite;
      colors[i] = col.r;
      colors[i + 1] = col.g;
      colors[i + 2] = col.b;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 3.2,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Floating 3D Geometric Crystal Polygons
    const shapes = [
      new THREE.IcosahedronGeometry(26, 0),
      new THREE.TorusGeometry(20, 4.5, 16, 50),
      new THREE.OctahedronGeometry(22, 0),
    ];

    const floatObjects: THREE.Mesh[] = [];
    const objCount = isMobile ? 4 : 8;
    for (let i = 0; i < objCount; i++) {
      const shapeGeo = shapes[i % shapes.length];
      const mat = new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0xd87532 : 0xf7931e,
        wireframe: true,
        transparent: true,
        opacity: 0.18,
        roughness: 0.2,
        metalness: 0.9,
      });

      const mesh = new THREE.Mesh(shapeGeo, mat);
      mesh.position.x = (Math.random() - 0.5) * 1100;
      mesh.position.y = (Math.random() - 0.5) * 1100;
      mesh.position.z = (Math.random() - 0.5) * 500 - 120;

      mesh.userData = {
        rotSpeedX: (Math.random() - 0.5) * 0.005,
        rotSpeedY: (Math.random() - 0.5) * 0.005,
        floatSpeed: Math.random() * 0.018 + 0.008,
        baseY: mesh.position.y,
      };

      scene.add(mesh);
      floatObjects.push(mesh);
    }

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xd87532, 2.8, 1000);
    pointLight.position.set(200, 200, 400);
    scene.add(pointLight);

    const onResize = () => {
      windowHalfX = window.innerWidth / 2;
      windowHalfY = window.innerHeight / 2;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX - windowHalfX) * 0.1;
      mouseY = (e.clientY - windowHalfY) * 0.1;
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove);

    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (document.hidden) return;

      camera.position.x += (mouseX - camera.position.x) * 0.035;
      camera.position.y += (-mouseY - camera.position.y) * 0.035;
      camera.lookAt(scene.position);

      particles.rotation.y += 0.0005;
      particles.rotation.x += 0.00012;

      const t = Date.now();
      floatObjects.forEach((obj) => {
        obj.rotation.x += obj.userData.rotSpeedX;
        obj.rotation.y += obj.userData.rotSpeedY;
        obj.position.y =
          obj.userData.baseY +
          Math.sin(t * 0.0016 * obj.userData.floatSpeed) * 26;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      shapes.forEach((s) => s.dispose());
      floatObjects.forEach((obj) => {
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m.dispose());
        } else {
          obj.material.dispose();
        }
      });
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-screen h-screen pointer-events-none z-[1]"
    />
  );
}

const HUBS = [
  {
    num: "01",
    tag: "01 // GLOBAL HEADQUARTERS",
    tz: "GMT+4 ACTIVE",
    city: "Dubai, UAE",
    entity: "SATYAM Scrap & Metal Waste Trading LLC",
    desc: "Executive governance, Asian corridor allocations, and group-wide charter fleet management.",
    address: "Level 24, Downtown Commercial Tower, Dubai, UAE",
    phoneDisplay: "+971 4 288 9123 / +971 4 251 1181",
    phoneTel: "+97142889123",
    email: "dubai@satyammetals.com",
    coords: "25.2048° N, 55.2708° E",
    deskBadge: "MAIN DESK",
    tabLabel: "Dubai HQ",
  },
  {
    num: "02",
    tag: "02 // TRANSATLANTIC BASE",
    tz: "EST ACTIVE",
    city: "Florida, USA",
    entity: "SATYAM Metals LLC",
    desc: "Commercial spearhead for Western Hemisphere breakbulk scrap exports and Handysize loading.",
    address: "Deepwater Port Terminal, Tampa & Miami Suites, Florida, USA",
    phoneDisplay: "+1 813 490 2811 / +1 786 878 2921",
    phoneTel: "+18134902811",
    email: "usa@satyammetals.com",
    coords: "27.9506° N, 82.4572° W",
    deskBadge: "BULK BERTHS",
    tabLabel: "Florida USA",
  },
  {
    num: "03",
    tag: "03 // DISCHARGE & TESTING HUB",
    tz: "IST ACTIVE",
    city: "Mundra · Kandla, India",
    entity: "Satyam Processing Terminal Operations",
    desc: "Major subcontinental discharge gateways, optical spectrometry chemical testing labs, and induction furnace supply.",
    address: "Kandla Port SEZ & Mundra Marine Corridor, Gujarat, India",
    phoneDisplay: "+91 2836 298 440 / +91 9825 012 345",
    phoneTel: "+912836298440",
    email: "india@satyammetals.com",
    coords: "23.0041° N, 70.2173° E",
    deskBadge: "DISCHARGE DOCKS",
    tabLabel: "India Docks",
  },
];

export default function ContactPage() {
  const [activeHub, setActiveHub] = useState(0);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  // Simplified form state: Only Name, Number, and Message as requested
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });

  useEffect(() => {
    if (typeof window === "undefined") return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-hero-elem",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "all",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedId = `STYM-TX-${Math.floor(100000 + Math.random() * 900000)}`;
    setTicketId(generatedId);
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({
        name: "",
        phone: "",
        message: "",
      });
    }, 6000);
  };

  return (
    <SmoothScroll>
      <div
        ref={containerRef}
        className="min-h-screen bg-[#090a0b] text-[#f5f5f3] antialiased selection:bg-[#d87532] selection:text-black font-sans relative overflow-x-hidden"
        style={{ fontFamily: 'var(--font-rubik, "Rubik", sans-serif)' }}
      >
        <style jsx global>{`
          .bronze-gradient-text {
            background: linear-gradient(135deg, #d87532 0%, #f7931e 50%, #ffffff 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }
          .crosshair-corner::before,
          .crosshair-corner::after {
            content: "+";
            position: absolute;
            font-family: ui-monospace, monospace;
            font-size: 11px;
            color: rgba(216, 117, 50, 0.6);
            line-height: 1;
            pointer-events: none;
          }
          .crosshair-corner::before {
            top: 6px;
            left: 6px;
          }
          .crosshair-corner::after {
            bottom: 6px;
            right: 6px;
          }
        `}</style>

        {/* Global Cursor */}
        <SatyamCursor />

        {/* Interactive 3D WebGL Amber Cosmos Background (Founders style) */}
        <ContactThreeBackground />

        {/* Dark Global Navigation */}
        <SatyamNav theme="dark" />

        {/* Ambient Top Lighting */}
        <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[350px] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(216,117,50,0.1),rgba(255,255,255,0))] pointer-events-none -z-0" />

        {/* ========================================================= */}
        {/* COMPACT TOP INDUSTRIAL HUD TELEMETRY BAR                   */}
        {/* ========================================================= */}
        <div className="relative z-20 pt-16 sm:pt-24 pb-2 border-b border-white/[0.08] bg-[#090a0b]/80 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-2 font-mono text-[9px] sm:text-[10px] text-zinc-400 uppercase tracking-widest">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <span className="text-zinc-300 font-medium">COMMERCIAL TELEMETRY</span>
              <span className="text-zinc-600 hidden xs:inline">|</span>
              <span className="text-[#d87532] hidden xs:inline">DUBAI · TAMPA · KANDLA</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-1.5 py-0.5 rounded bg-white/[0.05] border border-white/10 text-emerald-400 font-semibold text-[8.5px] sm:text-[9.5px]">
                ALL DESKS ONLINE
              </span>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* 1. HERO SECTION: COMPACT, CLEAN & REFINED                   */}
        {/* ========================================================= */}
        <section id="hero" className="relative pt-4 sm:pt-6 pb-6 sm:pb-10 overflow-hidden z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="contact-hero-elem mb-2.5 sm:mb-4">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-zinc-400 hover:text-[#d87532] transition-colors"
              >
                <ArrowLeft className="size-3 text-[#d87532]" />
                <span>Central Operations</span>
              </Link>
            </div>

            <div className="max-w-3xl mb-5 sm:mb-8">
              <div className="contact-hero-elem inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#d87532]/10 border border-[#d87532]/30 text-[#d87532] font-mono text-[9px] sm:text-[10px] uppercase tracking-widest mb-2 sm:mb-3 shadow-sm">
                <Radio className="size-3 text-[#d87532]" />
                <span>02 // DIRECT COMMERCIAL TELEMETRY</span>
              </div>

              <h1 className="contact-hero-elem text-xl xs:text-2xl sm:text-4xl md:text-5xl font-medium text-white tracking-tight leading-[1.1] mb-2 sm:mb-3">
                LET&apos;S MOVE METAL <br />
                <span className="bronze-gradient-text">TOGETHER.</span>
              </h1>

              <p className="contact-hero-elem text-[11.5px] sm:text-sm text-zinc-300 font-light leading-relaxed max-w-xl">
                Initiate spot Handysize bulk allocations, multi-year supply contracts, or metallurgical assay inquiries directly with our global desks.
              </p>
            </div>

            {/* MOBILE COMPACT HUB SELECTOR (< 768px): REFINED SMALL UI */}
            <div className="md:hidden mb-5">
              <div className="text-[9px] font-mono uppercase tracking-widest text-zinc-400 mb-1.5 flex items-center justify-between">
                <span>GLOBAL HUBS:</span>
                <span className="text-[#d87532] font-semibold">{HUBS[activeHub].tz}</span>
              </div>
              <div className="grid grid-cols-3 p-0.5 rounded-lg bg-zinc-950/80 border border-white/10 backdrop-blur-md gap-1 mb-2.5">
                {HUBS.map((hub, idx) => (
                  <button
                    key={hub.num}
                    onClick={() => setActiveHub(idx)}
                    className={`py-1 px-1.5 rounded-md text-[9.5px] font-mono text-center transition-all cursor-pointer truncate ${
                      activeHub === idx
                        ? "bg-[#d87532] text-black font-semibold shadow-sm"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {hub.tabLabel}
                  </button>
                ))}
              </div>

              {/* Active Hub Card on Mobile (Small, Compact UI) */}
              {(() => {
                const hub = HUBS[activeHub];
                return (
                  <div className="rounded-xl p-3.5 bg-[#111419]/90 border border-[#d87532]/40 shadow-xl relative crosshair-corner">
                    <div className="flex items-center justify-between pb-2 border-b border-white/10 mb-2 font-mono text-[9px]">
                      <span className="text-[#d87532] font-bold">{hub.tag}</span>
                      <span className="text-emerald-400 flex items-center gap-1 font-medium">
                        <span className="size-1 rounded-full bg-emerald-400 animate-pulse" />
                        {hub.tz}
                      </span>
                    </div>

                    <h3 className="text-base font-medium text-white mb-0.5">{hub.city}</h3>
                    <div className="text-[9.5px] text-zinc-400 font-mono mb-1.5">{hub.entity}</div>
                    <p className="text-zinc-300 text-[11px] font-light leading-relaxed mb-3">{hub.desc}</p>

                    <div className="space-y-1.5 font-mono text-[10.5px] text-zinc-300 pt-2 border-t border-white/10">
                      <div className="flex items-start gap-1.5">
                        <MapPin className="size-3 text-[#d87532] shrink-0 mt-0.5" />
                        <span className="text-[10px] leading-relaxed text-zinc-300">{hub.address}</span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <Phone className="size-3 text-[#d87532] shrink-0" />
                        <a href={`tel:${hub.phoneTel}`} className="text-[#d87532] hover:underline text-[10px]">
                          {hub.phoneDisplay}
                        </a>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <Mail className="size-3 text-[#d87532] shrink-0" />
                        <a href={`mailto:${hub.email}`} className="hover:text-[#d87532] transition-colors text-[10px]">
                          {hub.email}
                        </a>
                      </div>
                    </div>

                    <div className="pt-2 mt-2 border-t border-white/10 flex items-center justify-between font-mono text-[8.5px] text-zinc-500">
                      <span>{hub.coords}</span>
                      <span className="text-[#d87532] font-semibold">{hub.deskBadge}</span>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* DESKTOP THREE GLOBAL HUB HEADQUARTERS BENTO (>= 768px) */}
            <div className="hidden md:grid md:grid-cols-3 gap-5 lg:gap-6">
              {HUBS.map((hub) => (
                <div
                  key={hub.num}
                  className="rounded-xl p-5 bg-[#111419]/90 border border-white/10 hover:border-[#d87532]/60 shadow-xl transition-all duration-300 flex flex-col justify-between crosshair-corner relative"
                >
                  <div>
                    <div className="flex items-center justify-between pb-2.5 border-b border-white/10 mb-3 font-mono text-[10px]">
                      <span className="text-[#d87532] font-bold">{hub.tag}</span>
                      <span className="text-emerald-400 flex items-center gap-1 font-medium text-[9.5px]">
                        <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        {hub.tz}
                      </span>
                    </div>

                    <h3 className="text-lg lg:text-xl font-medium text-white mb-0.5">{hub.city}</h3>
                    <div className="text-[10px] text-zinc-400 font-mono mb-2">{hub.entity}</div>

                    <p className="text-zinc-300 text-xs font-light leading-relaxed mb-4">{hub.desc}</p>

                    <div className="space-y-2 font-mono text-[11px] text-zinc-300 pt-2.5 border-t border-white/10">
                      <div className="flex items-start gap-1.5">
                        <MapPin className="size-3 text-[#d87532] shrink-0 mt-0.5" />
                        <span className="text-[10.5px] leading-relaxed text-zinc-300">{hub.address}</span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <Phone className="size-3 text-[#d87532] shrink-0" />
                        <a href={`tel:${hub.phoneTel}`} className="hover:text-[#d87532] transition-colors text-[10.5px]">
                          {hub.phoneDisplay}
                        </a>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <Mail className="size-3 text-[#d87532] shrink-0" />
                        <a href={`mailto:${hub.email}`} className="hover:text-[#d87532] transition-colors text-[10.5px]">
                          {hub.email}
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 mt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-1 font-mono text-[9px] text-zinc-500">
                    <span>{hub.coords}</span>
                    <span className="text-[#d87532] font-semibold">{hub.deskBadge}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 2. REFINED DIRECT CONTACT FORM: ONLY NAME, NUMBER, MESSAGE */}
        {/* ========================================================= */}
        <section id="inquiry-terminal" className="py-6 sm:py-12 md:py-14 relative z-10 border-t border-white/[0.08] overflow-hidden">
          <div className="max-w-2xl mx-auto px-4 sm:px-6">
            <div className="rounded-xl sm:rounded-2xl p-4 sm:p-7 md:p-8 bg-gradient-to-br from-[#12161f] via-[#0d1015] to-[#090a0b] border border-[#d87532]/35 shadow-2xl relative overflow-hidden crosshair-corner">
              <div className="relative z-10">
                <div className="flex items-center justify-between pb-2.5 border-b border-white/10 mb-3 sm:mb-4 font-mono text-[9px] sm:text-[10px]">
                  <span className="text-[#d87532] font-bold">DIRECT INQUIRY DESK</span>
                  <span className="text-zinc-500 flex items-center gap-1 text-[8.5px] sm:text-[9.5px]">
                    <ShieldCheck className="size-3 text-emerald-400 shrink-0" />
                    ENCRYPTED TRANSMISSION
                  </span>
                </div>

                <div className="mb-4 sm:mb-5">
                  <h2 className="text-base sm:text-2xl font-medium text-white tracking-tight leading-tight mb-1">
                    Send Direct Message.
                  </h2>
                  <p className="text-zinc-300 text-[11px] sm:text-xs font-light leading-relaxed">
                    Leave your contact details and message. Our designated desk will get in touch with you directly.
                  </p>
                </div>

                {/* Streamlined Form with ONLY Name, Number & Message */}
                <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-3.5">
                  {/* Field 1: Name */}
                  <div>
                    <label className="block text-[9px] sm:text-[10px] font-mono text-zinc-400 uppercase tracking-wider mb-1">
                      YOUR NAME:
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alexander Vance"
                      className="w-full px-3 py-2 sm:py-2.5 rounded-lg bg-black/60 border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-[#d87532] text-xs font-medium transition-colors"
                    />
                  </div>

                  {/* Field 2: Phone / Number */}
                  <div>
                    <label className="block text-[9px] sm:text-[10px] font-mono text-zinc-400 uppercase tracking-wider mb-1">
                      PHONE NUMBER / WHATSAPP:
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. +971 50 123 4567"
                      className="w-full px-3 py-2 sm:py-2.5 rounded-lg bg-black/60 border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-[#d87532] text-xs font-medium transition-colors"
                    />
                  </div>

                  {/* Field 3: Message */}
                  <div>
                    <label className="block text-[9px] sm:text-[10px] font-mono text-zinc-400 uppercase tracking-wider mb-1">
                      YOUR MESSAGE:
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your requirement or message here..."
                      className="w-full px-3 py-2 sm:py-2.5 rounded-lg bg-black/60 border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-[#d87532] text-xs font-medium transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Action */}
                  <div className="pt-1.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-4">
                    <div className="font-mono text-[9.5px] sm:text-[10.5px] text-zinc-400 flex items-center gap-1.5">
                      <Clock className="size-3 text-[#d87532] shrink-0" />
                      <span>Executive response within 60 minutes.</span>
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto px-5 sm:px-7 py-2 sm:py-2.5 rounded-lg text-black font-semibold bg-[#d87532] hover:bg-white hover:text-black transition-all text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-[#d87532]/30"
                    >
                      <span>Send Message</span>
                      <Send className="size-3" />
                    </button>
                  </div>

                  {formSubmitted && (
                    <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs flex items-center gap-2.5">
                      <CheckCircle2 className="size-4 shrink-0" />
                      <span>
                        Message received. Reference: {ticketId}. We will contact you shortly.
                      </span>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Global Footer (Contains the compact 2-line MOVING SECONDARY METALS banner) */}
        <SatyamFooter />
      </div>
    </SmoothScroll>
  );
}
