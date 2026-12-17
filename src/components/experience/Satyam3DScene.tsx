"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { LG } from "@/lib/satyamData";
import { S } from "@/lib/satyam3DState";

function seeded(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

export function Satyam3DScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const isMob = () => window.innerWidth < 1000;
    const mob = isMob();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, mob ? 1.2 : 1.75));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.1, 60);
    camera.position.set(0, 0, S.camZ);

    // Studio environment (softboxes + warm rim)
    const env = new THREE.Scene();
    env.add(
      new THREE.Mesh(
        new THREE.BoxGeometry(30, 30, 30),
        new THREE.MeshBasicMaterial({ color: 0x0a0b0d, side: THREE.BackSide })
      )
    );

    const panel = (w: number, h: number, pos: [number, number, number], col: number, k: number) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({
          color: new THREE.Color(col).multiplyScalar(k),
          side: THREE.DoubleSide,
        })
      );
      m.position.set(...pos);
      m.lookAt(0, 0, 0);
      env.add(m);
    };

    panel(14, 4, [0, 11, 3], 0xffffff, 6);
    panel(3, 14, [-11, 2, 4], 0xdce6ff, 4);
    panel(4, 12, [11, 0, -5], 0xd87532, 5);
    panel(16, 1.6, [0, -9, 7], 0xffffff, 2.2);
    panel(6, 6, [0, 2, -12], 0xffffff, 2);
    panel(2, 8, [8, 4, 9], 0xfff2e0, 3.5);

    const pm = new THREE.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(env, 0.03).texture;
    pm.dispose();

    const key = new THREE.DirectionalLight(0xfff1e0, 1.5);
    key.position.set(4, 6, 7);
    scene.add(key);

    const fill = new THREE.DirectionalLight(0x9db6ff, 0.45);
    fill.position.set(-6, -2, 4);
    scene.add(fill);

    const ember = new THREE.PointLight(0xd87532, 2, 14, 1.6);
    ember.position.set(3.2, -0.5, 2.6);
    scene.add(ember);

    // Extruded Logo Layers
    const group = new THREE.Group();
    scene.add(group);

    const SC = 4.4 / LG.W;
    const ox = LG.W / 2;
    const oy = LG.H / 2;
    const BS = 0.014;
    const V = (p: [number, number]) => new THREE.Vector2((p[0] - ox) * SC, (oy - p[1]) * SC);
    const lin = (hex: string) => new THREE.Color(hex).convertSRGBToLinear();

    const layers = LG.layers.map((L) => {
      const shapes = L.polys
        ? L.polys.map((pl) => new THREE.Shape(pl.map(V)))
        : [
            (() => {
              const s = new THREE.Shape();
              if (L.circle) {
                s.absarc((L.circle.cx - ox) * SC, (oy - L.circle.cy) * SC, L.circle.r * SC, 0, Math.PI * 2, false);
              }
              return s;
            })(),
          ];

      const geo = new THREE.ExtrudeGeometry(shapes, {
        depth: L.depth,
        bevelEnabled: true,
        bevelThickness: 0.018,
        bevelSize: BS,
        bevelOffset: -BS,
        bevelSegments: 2,
        curveSegments: 20,
      });

      const mat = new THREE.MeshStandardMaterial({
        color: lin(L.fill),
        metalness: L.metal,
        roughness: L.rough,
        envMapIntensity: 1.1,
      });

      if (L.id === "m" || L.id === "dot") {
        mat.emissive = lin("#E51933");
        mat.emissiveIntensity = 0.12;
      }

      const mesh = new THREE.Mesh(geo, mat);
      group.add(mesh);

      return { mesh, mat, L, rx: (L.dy || 0) * 0.12, ry: (L.dx || 0) * 0.2 };
    });

    // Wordmark under the logo (canvas texture)
    const lc = document.createElement("canvas");
    lc.width = 1400;
    lc.height = 180;
    const lg = lc.getContext("2d");
    const lt = new THREE.CanvasTexture(lc);
    lt.anisotropy = 8;

    const drawLabel = () => {
      if (!lg) return;
      lg.clearRect(0, 0, 1400, 180);
      lg.fillStyle = "#fff";
      lg.font = '700 112px "Rubik",-apple-system,BlinkMacSystemFont,sans-serif';
      lg.textAlign = "center";
      lg.textBaseline = "middle";
      if ("letterSpacing" in lg) (lg as unknown as { letterSpacing: string }).letterSpacing = "20px";
      lg.fillText("SATYAM METALS", 700, 96);
      lt.needsUpdate = true;
    };
    drawLabel();

    const labMat = new THREE.MeshBasicMaterial({ map: lt, transparent: true, depthWrite: false, toneMapped: false });
    const label = new THREE.Mesh(new THREE.PlaneGeometry(4.4, (4.4 * 180) / 1400), labMat);
    label.position.set(0, -oy * SC - 0.62, 0.2);
    label.visible = false;
    group.add(label);

    // Atmospheric dust particles
    const rr = seeded(77);
    const dN = mob ? 160 : 380;
    const dp = new Float32Array(dN * 3);
    for (let i = 0; i < dN; i++) {
      dp[i * 3] = (rr() - 0.5) * 18;
      dp[i * 3 + 1] = (rr() - 0.5) * 11;
      dp[i * 3 + 2] = (rr() - 0.5) * 10 - 1;
    }
    const dg = new THREE.BufferGeometry();
    dg.setAttribute("position", new THREE.BufferAttribute(dp, 3));
    const dust = new THREE.Points(
      dg,
      new THREE.PointsMaterial({
        color: 0xffe3c8,
        size: 0.026,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    scene.add(dust);

    // Pointer parallax
    const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e: PointerEvent) => {
      ptr.tx = (e.clientX / window.innerWidth) * 2 - 1;
      ptr.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.fov = w / h < 1 ? 52 : 38;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", handleResize);
    handleResize();

    let animationFrameId: number;
    let t = 0;
    let lastNow = performance.now();

    const animate = (now: number) => {
      const dt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;
      t += dt * S.spin;

      ptr.x += (ptr.tx - ptr.x) * 0.05;
      ptr.y += (ptr.ty - ptr.y) * 0.05;

      const e = S.explode;
      const b = S.bright;

      layers.forEach((o, i) => {
        const L = o.L;
        o.mesh.position.set(
          L.dx * e + Math.sin(t * 0.6 + i) * 0.012,
          L.dy * e + Math.cos(t * 0.5 + i * 1.3) * 0.012,
          L.z + L.dz * e
        );
        o.mesh.rotation.set(o.rx * e, o.ry * e, L.rz * e + Math.sin(t * 0.4 + i) * 0.008);
      });

      label.visible = false;
      labMat.color.setScalar(1 - b * 0.96);
      layers[1].mat.emissiveIntensity = layers[4].mat.emissiveIntensity = 0.1 + S.amber * 0.35;
      renderer.toneMappingExposure = 1.05 + b * 0.05;

      ember.intensity = (1.2 + S.amber * 5) * (0.85 + 0.15 * Math.sin(t * 1.7));
      ember.position.set(3.2 + Math.sin(t * 0.4) * 0.8, -0.4 + Math.cos(t * 0.5) * 0.6, 2.6);

      const sx = isMob() ? 0 : 1;
      const hf = isMob() ? 0 : Math.max(0, 1 - window.scrollY / (window.innerHeight * 3.2));

      group.position.set(
        S.x * sx + ptr.x * 0.12 + 1.5 * hf,
        S.y + 0.45 * hf + (isMob() ? -0.9 * Math.min(1, Math.abs(S.x) / 2.2) : 0) - ptr.y * 0.1,
        0
      );
      group.scale.setScalar(S.scale * (isMob() ? 0.66 : 0.9));
      group.rotation.y = Math.sin(t * 0.45) * 0.16 + S.orbitY + ptr.x * 0.3;
      group.rotation.x = S.orbitX * 0.6 + ptr.y * 0.16;

      dust.rotation.y = t * 0.012;
      dust.position.y = -window.scrollY * 0.0004;

      camera.position.z = S.camZ;
      camera.position.x = ptr.x * 0.25;
      camera.position.y = -ptr.y * 0.18;
      camera.lookAt(0, 0, 0);

      // Only execute GPU render when scene is within the active viewport range
      if (window.scrollY < window.innerHeight * 2.2) {
        renderer.render(scene, camera);
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, []);

  return (
    <>
      <div id="bg" className="fixed inset-0 bg-[#090A0B] z-0 pointer-events-none" />
      <canvas
        ref={canvasRef}
        id="gl"
        className="fixed inset-0 w-full h-full z-[1] pointer-events-none"
        aria-hidden="true"
      />
    </>
  );
}
