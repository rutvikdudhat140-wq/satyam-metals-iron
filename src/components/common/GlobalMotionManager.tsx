"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { splitEl } from "@/lib/splitText";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function GlobalMotionManager() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    let cleanupMove: (() => void) | undefined;

    const initTimer = setTimeout(() => {
      // 1. [data-split]
      document.querySelectorAll<HTMLElement>("[data-split]:not([data-split-done])").forEach((el) => {
        el.setAttribute("data-split-done", "true");
        const s = splitEl(el);
        (el as unknown as { _s: typeof s })._s = s;
        gsap.set(s.chars, { yPercent: 115 });
      });

      // 2. [data-reveal]
      document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-reveal-done])").forEach((el) => {
        el.setAttribute("data-reveal-done", "true");
        const mode = el.dataset.reveal;
        const s = splitEl(el, { mask: mode !== "lines" });

        if (mode === "chars") {
          gsap.set(s.chars, {
            yPercent: 118,
            rotationX: -75,
            transformPerspective: 700,
            transformOrigin: "50% 100%",
          });
          ScrollTrigger.create({
            trigger: el,
            start: "top 90%",
            once: true,
            onEnter: () =>
              gsap.to(s.chars, {
                yPercent: 0,
                rotationX: 0,
                duration: 1.3,
                ease: "expo.out",
                stagger: 0.022,
              }),
          });
        } else if (mode === "words") {
          gsap.set(s.words, { yPercent: 118 });
          ScrollTrigger.create({
            trigger: el,
            start: "top 92%",
            once: true,
            onEnter: () =>
              gsap.to(s.words, {
                yPercent: 0,
                duration: 1,
                ease: "expo.out",
                stagger: 0.07,
              }),
          });
        } else if (mode === "lines") {
          gsap.set(s.words, { opacity: 0, y: 16, filter: "blur(9px)" });
          ScrollTrigger.create({
            trigger: el,
            start: "top 92%",
            once: true,
            onEnter: () =>
              gsap.to(s.words, {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                duration: 1,
                ease: "power3.out",
                stagger: 0.018,
              }),
          });
        }
      });

      // 3. [data-highlight] - Word by word amber flash into full color
      document.querySelectorAll<HTMLElement>("[data-highlight]:not([data-highlight-done])").forEach((el) => {
        el.setAttribute("data-highlight-done", "true");
        const s = splitEl(el, { mask: false });
        const dim = el.dataset.dim || "rgba(245,245,243,0.22)";
        const full = el.dataset.full || "#F5F5F3";
        const acc = el.dataset.accent || "#D87532";

        gsap.set(s.words, { color: dim });
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            end: "bottom 46%",
            scrub: true,
          },
        });
        s.words.forEach((w, i) =>
          tl.to(w, { color: acc, duration: 0.4 }, i * 0.5).to(w, { color: full, duration: 0.6 }, i * 0.5 + 0.4)
        );
      });

      // 4. [data-typewriter]
      document.querySelectorAll<HTMLElement>("[data-typewriter]:not([data-tw-done])").forEach((el) => {
        el.setAttribute("data-tw-done", "true");
        const full = el.textContent?.trim() || "";
        el.setAttribute("aria-label", full);
        el.style.position = "relative";
        el.textContent = "";

        const ghost = document.createElement("span");
        ghost.textContent = full;
        ghost.style.visibility = "hidden";
        ghost.setAttribute("aria-hidden", "true");

        const live = document.createElement("span");
        live.setAttribute("aria-hidden", "true");
        live.style.cssText = "position:absolute;left:0;top:0;width:100%";

        const txt = document.createElement("span");
        const cur = document.createElement("span");
        cur.className = "tw-cur";
        live.append(txt, cur);
        el.append(ghost, live);

        const stObj = { n: 0 };
        const speed = +(el.dataset.speed || 0.04);
        const tw = gsap.to(stObj, {
          n: full.length,
          duration: full.length * speed,
          ease: "none",
          snap: { n: 1 },
          paused: true,
          onUpdate() {
            txt.textContent = full.slice(0, stObj.n);
          },
          onComplete() {
            setTimeout(() => cur.remove(), 1600);
          },
        });

        const trigSelector = el.dataset.trigger;
        const triggerTarget = trigSelector ? document.querySelector(trigSelector) || el : el;
        ScrollTrigger.create({
          trigger: triggerTarget,
          start: el.dataset.start || "top 88%",
          once: true,
          onEnter: () => tw.play(),
        });
      });

      // 5. Image clip reveal (.rv)
      document.querySelectorAll<HTMLElement>(".rv:not([data-rv-done])").forEach((f) => {
        f.setAttribute("data-rv-done", "true");
        const img = f.querySelector("img");
        if (!img) return;

        gsap.set(img, { scale: 1.25 });
        ScrollTrigger.create({
          trigger: f,
          start: "top 90%",
          once: true,
          onEnter: () => {
            gsap.to(f, {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.4,
              ease: "expo.inOut",
            });
            gsap.to(img, { scale: 1, duration: 2, ease: "expo.out" });
          },
        });
        gsap.fromTo(
          img,
          { yPercent: -7 },
          {
            yPercent: 7,
            ease: "none",
            scrollTrigger: {
              trigger: f,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      // 6. Interactive 3D tilt ([data-tilt]) - Throttled with rAF & desktop-only for max 60fps performance
      if (window.matchMedia("(hover: hover)").matches) {
        let isTicking = false;
        let lastEvent: MouseEvent | null = null;

        const tiltElements = Array.from(document.querySelectorAll<HTMLElement>("[data-tilt]"));

        const updateTilt = () => {
          if (!lastEvent || tiltElements.length === 0) {
            isTicking = false;
            return;
          }
          const ex = lastEvent.clientX;
          const ey = lastEvent.clientY;

          tiltElements.forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (
              ex >= rect.left - 40 &&
              ex <= rect.right + 40 &&
              ey >= rect.top - 40 &&
              ey <= rect.bottom + 40
            ) {
              const relX = (ex - (rect.left + rect.width / 2)) / (rect.width / 2);
              const relY = (ey - (rect.top + rect.height / 2)) / (rect.height / 2);
              gsap.to(el, {
                rotationY: relX * 8,
                rotationX: -relY * 8,
                transformPerspective: 900,
                duration: 0.3,
                ease: "power2.out",
                overwrite: "auto",
              });
            } else {
              gsap.to(el, {
                rotationY: 0,
                rotationX: 0,
                duration: 0.5,
                ease: "power2.out",
                overwrite: "auto",
              });
            }
          });
          isTicking = false;
        };

        const handlePointerMove = (e: MouseEvent) => {
          lastEvent = e;
          if (!isTicking) {
            isTicking = true;
            requestAnimationFrame(updateTilt);
          }
        };

        window.addEventListener("mousemove", handlePointerMove, { passive: true });
        cleanupMove = () => window.removeEventListener("mousemove", handlePointerMove);
      }

      // Refresh ScrollTrigger
      ScrollTrigger.refresh();
    }, 200);

    return () => {
      clearTimeout(initTimer);
      if (cleanupMove) cleanupMove();
    };
  }, []);

  return null;
}
