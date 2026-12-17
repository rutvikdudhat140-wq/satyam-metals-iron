"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export function ThreeBackground() {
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
      60,
      window.innerWidth / window.innerHeight,
      1,
      1000
    );
    camera.position.z = 400;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Metallic Bronze and Gold Particle Field
    const particleCount = 700;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 1200;
      positions[i + 1] = (Math.random() - 0.5) * 1200;
      positions[i + 2] = (Math.random() - 0.5) * 800;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: 0xb86a30,
      size: 3.5,
      transparent: true,
      opacity: 0.75,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Floating 3D Geometric Wireframe Shapes (Icosahedrons, Tori, Octahedrons)
    const objCount = 12;
    const shapes = [
      new THREE.IcosahedronGeometry(25, 0),
      new THREE.TorusGeometry(20, 8, 16, 100),
      new THREE.OctahedronGeometry(22, 0),
    ];

    const floatObjects: THREE.Mesh[] = [];

    for (let i = 0; i < objCount; i++) {
      const shapeGeo = shapes[i % shapes.length];
      const mat = new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0xb86a30 : 0xe09f5b,
        wireframe: true,
        transparent: true,
        opacity: 0.25,
      });

      const mesh = new THREE.Mesh(shapeGeo, mat);
      mesh.position.x = (Math.random() - 0.5) * 900;
      mesh.position.y = (Math.random() - 0.5) * 900;
      mesh.position.z = (Math.random() - 0.5) * 400 - 100;

      mesh.userData = {
        rotSpeedX: (Math.random() - 0.5) * 0.01,
        rotSpeedY: (Math.random() - 0.5) * 0.01,
        floatSpeed: Math.random() * 0.02 + 0.01,
      };

      scene.add(mesh);
      floatObjects.push(mesh);
    }

    // Ambient & Point Lighting for 3D meshes
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xb86a30, 2.5, 800);
    pointLight.position.set(200, 200, 300);
    scene.add(pointLight);

    const onWindowResize = () => {
      windowHalfX = window.innerWidth / 2;
      windowHalfY = window.innerHeight / 2;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    const onDocumentMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX - windowHalfX) * 0.2;
      mouseY = (event.clientY - windowHalfY) * 0.2;
    };

    window.addEventListener("resize", onWindowResize);
    window.addEventListener("mousemove", onDocumentMouseMove);

    const animate = () => {
      animId = requestAnimationFrame(animate);

      // Gentle camera parallax following mouse
      camera.position.x += (mouseX - camera.position.x) * 0.05;
      camera.position.y += (-mouseY - camera.position.y) * 0.05;
      camera.lookAt(scene.position);

      // Rotate particle cloud
      particles.rotation.y += 0.0008;

      // Animate floating geometric objects
      const time = Date.now();
      floatObjects.forEach((obj) => {
        obj.rotation.x += obj.userData.rotSpeedX;
        obj.rotation.y += obj.userData.rotSpeedY;
        obj.position.y +=
          Math.sin(time * 0.002 * obj.userData.floatSpeed) * 0.5;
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