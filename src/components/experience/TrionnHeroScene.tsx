"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface TrionnHeroSceneProps {
  isHolding: boolean;
}

export function TrionnHeroScene({ isHolding }: TrionnHeroSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const holdingRef = useRef(isHolding);

  useEffect(() => {
    holdingRef.current = isHolding;
  }, [isHolding]);

  useEffect(() => {
    if (typeof window === "undefined" || !mountRef.current) return;

    const container = mountRef.current;
    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    // SCENE & CAMERA
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x07080a, 0.045);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 80);
    camera.position.set(0, 0, 7.2);

    // RENDERER
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // LIGHTING SETUP (Studio + Luxury Automotive High-Gloss Style)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.45);
    scene.add(ambientLight);

    // Top Key Light - gives crisp specular highlights on glossy chamfers
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.8);
    keyLight.position.set(4, 7, 5);
    scene.add(keyLight);

    // Cool Ice-Blue Rim Light
    const coolRimLight = new THREE.DirectionalLight(0x7ea8d4, 1.8);
    coolRimLight.position.set(-6, -3, 3);
    scene.add(coolRimLight);

    // Warm Golden Ember Core Light - pulses dynamically from the center
    const coreLight = new THREE.PointLight(0xd87532, 3.5, 14, 1.5);
    coreLight.position.set(0, 0, 1.5);
    scene.add(coreLight);

    // Central Blast Flash Light (triggered when user holds down)
    const blastFlash = new THREE.PointLight(0xffaa44, 0, 20, 1.2);
    blastFlash.position.set(0, 0, 2);
    scene.add(blastFlash);

    // ROOT HIERARCHY
    const heroMasterGroup = new THREE.Group();
    scene.add(heroMasterGroup);

    // 1. PROCEDURAL MONOLITH SHARDS
    const shardMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#111317"),
      metalness: 0.94,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      reflectivity: 0.95,
      ior: 2.2,
    });

    const edgeLineMat = new THREE.LineBasicMaterial({
      color: 0xd87532,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
    });

    const spineLineMat = new THREE.LineBasicMaterial({
      color: 0xffa450,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
    });

    const createChiseledShard = () => {
      const shape = new THREE.Shape();
      // Aerodynamic faceted monolith blade
      shape.moveTo(-0.28, -1.35);
      shape.lineTo(0.28, -1.35);
      shape.lineTo(0.42, 0.15);
      shape.lineTo(0.2, 1.45);
      shape.lineTo(-0.2, 1.45);
      shape.lineTo(-0.42, 0.15);
      shape.closePath();

      const extrudeSettings = {
        depth: 0.22,
        bevelEnabled: true,
        bevelSegments: 5,
        steps: 1,
        bevelSize: 0.045,
        bevelThickness: 0.045,
      };

      const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
      geo.center();
      const mesh = new THREE.Mesh(geo, shardMat);

      // Add Glowing Chamfer Edges
      const edges = new THREE.EdgesGeometry(geo, 22);
      const edgeLines = new THREE.LineSegments(edges, edgeLineMat);
      mesh.add(edgeLines);

      // Add a central glowing neon spine
      const spinePts = [
        new THREE.Vector3(0, -1.3, 0.13),
        new THREE.Vector3(0, 0.1, 0.14),
        new THREE.Vector3(0, 1.4, 0.13),
      ];
      const spineGeo = new THREE.BufferGeometry().setFromPoints(spinePts);
      const spine = new THREE.Line(spineGeo, spineLineMat);
      mesh.add(spine);

      return mesh;
    };

    const shardGroup = new THREE.Group();
    heroMasterGroup.add(shardGroup);

    // Blade 1: Top Left Wing
    const shard1 = createChiseledShard();
    shard1.position.set(-0.88, 0.52, 0);
    shard1.rotation.set(0.12, 0.18, 0.62);
    shardGroup.add(shard1);

    // Blade 2: Top Right Wing
    const shard2 = createChiseledShard();
    shard2.position.set(0.88, 0.52, 0);
    shard2.rotation.set(-0.12, -0.18, -0.62);
    shardGroup.add(shard2);

    // Blade 3: Bottom Horizontal Blade
    const shard3 = createChiseledShard();
    shard3.position.set(0, -0.98, 0.05);
    shard3.rotation.set(0.2, 0, Math.PI / 2);
    shardGroup.add(shard3);

    // Second Tilted Outer Gyroscope Ring (Subtle ambient ring)
    const outerRingGeo = new THREE.TorusGeometry(1.05, 0.008, 16, 80);
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: 0x6e7888,
      transparent: true,
      opacity: 0.3,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.rotation.x = 0.55;
    heroMasterGroup.add(outerRing);

    // 3. PERSPECTIVE LASER DEPTH LINES
    const laserGroup = new THREE.Group();
    scene.add(laserGroup);

    const laserMatNormal = new THREE.LineBasicMaterial({
      color: 0x303642,
      transparent: true,
      opacity: 0.32,
    });

    const laserMatGold = new THREE.LineBasicMaterial({
      color: 0xd87532,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
    });

    const laserCount = 18;
    for (let i = 0; i < laserCount; i++) {
      const angle = (i / laserCount) * Math.PI * 2;
      const innerRadius = 0.8;
      const outerRadius = 14.0;
      const zDepth = -6.0;

      const p1 = new THREE.Vector3(
        Math.cos(angle) * innerRadius,
        Math.sin(angle) * innerRadius,
        -0.2
      );
      const p2 = new THREE.Vector3(
        Math.cos(angle + 0.18) * outerRadius,
        Math.sin(angle + 0.18) * outerRadius,
        zDepth
      );

      const ptsGeo = new THREE.BufferGeometry().setFromPoints([p1, p2]);
      const line = new THREE.Line(ptsGeo, i % 3 === 0 ? laserMatGold : laserMatNormal);
      laserGroup.add(line);
    }

    // 4. FLOATING ATMOSPHERIC SPARKS & EMBERS
    const sparkCount = 130;
    const sparkPos = new Float32Array(sparkCount * 3);
    const sparkVelocities: { x: number; y: number; z: number }[] = [];

    for (let i = 0; i < sparkCount; i++) {
      sparkPos[i * 3] = (Math.random() - 0.5) * 11;
      sparkPos[i * 3 + 1] = (Math.random() - 0.5) * 7;
      sparkPos[i * 3 + 2] = (Math.random() - 0.5) * 5;

      sparkVelocities.push({
        x: (Math.random() - 0.5) * 0.008,
        y: Math.random() * 0.008 + 0.002,
        z: (Math.random() - 0.5) * 0.008,
      });
    }

    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute("position", new THREE.BufferAttribute(sparkPos, 3));

    const sparkMat = new THREE.PointsMaterial({
      color: 0xffaa44,
      size: 0.045,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const sparkParticles = new THREE.Points(sparkGeo, sparkMat);
    scene.add(sparkParticles);

    // 5. MOUSE POINTER PARALLAX TRACKER
    const pointer = {
      currentX: 0,
      currentY: 0,
      targetX: 0,
      targetY: 0,
    };

    const handleMouseMove = (e: MouseEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // RESIZE LISTENER
    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth;
      height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", handleResize);

    // 6. ANIMATION & PHYSICS ENGINE
    let blastIntensity = 0;
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Smooth Mouse Lerp
      pointer.currentX += (pointer.targetX - pointer.currentX) * 0.06;
      pointer.currentY += (pointer.targetY - pointer.currentY) * 0.06;

      // Handle Hold-to-Blast State
      if (holdingRef.current) {
        // High explosive acceleration
        blastIntensity = THREE.MathUtils.lerp(blastIntensity, 1.0, 0.12);
      } else {
        // Magnetic spring snap back
        blastIntensity = THREE.MathUtils.lerp(blastIntensity, 0.0, 0.07);
      }

      // Parallax Tilt & Breathing on Master Group
      const idleHoverY = Math.sin(elapsed * 0.8) * 0.08;
      const idleHoverX = Math.cos(elapsed * 0.6) * 0.05;

      heroMasterGroup.position.x = pointer.currentX * 0.45 + idleHoverX;
      heroMasterGroup.position.y = pointer.currentY * 0.35 + idleHoverY;
      heroMasterGroup.rotation.y = pointer.currentX * 0.42 + Math.sin(elapsed * 0.5) * 0.08;
      heroMasterGroup.rotation.x = -pointer.currentY * 0.32 + Math.cos(elapsed * 0.4) * 0.06;

      // BLAST KINETICS ON 3 MONOLITH BLADES
      // Blade 1 (Top Left) blasts northwest
      shard1.position.x = -0.88 - blastIntensity * 2.2;
      shard1.position.y = 0.52 + blastIntensity * 1.5;
      shard1.position.z = blastIntensity * 2.0;
      shard1.rotation.z = 0.62 + blastIntensity * 1.4;
      shard1.rotation.y = 0.18 + blastIntensity * 0.8;

      // Blade 2 (Top Right) blasts northeast
      shard2.position.x = 0.88 + blastIntensity * 2.2;
      shard2.position.y = 0.52 + blastIntensity * 1.5;
      shard2.position.z = blastIntensity * 2.0;
      shard2.rotation.z = -0.62 - blastIntensity * 1.4;
      shard2.rotation.y = -0.18 - blastIntensity * 0.8;

      // Blade 3 (Bottom) blasts downwards
      shard3.position.y = -0.98 - blastIntensity * 2.4;
      shard3.position.z = blastIntensity * 1.8;
      shard3.rotation.x = 0.2 + blastIntensity * 1.6;

      // Orbital Gyro Ring Animation
      outerRing.rotation.z = elapsed * -0.25 + pointer.currentX * 0.2;
      outerRing.rotation.y = Math.sin(elapsed * 0.5) * 0.3;

      // DYNAMIC LIGHTING INTENSITY
      coreLight.intensity = 3.5 + blastIntensity * 6.0 + Math.sin(elapsed * 2.5) * 0.5;
      blastFlash.intensity = blastIntensity * 8.0;

      // ROTATING LASER DEPTH LINES
      laserGroup.rotation.z = elapsed * 0.018 + pointer.currentX * 0.12;
      laserGroup.position.z = -blastIntensity * 1.5;

      // FLOATING PARTICLES UPDATE
      const positions = sparkGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < sparkCount; i++) {
        // Normal drift
        positions[i * 3 + 1] += sparkVelocities[i].y + blastIntensity * 0.04;
        positions[i * 3] += sparkVelocities[i].x;

        // Reset if drifted beyond bounds
        if (positions[i * 3 + 1] > 4.5) {
          positions[i * 3 + 1] = -4.5;
        }
      }
      sparkGeo.attributes.position.needsUpdate = true;
      sparkParticles.rotation.y = elapsed * 0.02;

      // RENDER
      renderer.render(scene, camera);
    };

    animate();

    // CLEANUP
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      if (renderer.domElement.parentElement) {
        renderer.domElement.parentElement.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 pointer-events-none select-none z-[2]"
      aria-hidden="true"
    />
  );
}