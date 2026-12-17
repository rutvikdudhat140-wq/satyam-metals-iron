"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import * as THREE from "three";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  FileCheck,
  Flag,
  Leaf,
  Radio,
  Rocket,
  Send,
  Shield,
  ShieldCheck,
  Ship,
  TrendingUp,
  Zap,
} from "lucide-react";
import { SatyamNav } from "@/components/experience/SatyamNav";
import { SatyamCursor } from "@/components/experience/SatyamCursor";
import { SatyamFooter } from "@/components/experience/SatyamFooter";
import { SmoothScroll } from "@/components/common/SmoothScroll";

// =========================================================================
// 1. INTERACTIVE 3D WEBGL AMBER COSMOS CANVAS (THREE.JS BACKGROUND)
// =========================================================================
function ThreeBackground() {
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

    // Dual-Zone Particle Swarm: Amber Hot Sparks + Cool Platinum Dust
    const particleCount = isMobile ? 350 : 800;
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
      size: 3.4,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Floating 3D Geometric Crystal Polygons (Refined Engineering Polyhedra)
    const shapes = [
      new THREE.IcosahedronGeometry(28, 0),
      new THREE.TorusGeometry(22, 5, 16, 60),
      new THREE.OctahedronGeometry(24, 0),
      new THREE.DodecahedronGeometry(20, 0),
    ];

    const floatObjects: THREE.Mesh[] = [];
    const objCount = isMobile ? 4 : 10;

    for (let i = 0; i < objCount; i++) {
      const shapeGeo = shapes[i % shapes.length];
      const mat = new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0xd87532 : 0xf7931e,
        wireframe: true,
        transparent: true,
        opacity: 0.22,
        roughness: 0.2,
        metalness: 0.9,
      });

      const mesh = new THREE.Mesh(shapeGeo, mat);
      mesh.position.x = (Math.random() - 0.5) * 1100;
      mesh.position.y = (Math.random() - 0.5) * 1100;
      mesh.position.z = (Math.random() - 0.5) * 500 - 120;

      mesh.userData = {
        rotSpeedX: (Math.random() - 0.5) * 0.006,
        rotSpeedY: (Math.random() - 0.5) * 0.006,
        floatSpeed: Math.random() * 0.02 + 0.01,
        baseY: mesh.position.y,
      };

      scene.add(mesh);
      floatObjects.push(mesh);
    }

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xd87532, 3, 1000);
    pointLight.position.set(250, 250, 400);
    scene.add(pointLight);

    const onWindowResize = () => {
      windowHalfX = window.innerWidth / 2;
      windowHalfY = window.innerHeight / 2;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    const onDocumentMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX - windowHalfX) * 0.12;
      mouseY = (event.clientY - windowHalfY) * 0.12;
    };

    window.addEventListener("resize", onWindowResize);
    window.addEventListener("mousemove", onDocumentMouseMove);

    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (document.hidden) return;

      // Smooth camera parallax
      camera.position.x += (mouseX - camera.position.x) * 0.04;
      camera.position.y += (-mouseY - camera.position.y) * 0.04;
      camera.lookAt(scene.position);

      // Ambient particle drift
      particles.rotation.y += 0.0006;
      particles.rotation.x += 0.00015;

      // Animate crystalline wireframes
      const time = Date.now();
      floatObjects.forEach((obj) => {
        obj.rotation.x += obj.userData.rotSpeedX;
        obj.rotation.y += obj.userData.rotSpeedY;
        obj.position.y =
          obj.userData.baseY +
          Math.sin(time * 0.0016 * obj.userData.floatSpeed) * 30;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onWindowResize);
      window.removeEventListener("mousemove", onDocumentMouseMove);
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

// =========================================================================
// 2. LIVE INTERACTIVE NUMBER STAT COUNTER
// =========================================================================
function StatCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const doneRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !doneRef.current) {
          doneRef.current = true;
          const steps = 36;
          const inc = target / steps;
          let cur = 0;
          const timer = setInterval(() => {
            cur += inc;
            if (cur >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.ceil(cur));
            }
          }, 32);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="flex items-baseline flex-wrap">
      <span className="text-xl xs:text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white font-mono">
        {count.toLocaleString()}
      </span>
      <span className="text-[#d87532] ml-1 font-mono font-semibold text-base sm:text-xl">{suffix}</span>
    </div>
  );
}

// =========================================================================
// 3. DATA DEFINITIONS
// =========================================================================
const MILESTONES = [
  {
    year: "1992",
    tag: "FOUNDATION",
    title: "Metallurgical Yard Processing",
    desc: "Established foundational scrap processing facilities focused on high-yield ferrous recovery, forging initial supplier alliances that stand unbroken today.",
    icon: Flag,
  },
  {
    year: "2004",
    tag: "EXPANSION",
    title: "Smelting & Hydraulic Shearing",
    desc: "Commissioned rotary smelting furnaces and high-capacity hydraulic shearing systems, setting new industry benchmarks for chemical homogeneity.",
    icon: TrendingUp,
  },
  {
    year: "2014",
    tag: "MARITIME FLEET",
    title: "Transatlantic Bulk Shipping",
    desc: "Incorporated US operating subsidiary SATYAM Metals LLC in Florida and acquired rights across Americas deepwater berths, launching dedicated bulk charters.",
    icon: Ship,
  },
  {
    year: "2019",
    tag: "CIRCULARITY",
    title: "Closed-Loop Emission Scrubbing",
    desc: "Deployed closed-loop emission scrubbing and slag aggregate reclamation units, achieving compliance with European Union waste shipment directives (EU 2008/98/EC).",
    icon: Zap,
  },
  {
    year: "2026",
    tag: "GLOBAL HORIZON",
    title: "Automated Provenance Nexus",
    desc: "Scaling automated optical spectrometry refineries, Handysize charter logistics, and end-to-end provenance passports connecting 52 discharge ports.",
    icon: Rocket,
  },
];

const PILLARS = [
  {
    id: "01",
    tag: "CERTIFICATION",
    title: "Assay Precision",
    desc: "Handheld XRF spectrometry, radiological screening, and certified dual weighbridge manifests accompany every parcel.",
    badge: "ISRI COMPLIANT",
    icon: FileCheck,
  },
  {
    id: "02",
    tag: "LOGISTICS",
    title: "Dedicated Handysize",
    desc: "Chartered bulk carriers guarantee laycan arrival windows, protecting working capital against container canal delays.",
    badge: "35,000 MT DWT",
    icon: Ship,
  },
  {
    id: "03",
    tag: "GOVERNANCE",
    title: "Contractual Integrity",
    desc: "Zero default history. Symmetric pricing hedges shield counterparties from global commodity volatility.",
    badge: "99.8% ON-TIME",
    icon: ShieldCheck,
  },
  {
    id: "04",
    tag: "CIRCULARITY",
    title: "Molecular Longevity",
    desc: "Transforming industrial metallic discard into high-purity furnace feedstock, abating emissions by up to 92%.",
    badge: "EU 2008/98/EC",
    icon: Leaf,
  },
];

export default function FoundersPage() {
  const [email, setEmail] = useState("");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [selectedInquiry, setSelectedInquiry] = useState("Institutional Scrap Procurement");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setEmail("");
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-[#090a0c] text-[#f4f4f5] antialiased selection:bg-[#d87532] selection:text-black font-sans relative overflow-x-hidden">
        {/* 3D WebGL Background Canvas with Interactive Amber Cosmos */}
        <ThreeBackground />

        {/* Ambient Glow Gradient Accents */}
        <div className="fixed top-20 left-1/2 -translate-x-1/2 w-[700px] h-[450px] bg-[#d87532]/10 blur-[140px] pointer-events-none z-[2] rounded-full" />
        <div className="fixed bottom-24 right-10 w-[500px] h-[450px] bg-[#f7931e]/5 blur-[150px] pointer-events-none z-[2] rounded-full" />

        {/* Global Components */}
        <SatyamCursor />
        <SatyamNav theme="dark" />

        {/* Sub-Header Top Status Strip (Clean shadcn style) */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-20 pt-20 sm:pt-28 pb-3 border-b border-white/[0.06] bg-[#090a0c]/80 backdrop-blur-md"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 text-[10px] sm:text-xs font-mono text-zinc-400">
            <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
              <span className="size-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              <span className="text-zinc-300 font-medium tracking-wider uppercase">EXECUTIVE GOVERNANCE // BOARD</span>
              <span className="text-zinc-600 hidden md:inline">|</span>
              <span className="text-[#d87532] hidden md:inline font-mono">SATYAM SCRAP &amp; METAL WASTE LLC</span>
            </div>

            <div className="flex items-center gap-2 text-[10px] sm:text-[11px]">
              <span className="text-zinc-400 hidden xs:inline">DUBAI HQ · FLORIDA OPERATIONAL DESK</span>
              <span className="inline-flex items-center rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-medium text-[#d87532]">
                AUDITED 2026
              </span>
            </div>
          </div>
        </motion.div>

        {/* ========================================================= */}
        {/* 1. HERO SECTION & PERFECTLY ALIGNED STAT MATRIX           */}
        {/* ========================================================= */}
        <section className="relative pt-6 sm:pt-16 pb-12 sm:pb-20 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            {/* Back link */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-5"
            >
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-[#d87532] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#d87532]" />
                <span>Return to Central Operational Desk</span>
              </Link>
            </motion.div>

            {/* Split Hero Stage: Manifesto (Left) + Executive Overview Card (Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-start mb-10 sm:mb-16">
              {/* Left Column */}
              <div className="lg:col-span-7">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d87532]/10 border border-[#d87532]/25 text-[#d87532] text-[11px] sm:text-xs font-mono tracking-widest uppercase mb-4"
                >
                  <ShieldCheck className="size-3.5" />
                  <span>FOUNDING PRINCIPLES &amp; GOVERNANCE</span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                  className="text-2xl xs:text-3xl sm:text-5xl lg:text-6xl font-medium text-white tracking-tight leading-[1.1] mb-4 sm:mb-5"
                >
                  The Architects Behind <br />
                  <span className="bg-gradient-to-r from-[#d87532] via-[#f7931e] to-white bg-clip-text text-transparent">
                    Secondary Metal Corridors.
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="text-xs sm:text-base md:text-lg text-zinc-300 font-light leading-relaxed mb-6 sm:mb-8"
                >
                  Built on thirty-four years of contractual stewardship and chemical precision. From transatlantic Handysize bulk vessel charters to closed-loop induction smelting, our founders engineered a frictionless secondary raw materials bridge connecting Western recycling yards to global foundries.
                </motion.p>

                {/* Quick Navigation Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="flex flex-col xs:flex-row flex-wrap items-stretch xs:items-center gap-2.5 sm:gap-3 font-mono text-xs"
                >
                  <motion.a
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    href="#leadership"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#d87532] text-black font-semibold hover:bg-[#e88542] transition-colors shadow-md shadow-[#d87532]/20 cursor-pointer"
                  >
                    <span>Inspect Leadership</span>
                    <ArrowRight className="size-3.5" />
                  </motion.a>

                  <motion.a
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    href="#growth"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-900 border border-white/10 text-zinc-300 hover:text-white hover:border-white/20 transition-colors cursor-pointer"
                  >
                    <span>30-Year Evolution</span>
                    <ChevronRight className="size-3.5" />
                  </motion.a>
                </motion.div>
              </div>

              {/* Right Column: Corporate Overview Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25 }}
                className="lg:col-span-5 w-full"
              >
                <div className="rounded-xl p-4 sm:p-6 bg-[#0f1115]/90 border border-white/[0.08] backdrop-blur-md shadow-xl hover:border-[#d87532]/40 transition-all duration-300">
                  <div className="flex flex-wrap items-center justify-between pb-3 border-b border-white/[0.06] font-mono text-[11px] sm:text-xs gap-1.5">
                    <div className="flex items-center gap-2 text-zinc-300">
                      <Radio className="size-3.5 text-[#d87532] animate-pulse shrink-0" />
                      <span className="font-semibold">EXECUTIVE DOSSIER</span>
                    </div>
                    <span className="text-[#d87532] font-medium text-[10px] sm:text-xs">SOVEREIGN GOVERNANCE</span>
                  </div>

                  <div className="space-y-3.5 my-3.5">
                    <div>
                      <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-0.5">
                        Operational Subsidiary
                      </div>
                      <div className="text-sm sm:text-base font-medium text-white flex items-center justify-between">
                        <span>SATYAM Metals LLC</span>
                        <span className="text-[9px] sm:text-[10px] font-mono text-[#d87532] bg-[#d87532]/10 px-2 py-0.5 rounded border border-[#d87532]/25">
                          FLORIDA, USA
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 mt-1 font-light leading-relaxed">
                        Transatlantic bulk cargo procurement specializing in deepwater HMS 1/2 and HBI parcels.
                      </p>
                    </div>

                    <div className="pt-3 border-t border-white/[0.06]">
                      <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-0.5">
                        Corporate Headquarters &amp; Trading
                      </div>
                      <div className="text-sm sm:text-base font-medium text-white flex items-center justify-between">
                        <span>SATYAM Scrap &amp; Waste LLC</span>
                        <span className="text-[9px] sm:text-[10px] font-mono text-[#d87532] bg-[#d87532]/10 px-2 py-0.5 rounded border border-[#d87532]/25">
                          DUBAI, UAE
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 mt-1 font-light leading-relaxed">
                        Executive governance, maritime charter coordination, and LME/CME risk hedging.
                      </p>
                    </div>

                    <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between font-mono text-xs">
                      <div>
                        <span className="text-zinc-500 block text-[9px]">VERIFIED TRACEABILITY</span>
                        <span className="text-emerald-400 font-semibold text-xs">100% ISRI AUDITED</span>
                      </div>
                      <div className="text-right">
                        <span className="text-zinc-500 block text-[9px]">CONTRACT DEFAULT RATE</span>
                        <span className="text-[#d87532] font-semibold text-xs">0.00% SOVEREIGN</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/[0.06] flex flex-wrap items-center justify-between text-[11px] font-mono text-zinc-400 gap-2">
                    <span className="flex items-center gap-1.5">
                      <Shield className="size-3.5 text-zinc-400 shrink-0" />
                      ISO 9001 &amp; 14001 Compliant
                    </span>
                    <span className="text-zinc-500">Ref: STYM-2026</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* 4 STAT CARDS: IN ONE PERFECTLY STRAIGHT HORIZONTAL LINE WITH ENTRANCE ANIMATION */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 pt-6 sm:pt-8 border-t border-white/[0.08] items-stretch"
            >
              {/* Stat 1 */}
              <motion.div
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className="rounded-xl p-3 sm:p-5 bg-[#0f1115]/90 border border-white/[0.08] hover:border-[#d87532]/40 transition-colors backdrop-blur-md flex flex-col justify-between shadow-lg"
              >
                <div>
                  <StatCounter target={52} suffix="+" />
                  <div className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-zinc-300 font-medium mt-1.5 sm:mt-2">
                    Discharge Ports
                  </div>
                </div>
                <div className="text-[10px] sm:text-[11px] text-zinc-500 font-mono mt-2 pt-2 border-t border-white/[0.04]">
                  Direct Asian &amp; European berths
                </div>
              </motion.div>

              {/* Stat 2 */}
              <motion.div
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className="rounded-xl p-3 sm:p-5 bg-[#0f1115]/90 border border-white/[0.08] hover:border-[#d87532]/40 transition-colors backdrop-blur-md flex flex-col justify-between shadow-lg"
              >
                <div>
                  <StatCounter target={500} suffix="K+" />
                  <div className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-zinc-300 font-medium mt-1.5 sm:mt-2">
                    Metric Tons
                  </div>
                </div>
                <div className="text-[10px] sm:text-[11px] text-zinc-500 font-mono mt-2 pt-2 border-t border-white/[0.04]">
                  High-yield furnace feedstock
                </div>
              </motion.div>

              {/* Stat 3 */}
              <motion.div
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className="rounded-xl p-3 sm:p-5 bg-[#0f1115]/90 border border-white/[0.08] hover:border-[#d87532]/40 transition-colors backdrop-blur-md flex flex-col justify-between shadow-lg"
              >
                <div>
                  <StatCounter target={35000} suffix=" MT" />
                  <div className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-zinc-300 font-medium mt-1.5 sm:mt-2">
                    Vessel DWT
                  </div>
                </div>
                <div className="text-[10px] sm:text-[11px] text-zinc-500 font-mono mt-2 pt-2 border-t border-white/[0.04]">
                  Handysize bulk maritime fleet
                </div>
              </motion.div>

              {/* Stat 4 */}
              <motion.div
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className="rounded-xl p-3 sm:p-5 bg-[#0f1115]/90 border border-white/[0.08] hover:border-[#d87532]/40 transition-colors backdrop-blur-md flex flex-col justify-between shadow-lg"
              >
                <div>
                  <StatCounter target={92} suffix="%" />
                  <div className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-zinc-300 font-medium mt-1.5 sm:mt-2">
                    CO₂ Abatement
                  </div>
                </div>
                <div className="text-[10px] sm:text-[11px] text-zinc-500 font-mono mt-2 pt-2 border-t border-white/[0.04]">
                  Versus primary ore mining
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 2. EXECUTIVE LEADERSHIP SHOWCASE (ANIMATED PROFILES)      */}
        {/* ========================================================= */}
        <section id="leadership" className="py-10 sm:py-20 lg:py-24 relative z-10 border-t border-white/[0.08]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-16"
            >
              <div>
                <span className="text-[11px] sm:text-xs font-mono tracking-widest text-[#d87532] uppercase block mb-1">
                  EXECUTIVE GOVERNANCE
                </span>
                <h2 className="text-2xl xs:text-3xl sm:text-4xl font-medium text-white tracking-tight leading-snug">
                  Visionary Leadership. <br />
                  <span className="text-zinc-500">Uncompromising Execution.</span>
                </h2>
              </div>

              <p className="max-w-md text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
                Direct boardroom governance. Every transactional hedge, quayside loading berth, and metallurgical specification is personally overseen by our executive partners.
              </p>
            </motion.div>

            {/* Profile 01: Annamalai Subbiah */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-stretch mb-10 sm:mb-20"
            >
              {/* Portrait */}
              <div className="lg:col-span-5 relative group">
                <div className="relative h-64 sm:h-96 lg:h-full min-h-[280px] sm:min-h-[340px] rounded-xl overflow-hidden shadow-xl bg-[#0f1115] border border-white/[0.08]">
                  <Image
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=80"
                    alt="Annamalai Subbiah - Managing Director"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-[0.92] contrast-[1.05]"
                  />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between font-mono text-[9px] sm:text-[10px] text-white z-10">
                    <span className="px-2 py-0.5 rounded bg-black/80 backdrop-blur-md border border-white/15">
                      BOARD ID: AS-9201
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#d87532] text-black font-semibold">
                      TENURE: 34 YRS
                    </span>
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-[#090a0c] via-black/20 to-transparent flex flex-col justify-end p-4 sm:p-6 z-10">
                    <span className="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-[#d87532] font-semibold mb-0.5">
                      FOUNDER &amp; MANAGING DIRECTOR
                    </span>
                    <h3 className="text-xl sm:text-2xl font-medium text-white tracking-tight">
                      Annamalai Subbiah
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-1.5 text-[9px] sm:text-[10px] font-mono text-zinc-300">
                      <span className="bg-black/60 px-2 py-0.5 rounded border border-white/10">ISRI Member</span>
                      <span className="bg-black/60 px-2 py-0.5 rounded border border-white/10">Transatlantic Charter Architect</span>
                      <span className="bg-black/60 px-2 py-0.5 rounded border border-white/10">Bulk HMS Specialist</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Narrative & Credentials */}
              <motion.div
                whileHover={{ y: -3, transition: { duration: 0.25 } }}
                className="lg:col-span-7 flex flex-col justify-between rounded-xl p-4 sm:p-8 bg-[#0f1115]/90 border border-white/[0.08] backdrop-blur-md shadow-xl hover:border-[#d87532]/40 transition-colors"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between pb-3 border-b border-white/[0.06] mb-4 sm:mb-5 font-mono text-[11px] sm:text-xs gap-1">
                    <span className="text-[#d87532] font-semibold">LEADERSHIP DOSSIER</span>
                    <span className="text-zinc-500">COMMODITY SOURCING &amp; CHARTERS</span>
                  </div>

                  <h4 className="text-lg sm:text-2xl font-medium text-white mb-2.5 sm:mb-3">
                    Architecting Continental Secondary Metal Corridors
                  </h4>

                  <p className="text-zinc-300 text-xs sm:text-sm font-light leading-relaxed mb-4">
                    With over three decades of metallurgical trading governance, Annamalai Subbiah transformed Satyam from a regional scrap aggregation house into a global maritime supply titan. His strategic foresight established dedicated quayside bulk berths in Tampa, Miami, and South America, guaranteeing uninterrupted supply lines to heavy industrial induction furnaces across Asia and the Middle East.
                  </p>

                  <blockquote className="border-l-2 border-[#d87532] pl-3 sm:pl-4 my-3 sm:my-4 italic text-zinc-200 text-xs sm:text-sm font-light bg-white/[0.02] py-2 sm:py-2.5 rounded-r-lg">
                    &ldquo;Secondary metallurgy is not simply trade arbitrage; it is sovereign industrial independence and resource longevity. When a vessel departs under our charter, our word is our bond.&rdquo;
                  </blockquote>

                  {/* Competencies */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 my-3 sm:my-4">
                    <div className="p-3 sm:p-3.5 rounded-lg bg-white/[0.02] border border-white/[0.06] hover:border-[#d87532]/30 transition-colors">
                      <div className="flex items-center gap-1.5 font-mono text-[11px] sm:text-xs text-[#d87532] font-semibold mb-1">
                        <CheckCircle2 className="size-3.5 shrink-0" />
                        <span>TRANSATLANTIC PROCUREMENT</span>
                      </div>
                      <p className="text-xs text-zinc-400 font-light">
                        Controlling coastal deep-draft yards loading up to 35,000 MT per vessel.
                      </p>
                    </div>

                    <div className="p-3 sm:p-3.5 rounded-lg bg-white/[0.02] border border-white/[0.06] hover:border-[#d87532]/30 transition-colors">
                      <div className="flex items-center gap-1.5 font-mono text-[11px] sm:text-xs text-[#d87532] font-semibold mb-1">
                        <CheckCircle2 className="size-3.5 shrink-0" />
                        <span>PRICE RISK HEDGING</span>
                      </div>
                      <p className="text-xs text-zinc-400 font-light">
                        Guaranteed symmetric pricing models shielding counterparties from market volatility.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-3 sm:pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2.5 font-mono text-[11px] sm:text-xs text-zinc-400">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span>34 YRS SERVICE</span>
                    <span>•</span>
                    <span className="text-[#d87532]">ZERO DEFAULT RECORD</span>
                  </div>
                  <span className="text-zinc-500 text-[10px] sm:text-[11px]">VERIFIED LEADERSHIP // SATYAM GROUP</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Profile 02: Aman Bansal */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-stretch"
            >
              {/* Narrative & Credentials */}
              <motion.div
                whileHover={{ y: -3, transition: { duration: 0.25 } }}
                className="lg:col-span-7 order-2 lg:order-1 flex flex-col justify-between rounded-xl p-4 sm:p-8 bg-[#0f1115]/90 border border-white/[0.08] backdrop-blur-md shadow-xl hover:border-[#d87532]/40 transition-colors"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between pb-3 border-b border-white/[0.06] mb-4 sm:mb-5 font-mono text-[11px] sm:text-xs gap-1">
                    <span className="text-[#d87532] font-semibold">LEADERSHIP DOSSIER</span>
                    <span className="text-zinc-500">OPERATIONS, TECHNOLOGY &amp; INFRASTRUCTURE</span>
                  </div>

                  <h4 className="text-lg sm:text-2xl font-medium text-white mb-2.5 sm:mb-3">
                    Modernizing Industrial Circularity with Precision Analytics
                  </h4>

                  <p className="text-zinc-300 text-xs sm:text-sm font-light leading-relaxed mb-4">
                    Aman Bansal spearheads Satyam’s international operations, technological modernization, and maritime charter integration. Combining modern industrial management with metallurgical rigor, he automated quayside sorting facilities, implemented handheld XRF chemical spectrometry checks on every cargo, and optimized Handysize bulk maritime logistics to achieve industry-leading turnarounds.
                  </p>

                  <blockquote className="border-l-2 border-[#d87532] pl-3 sm:pl-4 my-3 sm:my-4 italic text-zinc-200 text-xs sm:text-sm font-light bg-white/[0.02] py-2 sm:py-2.5 rounded-r-lg">
                    &ldquo;Technology is the catalyst that transforms raw industrial by-products into high-precision engineering feedstock. By embedding absolute transparency into chemistry and logistics, we forge partnerships that endure for decades.&rdquo;
                  </blockquote>

                  {/* Competencies */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 my-3 sm:my-4">
                    <div className="p-3 sm:p-3.5 rounded-lg bg-white/[0.02] border border-white/[0.06] hover:border-[#d87532]/30 transition-colors">
                      <div className="flex items-center gap-1.5 font-mono text-[11px] sm:text-xs text-[#d87532] font-semibold mb-1">
                        <CheckCircle2 className="size-3.5 shrink-0" />
                        <span>SPECTROMETRY &amp; ASSAY</span>
                      </div>
                      <p className="text-xs text-zinc-400 font-light">
                        Dual independent weighbridge certificates &amp; radiation screening on all dispatches.
                      </p>
                    </div>

                    <div className="p-3 sm:p-3.5 rounded-lg bg-white/[0.02] border border-white/[0.06] hover:border-[#d87532]/30 transition-colors">
                      <div className="flex items-center gap-1.5 font-mono text-[11px] sm:text-xs text-[#d87532] font-semibold mb-1">
                        <CheckCircle2 className="size-3.5 shrink-0" />
                        <span>AUTONOMOUS FLEET LOGISTICS</span>
                      </div>
                      <p className="text-xs text-zinc-400 font-light">
                        Real-time quayside crane telemetry and satellite bulk cargo tracking.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-3 sm:pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2.5 font-mono text-[11px] sm:text-xs text-zinc-400">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span>14 YRS SERVICE</span>
                    <span>•</span>
                    <span className="text-[#d87532]">100% SPEC ACCURACY</span>
                  </div>
                  <span className="text-zinc-500 text-[10px] sm:text-[11px]">VERIFIED LEADERSHIP // SATYAM GROUP</span>
                </div>
              </motion.div>

              {/* Portrait */}
              <div className="lg:col-span-5 order-1 lg:order-2 relative group">
                <div className="relative h-64 sm:h-96 lg:h-full min-h-[280px] sm:min-h-[340px] rounded-xl overflow-hidden shadow-xl bg-[#0f1115] border border-white/[0.08]">
                  <Image
                    src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1000&q=80"
                    alt="Aman Bansal - Director of Operations"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-[0.92] contrast-[1.05]"
                  />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between font-mono text-[9px] sm:text-[10px] text-white z-10">
                    <span className="px-2 py-0.5 rounded bg-black/80 backdrop-blur-md border border-white/15">
                      BOARD ID: AB-1402
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#d87532] text-black font-semibold">
                      TENURE: 14 YRS
                    </span>
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-[#090a0c] via-black/20 to-transparent flex flex-col justify-end p-4 sm:p-6 z-10">
                    <span className="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-[#d87532] font-semibold mb-0.5">
                      DIRECTOR OF OPERATIONS &amp; STRATEGY
                    </span>
                    <h3 className="text-xl sm:text-2xl font-medium text-white tracking-tight">
                      Aman Bansal
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-1.5 text-[9px] sm:text-[10px] font-mono text-zinc-300">
                      <span className="bg-black/60 px-2 py-0.5 rounded border border-white/10">Smart Logistics Architect</span>
                      <span className="bg-black/60 px-2 py-0.5 rounded border border-white/10">Automated Refineries</span>
                      <span className="bg-black/60 px-2 py-0.5 rounded border border-white/10">ESG Governance</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 3. 30-YEAR EVOLUTION TIMELINE (STAGGERED ANIMATIONS)       */}
        {/* ========================================================= */}
        <section id="growth" className="py-10 sm:py-20 lg:py-24 relative z-10 border-t border-white/[0.08]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl mb-8 sm:mb-16"
            >
              <span className="text-[11px] sm:text-xs font-mono tracking-widest text-[#d87532] uppercase block mb-1">
                CORPORATE EVOLUTION
              </span>
              <h2 className="text-2xl xs:text-3xl sm:text-4xl font-medium text-white tracking-tight leading-snug">
                Three Decades of Industrial Provenance.
              </h2>
              <p className="text-zinc-400 text-xs sm:text-sm font-light mt-2 leading-relaxed">
                Tracing our expansion from a regional metallic recovery firm to a multi-continent chartered shipping and secondary metals nexus.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
              {MILESTONES.map((m, idx) => {
                const Icon = m.icon;
                return (
                  <motion.div
                    key={m.year}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    whileHover={{ y: -4, transition: { duration: 0.2 } }}
                    className="rounded-xl p-4 sm:p-5 bg-[#0f1115]/85 border border-white/[0.08] hover:border-[#d87532]/40 transition-colors flex flex-col justify-between shadow-lg"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-2xl sm:text-3xl font-mono font-semibold text-[#d87532]">
                          {m.year}
                        </span>
                        <div className="size-8 rounded-lg bg-[#d87532]/10 border border-[#d87532]/25 flex items-center justify-center text-[#d87532]">
                          <Icon className="size-4" />
                        </div>
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 block mb-1">
                        {m.tag}
                      </span>
                      <h3 className="text-sm sm:text-base font-medium text-white mb-2">
                        {m.title}
                      </h3>
                      <p className="text-xs text-zinc-400 font-light leading-relaxed">
                        {m.desc}
                      </p>
                    </div>

                    <div className="pt-3 mt-4 border-t border-white/[0.06] text-[10px] font-mono text-zinc-500">
                      PHASE 0{idx + 1}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 4. GOVERNANCE PILLARS                                     */}
        {/* ========================================================= */}
        <section id="pillars-section" className="py-10 sm:py-20 lg:py-24 relative z-10 border-t border-white/[0.08]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl mb-8 sm:mb-12"
            >
              <span className="text-[11px] sm:text-xs font-mono tracking-widest text-[#d87532] uppercase block mb-1">
                GOVERNANCE &amp; PILLARS
              </span>
              <h2 className="text-2xl xs:text-3xl sm:text-4xl font-medium text-white tracking-tight leading-snug">
                Engineering Absolute Reliability.
              </h2>
              <p className="text-zinc-400 text-xs sm:text-sm font-light mt-2 leading-relaxed">
                The institutional principles that distinguish Satyam across transatlantic and Asian commodity markets.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {PILLARS.map((p, idx) => {
                const Icon = p.icon;
                return (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    whileHover={{ y: -4, transition: { duration: 0.2 } }}
                    className="rounded-xl p-4 sm:p-5 bg-[#0f1115]/85 border border-white/[0.08] hover:border-[#d87532]/40 transition-colors flex flex-col justify-between shadow-lg"
                  >
                    <div>
                      <div className="size-10 rounded-lg bg-[#d87532]/10 border border-[#d87532]/25 flex items-center justify-center text-[#d87532] mb-3 sm:mb-4">
                        <Icon className="size-5" />
                      </div>
                      <span className="text-[10px] font-mono text-[#d87532] uppercase tracking-wider block mb-1">
                        {p.tag}
                      </span>
                      <h3 className="text-sm sm:text-base font-medium text-white mb-1.5 sm:mb-2">
                        {p.title}
                      </h3>
                      <p className="text-xs text-zinc-400 font-light leading-relaxed">
                        {p.desc}
                      </p>
                    </div>

                    <div className="pt-3 mt-4 border-t border-white/[0.06] text-[10px] font-mono text-zinc-400 font-medium">
                      {p.badge}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 5. DIRECT BOARDROOM ACCESS (CTA)                          */}
        {/* ========================================================= */}
        <section id="partner" className="py-10 sm:py-20 lg:py-24 relative z-10 border-t border-white/[0.08] overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7 }}
              className="rounded-2xl bg-gradient-to-br from-[#12141a] via-[#0d0f14] to-[#090a0c] p-4 sm:p-8 md:p-12 border border-[#d87532]/30 relative overflow-hidden shadow-2xl"
            >
              <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-[#d87532]/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 max-w-2xl">
                <span className="inline-block text-[11px] sm:text-xs font-mono tracking-widest text-[#d87532] uppercase mb-1.5 sm:mb-2">
                  DIRECT BOARDROOM INQUIRY
                </span>

                <h2 className="text-xl xs:text-2xl sm:text-4xl font-medium text-white tracking-tight leading-snug mb-2 sm:mb-3">
                  Connect Directly with Executive Leadership.
                </h2>

                <p className="text-zinc-300 text-xs sm:text-sm font-light mb-5 sm:mb-6 leading-relaxed">
                  Initiate institutional scrap volume commitments, charter allocation requests, or ESG supply chain integration directly with our executive desk in Dubai and Florida.
                </p>

                {/* Inquiry Channel Selector Pills */}
                <div className="mb-4 sm:mb-5">
                  <div className="text-[10px] sm:text-[11px] font-mono text-zinc-400 uppercase tracking-wider mb-2">
                    SELECT STRATEGIC CORRIDOR:
                  </div>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {[
                      "Institutional Scrap Procurement",
                      "Bulk Maritime Charter Allocation",
                      "Executive Metallurgy ESG Partnership",
                    ].map((item) => (
                      <motion.button
                        key={item}
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedInquiry(item)}
                        className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-mono transition-colors cursor-pointer ${
                          selectedInquiry === item
                            ? "bg-[#d87532] text-black font-semibold shadow-md shadow-[#d87532]/25"
                            : "bg-white/[0.05] text-zinc-300 border border-white/10 hover:border-white/25"
                        }`}
                      >
                        {item}
                      </motion.button>
                    ))}
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter institutional or corporate email"
                    className="w-full px-3.5 sm:px-4 py-2.5 rounded-lg text-white bg-black/50 border border-white/15 placeholder-zinc-500 focus:outline-none focus:border-[#d87532] flex-1 text-xs sm:text-sm"
                  />
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-lg text-black font-semibold bg-[#d87532] hover:bg-[#e88542] transition-colors text-xs sm:text-sm inline-flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-[#d87532]/20"
                  >
                    <span>Transmit to Board</span>
                    <Send className="size-3.5" />
                  </motion.button>
                </form>

                {formSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3 text-emerald-400 text-xs font-mono flex items-center gap-2"
                  >
                    <CheckCircle2 className="size-4" />
                    <span>Dossier dispatched. Our executive desk will connect with you within 12 business hours.</span>
                  </motion.div>
                )}

                <div className="pt-4 sm:pt-5 mt-4 sm:mt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2.5 font-mono text-[10px] sm:text-[11px] text-zinc-500">
                  <span>DISPATCH PROTOCOL // 256-BIT ENCRYPTED</span>
                  <span>DUBAI (GMT+4) · FLORIDA (EST)</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Global Footer */}
        <SatyamFooter />
      </div>
    </SmoothScroll>
  );
}
