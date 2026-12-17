"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RotateCw } from "lucide-react";

interface Metal3DViewerProps {
  category?: string; // "ferrous" | "nonferrous" | "alloy" | "base"
  className?: string;
}

const METAL_PROPERTIES = {
  ferrous: {
    name: "HEAVY STRUCTURAL STEEL (HMS 1&2)",
    grade: "ISRI 200-202 CONFORMING",
    density: "7.85 g/cm³",
    meltPoint: "1,538°C (2,800°F)",
    purity: "Fe > 98.4%",
    color: 0x242830,
    emissive: 0x050608,
    roughness: 0.28,
    metalness: 0.96,
    wireColor: 0x4a5568,
  },
  nonferrous: {
    name: "MILLBERRY COPPER / BILLET",
    grade: "ISRI BERRY / BIR AUDITED",
    density: "8.96 g/cm³",
    meltPoint: "1,085°C (1,984°F)",
    purity: "Cu > 99.95%",
    color: 0xb85820,
    emissive: 0x250b00,
    roughness: 0.18,
    metalness: 0.92,
    wireColor: 0xe0783a,
  },
  alloy: {
    name: "FERRO-SILICO MANGANESE",
    grade: "FURNACE MASTER ADDITIVE",
    density: "6.10 g/cm³",
    meltPoint: "1,260°C (2,300°F)",
    purity: "Mn 60-65% / Si 14-17%",
    color: 0x3d434d,
    emissive: 0x0c0f14,
    roughness: 0.35,
    metalness: 0.9,
    wireColor: 0x718096,
  },
  base: {
    name: "REFINED ALUMINIUM INGOT",
    grade: "A-356.2 / 99.7% PURITY",
    density: "2.70 g/cm³",
    meltPoint: "660°C (1,220°F)",
    purity: "Al > 99.7%",
    color: 0xd8dde4,
    emissive: 0x11161d,
    roughness: 0.15,
    metalness: 0.98,
    wireColor: 0xffffff,
  },
};

export function Metal3DViewer({ category = "ferrous", className = "" }: Metal3DViewerProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isInteracting, setIsInteracting] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);

  const activeCategory = (category in METAL_PROPERTIES
    ? category
    : "ferrous") as keyof typeof METAL_PROPERTIES;
  const metal = METAL_PROPERTIES[activeCategory];

  useEffect(() => {
    if (typeof window === "undefined" || !mountRef.current) return;

    const container = mountRef.current;
    const width = container.clientWidth || 400;
    const height = container.clientHeight || 300;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 1.2, 5.2);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // 2. High-End Studio Lighting (Industrial Metallic Showcase)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(5, 8, 4);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x90cdf4, 1.4);
    fillLight.position.set(-6, -3, 3);
    scene.add(fillLight);

    const warmUnderGlow = new THREE.PointLight(0xd87532, 2.2, 10);
    warmUnderGlow.position.set(0, -3, 1);
    scene.add(warmUnderGlow);

    // 3. 3D Metal Object Geometry (Chamfered Precision Billet / Ingot)
    const metalGroup = new THREE.Group();
    scene.add(metalGroup);

    // Main Ingot Block
    const ingotGeo = new THREE.BoxGeometry(2.4, 1.1, 1.6);
    const ingotMat = new THREE.MeshStandardMaterial({
      color: metal.color,
      emissive: metal.emissive,
      roughness: metal.roughness,
      metalness: metal.metalness,
      envMapIntensity: 1.5,
    });
    const ingotMesh = new THREE.Mesh(ingotGeo, ingotMat);
    metalGroup.add(ingotMesh);

    // Laser Chamfer Wireframe Edge Accent
    const edgesGeo = new THREE.EdgesGeometry(ingotGeo);
    const edgesMat = new THREE.LineBasicMaterial({
      color: metal.wireColor,
      transparent: true,
      opacity: 0.45,
      linewidth: 1,
    });
    const wireframe = new THREE.LineSegments(edgesGeo, edgesMat);
    metalGroup.add(wireframe);

    // Floating Sparks / Micro Sparkle Particle Cloud
    const particleCount = 40;
    const particleGeo = new THREE.BufferGeometry();
    const particlePos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePos[i] = (Math.random() - 0.5) * 4.5;
      particlePos[i + 1] = (Math.random() - 0.5) * 3.5;
      particlePos[i + 2] = (Math.random() - 0.5) * 4.5;
    }
    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePos, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xd87532,
      size: 0.045,
      transparent: true,
      opacity: 0.6,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Interactive Drag Controls
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;
    let velX = 0;
    let velY = 0;

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      setIsInteracting(true);
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - prevMouseX;
      const deltaY = e.clientY - prevMouseY;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;

      velX = deltaX * 0.005;
      velY = deltaY * 0.005;

      metalGroup.rotation.y += velX;
      metalGroup.rotation.x += velY;
    };

    const onMouseUp = () => {
      isDragging = false;
      setIsInteracting(false);
    };

    // Touch Support for Mobile
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDragging = true;
        setIsInteracting(true);
        prevMouseX = e.touches[0].clientX;
        prevMouseY = e.touches[0].clientY;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!isDragging || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - prevMouseX;
      const deltaY = e.touches[0].clientY - prevMouseY;
      prevMouseX = e.touches[0].clientX;
      prevMouseY = e.touches[0].clientY;

      velX = deltaX * 0.005;
      velY = deltaY * 0.005;

      metalGroup.rotation.y += velX;
      metalGroup.rotation.x += velY;
    };

    const onTouchEnd = () => {
      isDragging = false;
      setIsInteracting(false);
    };

    container.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    container.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd);

    // Responsive Resize Observer
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    // 4. Animation Loop with Viewport Visibility Observer (Saves GPU/CPU when not scrolled in view)
    let isVisible = true;
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(container);

    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!isVisible) return; // Skip rendering when off screen
      clock.getDelta();

      // Inertia & Auto-Rotation
      if (!isDragging) {
        velX *= 0.95;
        velY *= 0.95;
        metalGroup.rotation.y += velX;
        metalGroup.rotation.x += velY;

        if (autoRotate) {
          metalGroup.rotation.y += 0.008;
          metalGroup.position.y = Math.sin(clock.getElapsedTime() * 1.5) * 0.08;
        }
      }

      // Sparkle drift
      particles.rotation.y += 0.002;

      renderer.render(scene, camera);
    };
    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animId);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      container.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      container.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      ingotGeo.dispose();
      ingotMat.dispose();
      edgesGeo.dispose();
      edgesMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, [category, metal, autoRotate]);

  return (
    <div className={`relative w-full h-full min-h-[300px] flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-b from-[#14171d] to-[#0a0c10] border border-white/10 select-none ${className}`}>
      {/* 3D WebGL Canvas Viewport */}
      <div
        ref={mountRef}
        className="absolute inset-0 cursor-grab active:cursor-grabbing z-0"
        title="Click and drag to rotate 3D metal model"
      />

      {/* Top Floating Telemetry & Controls */}
      <div className="relative z-10 p-4 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d87532] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#d87532]" />
          </span>
          <span className="font-mono text-[10px] text-zinc-300 uppercase tracking-widest bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10">
            3D REAL-TIME INSPECTOR
          </span>
        </div>

        <button
          onClick={() => setAutoRotate(!autoRotate)}
          type="button"
          className="pointer-events-auto p-1.5 rounded-lg bg-black/60 border border-white/15 text-zinc-300 hover:text-white hover:border-[#d87532] transition-colors text-xs flex items-center gap-1.5 font-mono px-2"
          title="Toggle Auto Rotation"
        >
          <RotateCw className={`size-3 ${autoRotate ? "animate-spin" : ""}`} style={{ animationDuration: "6s" }} />
          <span className="text-[10px]">{autoRotate ? "AUTO" : "PAUSED"}</span>
        </button>
      </div>

      {/* Center Drag Hint (Fades out when interacting) */}
      <div
        className={`absolute inset-x-0 bottom-24 flex justify-center pointer-events-none transition-opacity duration-300 ${
          isInteracting ? "opacity-0" : "opacity-75"
        }`}
      >
        <div className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono text-zinc-400 flex items-center gap-1.5 shadow-lg">
          <span>DRAG TO ROTATE 360°</span>
        </div>
      </div>

      {/* Bottom Live Metallurgical Stats HUD */}
      <div className="relative z-10 p-3.5 bg-black/80 backdrop-blur-md border-t border-white/10 grid grid-cols-3 gap-2 text-center font-mono">
        <div className="border-r border-white/10 pr-2">
          <div className="text-[9px] text-zinc-500 uppercase">DENSITY</div>
          <div className="text-[11px] font-bold text-white">{metal.density}</div>
        </div>
        <div className="border-r border-white/10 px-2">
          <div className="text-[9px] text-zinc-500 uppercase">MELT POINT</div>
          <div className="text-[11px] font-bold text-[#d87532]">{metal.meltPoint.split(" ")[0]}</div>
        </div>
        <div className="pl-2">
          <div className="text-[9px] text-zinc-500 uppercase">PURITY</div>
          <div className="text-[11px] font-bold text-emerald-400">{metal.purity}</div>
        </div>
      </div>
    </div>
  );
}
