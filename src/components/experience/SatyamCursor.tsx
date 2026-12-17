"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

export function SatyamCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const coarse = window.matchMedia("(pointer:coarse)").matches;
    if (coarse) return;

    const cur = cursorRef.current;
    if (!cur) return;

    const xTo = gsap.quickTo(cur, "x", { duration: 0.18, ease: "power3.out" });
    const yTo = gsap.quickTo(cur, "y", { duration: 0.18, ease: "power3.out" });

    let shown = false;
    const handlePointerMove = (e: PointerEvent) => {
      if (!shown) {
        shown = true;
        cur.style.opacity = "1";
      }
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const handlePointerOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const on = target?.closest("a,button,input,textarea,[role='button']");
      gsap.to(cur, { scale: on ? 2.8 : 1, duration: 0.25, ease: "power2.out" });
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerover", handlePointerOver);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerover", handlePointerOver);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      id="cursor"
      className="fixed left-0 top-0 size-3 rounded-full bg-white mix-blend-difference pointer-events-none z-[250] -translate-x-1/2 -translate-y-1/2 opacity-0"
    />
  );
}
