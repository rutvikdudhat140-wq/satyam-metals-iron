"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export function GlobalTradeGlobe() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !containerRef.current) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const container = containerRef.current;
    const width = container.clientWidth || 600;
    const height = container.clientHeight || 600;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 5, 26);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Group to hold all rotating elements
    const globeGroup = new THREE.Group();
    globeGroup.rotation.x = 0.25;
    scene.add(globeGroup);

    // 1. Core Sphere with subtle metallic sheen
    const sphereRadius = 9;
    const coreGeo = new THREE.SphereGeometry(sphereRadius, 48, 48);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x0c0e12,
      wireframe: false,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    globeGroup.add(coreMesh);

    // 2. Latitude & Longitude Wireframe Grid
    const gridMat = new THREE.LineBasicMaterial({
      color: 0x22262d,
      transparent: true,
      opacity: 0.65,
    });

    // Latitudes
    for (let lat = -60; lat <= 60; lat += 20) {
      const phi = (90 - lat) * (Math.PI / 180);
      const r = sphereRadius * Math.sin(phi);
      const y = sphereRadius * Math.cos(phi);
      const ringGeo = new THREE.BufferGeometry();
      const points: THREE.Vector3[] = [];
      for (let theta = 0; theta <= Math.PI * 2; theta += 0.1) {
        points.push(new THREE.Vector3(r * Math.cos(theta), y, r * Math.sin(theta)));
      }
      ringGeo.setFromPoints(points);
      const ringLine = new THREE.Line(ringGeo, gridMat);
      globeGroup.add(ringLine);
    }

    // Longitudes
    for (let lon = 0; lon < 360; lon += 30) {
      const ringGeo = new THREE.BufferGeometry();
      const points: THREE.Vector3[] = [];
      const theta = lon * (Math.PI / 180);
      for (let lat = -90; lat <= 90; lat += 5) {
        const phi = (90 - lat) * (Math.PI / 180);
        const x = sphereRadius * Math.sin(phi) * Math.cos(theta);
        const y = sphereRadius * Math.cos(phi);
        const z = sphereRadius * Math.sin(phi) * Math.sin(theta);
        points.push(new THREE.Vector3(x, y, z));
      }
      ringGeo.setFromPoints(points);
      const ringLine = new THREE.Line(ringGeo, gridMat);
      globeGroup.add(ringLine);
    }

    // Helper: Convert Lat/Lon to 3D Coordinates
    const latLonToVector3 = (lat: number, lon: number, radius = sphereRadius): THREE.Vector3 => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lon + 180) * (Math.PI / 180);
      return new THREE.Vector3(
        -radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta)
      );
    };

    // 3. Key Global Trade Hubs
    const HUBS = [
      { name: "Florida, USA", lat: 25.8, lon: -80.3, isMain: true },
      { name: "Central & South America", lat: 5.0, lon: -73.0, isMain: true },
      { name: "Europe / Rotterdam", lat: 51.9, lon: 4.5, isMain: true },
      { name: "Dubai HQ, UAE", lat: 25.2, lon: 55.3, isMain: true, isHq: true },
      { name: "South Asia / Mumbai", lat: 19.0, lon: 72.8, isMain: true },
      { name: "Southeast Asia / Singapore", lat: 1.3, lon: 103.8, isMain: true },
    ];

    // Hub Markers
    const markerGeo = new THREE.SphereGeometry(0.24, 16, 16);
    const hqMat = new THREE.MeshBasicMaterial({ color: 0xf26a21 });
    const portMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

    HUBS.forEach((hub) => {
      const pos = latLonToVector3(hub.lat, hub.lon, sphereRadius * 1.01);
      const marker = new THREE.Mesh(markerGeo, hub.isHq ? hqMat : portMat);
      marker.position.copy(pos);
      globeGroup.add(marker);

      // Radar Pulse Ring around Hub
      const ringGeo = new THREE.RingGeometry(0.35, 0.45, 24);
      const ringMat = new THREE.MeshBasicMaterial({
        color: hub.isHq ? 0xf26a21 : 0xd87532,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.8,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.position.copy(pos);
      ringMesh.lookAt(new THREE.Vector3(0, 0, 0));
      globeGroup.add(ringMesh);
    });

    // 4. Luminous Trade Route Arcs
    const TRADE_ROUTES: [number, number, number, number][] = [
      [25.8, -80.3, 5.0, -73.0], // Florida -> South America
      [5.0, -73.0, 51.9, 4.5],   // South America -> Europe
      [5.0, -73.0, 25.2, 55.3],  // South America -> Dubai HQ
      [51.9, 4.5, 25.2, 55.3],   // Europe -> Dubai HQ
      [25.2, 55.3, 19.0, 72.8],  // Dubai HQ -> South Asia
      [25.2, 55.3, 1.3, 103.8],  // Dubai HQ -> Southeast Asia
    ];

    const arcCurves: THREE.QuadraticBezierCurve3[] = [];

    TRADE_ROUTES.forEach(([lat1, lon1, lat2, lon2]) => {
      const start = latLonToVector3(lat1, lon1);
      const end = latLonToVector3(lat2, lon2);
      const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
      const dist = start.distanceTo(end);
      mid.normalize().multiplyScalar(sphereRadius + dist * 0.28);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      arcCurves.push(curve);

      const points = curve.getPoints(50);
      const curveGeo = new THREE.BufferGeometry().setFromPoints(points);
      const curveMat = new THREE.LineBasicMaterial({
        color: 0xf26a21,
        transparent: true,
        opacity: 0.75,
      });
      const curveLine = new THREE.Line(curveGeo, curveMat);
      globeGroup.add(curveLine);
    });

    // 5. Animated Cargo Vessel Beacon on Transatlantic Corridor
    const vesselGeo = new THREE.ConeGeometry(0.35, 0.9, 8);
    vesselGeo.rotateX(Math.PI / 2);
    const vesselMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const vesselMesh = new THREE.Mesh(vesselGeo, vesselMat);
    globeGroup.add(vesselMesh);

    // Mouse movement parallax
    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // Handle Window Resize
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // Animation Loop
    let animId: number;
    let time = 0;

    const animate = () => {
      time += 0.0010;

      if (!prefersReducedMotion) {
        // Continuous slow globe rotation
        globeGroup.rotation.y += 0.0022;

        // Subtle interactive mouse tilt
        globeGroup.rotation.x = THREE.MathUtils.lerp(globeGroup.rotation.x, 0.25 - mouseY * 0.18, 0.05);
        globeGroup.rotation.y = THREE.MathUtils.lerp(globeGroup.rotation.y, globeGroup.rotation.y + mouseX * 0.001, 0.05);

        // Vessel transit along transatlantic curve
        if (arcCurves.length > 1) {
          const mainCurve = arcCurves[1]; // South America -> Europe route
          const t = (time * 0.35) % 1;
          const point = mainCurve.getPointAt(t);
          const tangent = mainCurve.getTangentAt(t).normalize();
          vesselMesh.position.copy(point);
          vesselMesh.lookAt(point.clone().add(tangent));
        }
      }

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[450px] sm:h-[580px] lg:h-[700px] flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
      aria-label="Interactive 3D Earth and Trade Routes"
    >
      {/* Background radial atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(242,106,33,0.15)_0%,transparent_65%)] pointer-events-none" />

      {/* Vessel Live Telemetry Tag */}
      <div className="absolute bottom-6 right-6 hidden sm:flex items-center gap-2.5 bg-black/75 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/10 font-mono text-[11px] text-zinc-300">
        <span className="w-2 h-2 rounded-full bg-[#F26A21] animate-ping" />
        <span>VESSEL IN TRANSIT: <b>CIELO DI PALERMO</b> · EN ROUTE 14.2 KTS</span>
      </div>
    </div>
  );
}
