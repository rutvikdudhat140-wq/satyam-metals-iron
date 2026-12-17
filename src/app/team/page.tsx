"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import * as THREE from "three";
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  HardHat,
  Mail,
  MapPin,
  Send,
  ShieldCheck,
  Users,
  Compass,
  Building2,
  Anchor,
  Flame,
} from "lucide-react";
import { SatyamNav } from "@/components/experience/SatyamNav";
import { SatyamCursor } from "@/components/experience/SatyamCursor";
import { SatyamFooter } from "@/components/experience/SatyamFooter";
import { SmoothScroll } from "@/components/common/SmoothScroll";

// =========================================================================
// 1. INTERACTIVE 3D WEBGL AMBER PARTICLES CANVAS (TEAM BG ANIMATION)
// =========================================================================
function TeamThreeBackground() {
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

    // Dual-Zone Metallic Dust: Amber Sparks + Platinum Highlights
    const particleCount = isMobile ? 320 : 700;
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

    // Elegant Floating Geometric Crystal Polyhedra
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

    const onWindowResize = () => {
      windowHalfX = window.innerWidth / 2;
      windowHalfY = window.innerHeight / 2;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    const onDocumentMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX - windowHalfX) * 0.1;
      mouseY = (event.clientY - windowHalfY) * 0.1;
    };

    window.addEventListener("resize", onWindowResize);
    window.addEventListener("mousemove", onDocumentMouseMove);

    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (document.hidden) return;

      camera.position.x += (mouseX - camera.position.x) * 0.035;
      camera.position.y += (-mouseY - camera.position.y) * 0.035;
      camera.lookAt(scene.position);

      particles.rotation.y += 0.0005;
      particles.rotation.x += 0.00012;

      const time = Date.now();
      floatObjects.forEach((obj) => {
        obj.rotation.x += obj.userData.rotSpeedX;
        obj.rotation.y += obj.userData.rotSpeedY;
        obj.position.y =
          obj.userData.baseY +
          Math.sin(time * 0.0016 * obj.userData.floatSpeed) * 26;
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
// 2. LIVE ANIMATED METRIC COUNTER
// =========================================================================
function MetricCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const doneRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !doneRef.current) {
          doneRef.current = true;
          const steps = 36;
          const inc = target / steps;
          let cur = 0;
          const timer = setInterval(() => {
            cur += inc;
            if (cur >= target) {
              setVal(target);
              clearInterval(timer);
            } else {
              setVal(Math.ceil(cur));
            }
          }, 30);
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="flex items-baseline flex-wrap">
      <span className="text-xl xs:text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white font-mono">
        {val.toLocaleString()}
      </span>
      <span className="text-[#d87532] ml-1 font-mono font-semibold text-base sm:text-xl">{suffix}</span>
    </div>
  );
}

// =========================================================================
// 3. TEAM DATA
// =========================================================================
interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: "executive" | "maritime" | "metallurgy" | "trading";
  deskId: string;
  location: string;
  image: string;
  tenure: string;
  bio: string;
  credentials: string[];
  metrics: { label: string; value: string };
  email: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "annamalai",
    name: "Annamalai Subbiah",
    role: "Founder & Managing Director",
    department: "executive",
    deskId: "DESK // EXE-01",
    location: "Dubai & Florida",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    tenure: "34 Years",
    bio: "Pioneered transatlantic secondary metallic corridors connecting US deepwater berths directly to industrial induction furnaces across Asia.",
    credentials: ["ISRI Active Member", "Bulk Fleet Architect", "Zero-Default Record"],
    metrics: { label: "Volume Traded", value: "2.4M+ MT" },
    email: "subbiah@satyammetals.com",
  },
  {
    id: "aman",
    name: "Aman Bansal",
    role: "Director of Global Operations",
    department: "executive",
    deskId: "DESK // EXE-02",
    location: "Dubai Corporate HQ",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
    tenure: "14 Years",
    bio: "Directs automated terminal operations, handheld XRF spectrometry verification, and international derivative commodity risk management.",
    credentials: ["Automated Terminals", "XRF Analytics", "ESG Governance"],
    metrics: { label: "Daily Throughput", value: "4,000 MT/Day" },
    email: "aman@satyammetals.com",
  },
  {
    id: "marco",
    name: "Capt. Marco Rossi",
    role: "Handysize Fleet Master",
    department: "maritime",
    deskId: "DESK // MAR-03",
    location: "Tampa & Latin America",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
    tenure: "22 Years",
    bio: "Supervises chartered Handysize bulk vessels, quayside crane loading sequencing, and transatlantic ballast passages.",
    credentials: ["Master Mariner 3000 GT", "Bulk Cargo Specialist", "Port Safety Auditor"],
    metrics: { label: "Max Vessel DWT", value: "35,000 MT" },
    email: "maritime@satyammetals.com",
  },
  {
    id: "rajesh",
    name: "Dr. Rajesh Nair",
    role: "Chief Metallurgist & Assay Lead",
    department: "metallurgy",
    deskId: "DESK // LAB-04",
    location: "Kandla Lab & Dubai",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80",
    tenure: "18 Years",
    bio: "Leads optical spectrometry, radiation testing, and chemical provenance certification for ISRI ferrous & non-ferrous specifications.",
    credentials: ["Ph.D. Metallurgy", "XRF Spectrometry", "ISO 17025 Certified"],
    metrics: { label: "Assay Accuracy", value: "99.98%" },
    email: "assay@satyammetals.com",
  },
  {
    id: "elena",
    name: "Elena Vance",
    role: "Director of European Logistics",
    department: "maritime",
    deskId: "DESK // LOG-05",
    location: "Rotterdam & Antwerp",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
    tenure: "12 Years",
    bio: "Coordinates European Union waste shipment compliance (EU 2008/98/EC), customs telemetry, and green inland barge logistics.",
    credentials: ["EU Waste Directives", "Barge Logistics", "Green Supply Chain"],
    metrics: { label: "EU Audited Parcels", value: "1,200+ Ships" },
    email: "europe@satyammetals.com",
  },
  {
    id: "michael",
    name: "Michael Chen",
    role: "Head of Secondary Smelting",
    department: "metallurgy",
    deskId: "DESK // LAB-06",
    location: "Southeast Asia & Dubai",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
    tenure: "15 Years",
    bio: "Engineers high-temperature rotary smelting recovery, slag aggregate reclamation, and closed-loop filtration for near-zero emissions.",
    credentials: ["Rotary Smelting", "Slag Reclamation", "Emissions Abatement"],
    metrics: { label: "CO₂ Reduction", value: "-92% CO₂" },
    email: "smelting@satyammetals.com",
  },
  {
    id: "tariq",
    name: "Tariq Al-Mansoor",
    role: "Senior Commodity Sourcing Lead",
    department: "trading",
    deskId: "DESK // TRD-07",
    location: "Dubai Corporate HQ",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
    tenure: "11 Years",
    bio: "Structures long-term off-take contracts with regional steel induction mills, coordinating physical spot and annual volume hedging.",
    credentials: ["LME Derivatives", "Symmetric Contracts", "GCC Mill Relations"],
    metrics: { label: "Active Contracts", value: "85+ Mills" },
    email: "tariq@satyammetals.com",
  },
  {
    id: "david",
    name: "David Reynolds",
    role: "Director of Americas Sourcing",
    department: "trading",
    deskId: "DESK // TRD-08",
    location: "Tampa & Latin America",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80",
    tenure: "19 Years",
    bio: "Manages procurement networks across 40+ coastal yard partners in the Americas, ensuring continuous quayside inventory flow.",
    credentials: ["Yard Aggregation", "Hydraulic Shearing", "Breakbulk Logistics"],
    metrics: { label: "Yard Capacity", value: "350K MT/Yr" },
    email: "david@satyammetals.com",
  },
];

const DEPARTMENTS = [
  { id: "all", label: "All Specialists", icon: Users },
  { id: "executive", label: "Executive Board", icon: Building2 },
  { id: "maritime", label: "Maritime & Fleet", icon: Anchor },
  { id: "metallurgy", label: "Metallurgy & Labs", icon: Flame },
  { id: "trading", label: "Commodity Trading", icon: Compass },
] as const;

export default function TeamPage() {
  const [filter, setFilter] = useState<typeof DEPARTMENTS[number]["id"]>("all");
  const [careerEmail, setCareerEmail] = useState("");
  const [careerSubmitted, setCareerSubmitted] = useState(false);

  const filteredMembers =
    filter === "all"
      ? TEAM_MEMBERS
      : TEAM_MEMBERS.filter((m) => m.department === filter);

  const handleCareerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCareerSubmitted(true);
    setCareerEmail("");
    setTimeout(() => setCareerSubmitted(false), 5000);
  };

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-[#090a0c] text-[#f4f4f5] antialiased selection:bg-[#d87532] selection:text-black font-sans relative overflow-x-hidden">
        {/* 3D WebGL Background Canvas with Interactive Amber Particles */}
        <TeamThreeBackground />

        {/* Subtle Ambient Lighting Pools */}
        <div className="fixed top-16 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[450px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(216,117,50,0.14),transparent_70%)] pointer-events-none z-[2]" />
        <div className="fixed bottom-0 right-0 w-[500px] h-[400px] bg-[radial-gradient(circle_at_bottom_right,rgba(216,117,50,0.08),transparent_70%)] pointer-events-none z-[2]" />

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
              <span className="text-zinc-300 font-medium tracking-wider uppercase">SATYAM GROUP // ASSET REGISTER</span>
              <span className="text-zinc-600 hidden md:inline">|</span>
              <span className="text-[#d87532] hidden md:inline font-mono">450+ COMMODITY &amp; MARITIME EXPERTS</span>
            </div>

            <div className="flex items-center gap-2 text-[10px] sm:text-[11px]">
              <span className="text-zinc-400 hidden xs:inline">DUBAI · TAMPA · ROTTERDAM · KANDLA</span>
              <span className="inline-flex items-center rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-medium text-[#d87532]">
                ACTIVE
              </span>
            </div>
          </div>
        </motion.div>

        {/* ========================================================= */}
        {/* 1. HERO SECTION & PERFECTLY ALIGNED STAT MATRIX           */}
        {/* ========================================================= */}
        <section className="relative pt-6 sm:pt-16 pb-12 sm:pb-20 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            {/* Back Link */}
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

            {/* Header Content with Staggered Motion */}
            <div className="max-w-3xl mb-8 sm:mb-14">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d87532]/10 border border-[#d87532]/25 text-[#d87532] text-[11px] sm:text-xs font-mono tracking-widest uppercase mb-4"
              >
                <Users className="size-3.5" />
                <span>GLOBAL WORKFORCE &amp; GOVERNANCE</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="text-2xl xs:text-3xl sm:text-5xl lg:text-6xl font-medium text-white tracking-tight leading-[1.1] mb-4 sm:mb-5"
              >
                The Minds Behind <br />
                <span className="bg-gradient-to-r from-[#d87532] via-[#f7931e] to-white bg-clip-text text-transparent">
                  Secondary Metallurgical Execution.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-xs sm:text-base md:text-lg text-zinc-300 font-light leading-relaxed"
              >
                Meet the master mariners, certified metallurgical assayers, commodity risk directors, and quayside terminal superintendents guaranteeing certified secondary metal delivery across 52 international seaports.
              </motion.p>
            </div>

            {/* 4 STAT CARDS: IN ONE PERFECTLY STRAIGHT HORIZONTAL LINE WITH HOVER MOTION */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 pt-6 sm:pt-8 border-t border-white/[0.08] items-stretch"
            >
              {/* Card 1 */}
              <motion.div
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="rounded-xl p-3 sm:p-5 bg-[#0f1115]/90 border border-white/[0.08] hover:border-[#d87532]/40 transition-colors backdrop-blur-md flex flex-col justify-between shadow-lg"
              >
                <div>
                  <MetricCounter target={450} suffix="+" />
                  <div className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-zinc-300 font-medium mt-1.5 sm:mt-2">
                    Global Specialists
                  </div>
                </div>
                <div className="text-[10px] sm:text-[11px] text-zinc-500 font-mono mt-2 pt-2 border-t border-white/[0.04]">
                  Traders, engineers &amp; crew
                </div>
              </motion.div>

              {/* Card 2 */}
              <motion.div
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="rounded-xl p-3 sm:p-5 bg-[#0f1115]/90 border border-white/[0.08] hover:border-[#d87532]/40 transition-colors backdrop-blur-md flex flex-col justify-between shadow-lg"
              >
                <div>
                  <MetricCounter target={34} suffix=" YRS" />
                  <div className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-zinc-300 font-medium mt-1.5 sm:mt-2">
                    Operational Pedigree
                  </div>
                </div>
                <div className="text-[10px] sm:text-[11px] text-zinc-500 font-mono mt-2 pt-2 border-t border-white/[0.04]">
                  Unbroken stewardship
                </div>
              </motion.div>

              {/* Card 3 */}
              <motion.div
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="rounded-xl p-3 sm:p-5 bg-[#0f1115]/90 border border-white/[0.08] hover:border-[#d87532]/40 transition-colors backdrop-blur-md flex flex-col justify-between shadow-lg"
              >
                <div>
                  <MetricCounter target={52} suffix="" />
                  <div className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-zinc-300 font-medium mt-1.5 sm:mt-2">
                    Connected Seaports
                  </div>
                </div>
                <div className="text-[10px] sm:text-[11px] text-zinc-500 font-mono mt-2 pt-2 border-t border-white/[0.04]">
                  Dedicated quayside berths
                </div>
              </motion.div>

              {/* Card 4 */}
              <motion.div
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="rounded-xl p-3 sm:p-5 bg-[#0f1115]/90 border border-white/[0.08] hover:border-[#d87532]/40 transition-colors backdrop-blur-md flex flex-col justify-between shadow-lg"
              >
                <div>
                  <MetricCounter target={100} suffix="%" />
                  <div className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-zinc-300 font-medium mt-1.5 sm:mt-2">
                    Safety &amp; Compliance
                  </div>
                </div>
                <div className="text-[10px] sm:text-[11px] text-zinc-500 font-mono mt-2 pt-2 border-t border-white/[0.04]">
                  ISO 45001 &amp; zero lost-time
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 2. TEAM ROSTER: ANIMATED COMPACT CARDS WITH HOVER LIFT    */}
        {/* ========================================================= */}
        <section id="roster" className="py-10 sm:py-16 md:py-20 relative z-10 border-t border-white/[0.08]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            {/* Filter Navigation Bar (shadcn Tabs Style with spring indicator) */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-6 mb-5 sm:mb-10"
            >
              <div>
                <span className="text-[10px] sm:text-xs font-mono tracking-widest text-[#d87532] uppercase block mb-0.5 sm:mb-1">
                  OPERATIONAL ROSTER
                </span>
                <h2 className="text-lg sm:text-2xl md:text-3xl font-medium text-white tracking-tight">
                  Specialized Global Desks.
                </h2>
              </div>

              {/* Compact Responsive Tabs Container */}
              <div className="flex items-center gap-1 p-0.5 sm:p-1 rounded-xl bg-zinc-950/80 border border-white/10 backdrop-blur-md max-w-full overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                {DEPARTMENTS.map((dept) => {
                  const Icon = dept.icon;
                  const isActive = filter === dept.id;
                  return (
                    <motion.button
                      key={dept.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setFilter(dept.id)}
                      className={`relative px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[10px] sm:text-xs font-mono transition-colors duration-200 flex items-center gap-1 sm:gap-1.5 cursor-pointer shrink-0 whitespace-nowrap ${
                        isActive
                          ? "text-black font-semibold"
                          : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="activeTeamTab"
                          className="absolute inset-0 bg-[#d87532] rounded-lg shadow-md shadow-[#d87532]/30"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10 flex items-center gap-1 sm:gap-1.5">
                        <Icon className="size-3 sm:size-3.5 shrink-0" />
                        <span>{dept.label}</span>
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>

            {/* Team Roster Grid: Compact 4 Columns on Desktop with Staggered Motion */}
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
              <AnimatePresence mode="popLayout">
                {filteredMembers.map((member, idx) => (
                  <motion.div
                    key={member.id}
                    layout
                    initial={{ opacity: 0, y: 25, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2 } }}
                    transition={{
                      duration: 0.45,
                      delay: Math.min(idx * 0.06, 0.35),
                      ease: [0.25, 0.1, 0.25, 1],
                    }}
                    whileHover={{
                      y: -6,
                      transition: { duration: 0.25, ease: "easeOut" },
                    }}
                    className="group rounded-xl p-3 sm:p-4 bg-[#0f1115]/85 border border-white/[0.08] hover:border-[#d87532]/60 hover:bg-[#13161c] transition-colors duration-300 flex flex-col justify-between shadow-md hover:shadow-2xl hover:shadow-[#d87532]/15 relative overflow-hidden"
                  >
                    {/* Subtle Top Accent Glow on Hover */}
                    <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#d87532]/0 to-transparent group-hover:via-[#d87532]/70 transition-all duration-500" />

                    <div>
                      {/* Compact Image Container with Hover Zoom */}
                      <div className="relative h-44 sm:h-48 w-full rounded-lg overflow-hidden mb-3 bg-zinc-900 border border-white/[0.06]">
                        <Image
                          src={member.image}
                          alt={member.name}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover object-center group-hover:scale-106 transition-transform duration-700 filter brightness-[0.92] contrast-[1.05]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0f1115] via-transparent to-black/35 pointer-events-none" />

                        {/* Top Badges */}
                        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between font-mono text-[9px] z-10">
                          <span className="px-2 py-0.5 rounded bg-black/80 backdrop-blur-md border border-white/15 text-zinc-300 font-medium">
                            {member.deskId}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-[#d87532] text-black font-semibold shadow-sm">
                            {member.tenure}
                          </span>
                        </div>

                        {/* Bottom Location Pill */}
                        <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center gap-1 font-mono text-[10px] text-zinc-300 z-10 bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded border border-white/10 w-fit">
                          <MapPin className="size-3 text-[#d87532]" />
                          <span>{member.location}</span>
                        </div>
                      </div>

                      {/* Member Info */}
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#d87532] font-semibold block mb-0.5">
                          {member.department.toUpperCase()} SPECIALIST
                        </span>
                        <h3 className="text-base sm:text-lg font-medium text-white group-hover:text-[#d87532] transition-colors leading-snug">
                          {member.name}
                        </h3>
                        <div className="text-xs text-zinc-400 font-mono mt-0.5 mb-2 line-clamp-1">
                          {member.role}
                        </div>

                        <p className="text-zinc-400 text-xs font-light leading-relaxed mb-3 line-clamp-2">
                          {member.bio}
                        </p>

                        {/* Credentials Pills */}
                        <div className="flex flex-wrap gap-1 mb-3">
                          {member.credentials.slice(0, 2).map((cred, i) => (
                            <span
                              key={i}
                              className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] text-[9px] font-mono text-zinc-300"
                            >
                              {cred}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Bottom Metric & Mail Button */}
                    <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between font-mono">
                      <div>
                        <span className="text-zinc-500 block text-[9px] uppercase tracking-wider">
                          {member.metrics.label}
                        </span>
                        <span className="text-white font-medium text-xs">
                          {member.metrics.value}
                        </span>
                      </div>

                      <motion.a
                        whileHover={{ scale: 1.15, rotate: 5 }}
                        whileTap={{ scale: 0.92 }}
                        href={`mailto:${member.email}`}
                        className="size-7 rounded-md bg-white/[0.05] border border-white/10 flex items-center justify-center text-zinc-300 hover:text-black hover:bg-[#d87532] hover:border-[#d87532] transition-colors"
                        title={`Send inquiry to ${member.name}`}
                      >
                        <Mail className="size-3.5" />
                      </motion.a>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 3. SAFETY, CULTURE & AUDITED WELFARE FRAMEWORK             */}
        {/* ========================================================= */}
        <section id="safety-section" className="py-10 sm:py-20 lg:py-24 relative z-10 border-t border-white/[0.08]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl mb-8 sm:mb-12"
            >
              <span className="text-[11px] sm:text-xs font-mono tracking-widest text-[#d87532] uppercase block mb-1.5 sm:mb-2">
                STANDARDS &amp; WELFARE
              </span>
              <h2 className="text-2xl xs:text-3xl sm:text-4xl font-medium text-white tracking-tight leading-snug">
                Zero Compromise on Operational Safety.
              </h2>
              <p className="text-zinc-400 text-xs sm:text-sm font-light mt-2 sm:mt-3 leading-relaxed">
                Operating heavy hydraulic shears, automated optical sorters, and 35,000 MT bulk vessels requires institutional discipline and certified welfare protocols.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-6">
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: 0 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="p-4 sm:p-6 rounded-xl bg-[#0f1115]/80 border border-white/[0.08] hover:border-[#d87532]/40 transition-colors shadow-lg"
              >
                <div className="size-10 sm:size-11 rounded-lg bg-[#d87532]/10 border border-[#d87532]/30 flex items-center justify-center text-[#d87532] mb-3 sm:mb-4">
                  <HardHat className="size-5" />
                </div>
                <h3 className="text-base sm:text-lg font-medium text-white mb-1.5 sm:mb-2">ISO 45001 Certified</h3>
                <p className="text-zinc-400 text-xs sm:text-sm font-light leading-relaxed">
                  Hazard mitigation procedures enforced across all coastal scrap processing yards, heavy shear units, and quayside bulk cranes.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: 0.1 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="p-4 sm:p-6 rounded-xl bg-[#0f1115]/80 border border-white/[0.08] hover:border-[#d87532]/40 transition-colors shadow-lg"
              >
                <div className="size-10 sm:size-11 rounded-lg bg-[#d87532]/10 border border-[#d87532]/30 flex items-center justify-center text-[#d87532] mb-3 sm:mb-4">
                  <ShieldCheck className="size-5" />
                </div>
                <h3 className="text-base sm:text-lg font-medium text-white mb-1.5 sm:mb-2">Radiation &amp; Toxin Screening</h3>
                <p className="text-zinc-400 text-xs sm:text-sm font-light leading-relaxed">
                  Every inbound trailer and vessel cargo passes through portal monitor radiation detectors, safeguarding foundry furnaces and worker health.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: 0.2 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="p-4 sm:p-6 rounded-xl bg-[#0f1115]/80 border border-white/[0.08] hover:border-[#d87532]/40 transition-colors shadow-lg"
              >
                <div className="size-10 sm:size-11 rounded-lg bg-[#d87532]/10 border border-[#d87532]/30 flex items-center justify-center text-[#d87532] mb-3 sm:mb-4">
                  <Award className="size-5" />
                </div>
                <h3 className="text-base sm:text-lg font-medium text-white mb-1.5 sm:mb-2">Fair Wage &amp; Crew Welfare</h3>
                <p className="text-zinc-400 text-xs sm:text-sm font-light leading-relaxed">
                  Committed to certified marine crew accommodations, fair wage governance, and verified PPE equipment for every quayside specialist.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 4. CAREER & TALENT INVITATION SECTION                      */}
        {/* ========================================================= */}
        <section id="careers" className="py-10 sm:py-20 lg:py-24 relative z-10 border-t border-white/[0.08] overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7 }}
              className="rounded-2xl bg-gradient-to-br from-[#12141a] via-[#0d0f14] to-[#090a0c] p-4 sm:p-8 md:p-12 border border-[#d87532]/30 relative overflow-hidden shadow-2xl"
            >
              <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-[#d87532]/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 max-w-2xl">
                <span className="inline-block text-[11px] sm:text-xs font-mono tracking-widest text-[#d87532] uppercase mb-1.5 sm:mb-2">
                  JOIN OUR GLOBAL DESKS
                </span>

                <h2 className="text-xl xs:text-2xl sm:text-4xl font-medium text-white tracking-tight leading-snug mb-2 sm:mb-3">
                  Expand With Us in Global Metallurgy.
                </h2>

                <p className="text-zinc-300 text-xs sm:text-sm font-light mb-5 sm:mb-6 leading-relaxed">
                  We are constantly expanding our maritime charter operations, chemical spectrometry labs, and commercial trading desks in Dubai, Florida, and Rotterdam.
                </p>

                <form onSubmit={handleCareerSubmit} className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="email"
                    required
                    value={careerEmail}
                    onChange={(e) => setCareerEmail(e.target.value)}
                    placeholder="Enter your professional email"
                    className="w-full px-3.5 sm:px-4 py-2.5 rounded-lg text-white bg-black/50 border border-white/15 placeholder-zinc-500 focus:outline-none focus:border-[#d87532] flex-1 text-xs sm:text-sm"
                  />
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-lg text-black font-semibold bg-[#d87532] hover:bg-[#e88542] transition-colors text-xs sm:text-sm inline-flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-[#d87532]/20"
                  >
                    <span>Request Career Packet</span>
                    <Send className="size-3.5" />
                  </motion.button>
                </form>

                {careerSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3 text-emerald-400 text-xs font-mono flex items-center gap-2"
                  >
                    <CheckCircle2 className="size-4" />
                    <span>Packet dispatched. Our talent director will connect with you shortly.</span>
                  </motion.div>
                )}

                <div className="pt-4 sm:pt-5 mt-4 sm:mt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2.5 font-mono text-[10px] sm:text-[11px] text-zinc-500">
                  <span>EQUAL OPPORTUNITY HR GOVERNANCE</span>
                  <span>DUBAI · FLORIDA · ROTTERDAM</span>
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
