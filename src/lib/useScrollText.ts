"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface UseScrollTextOptions {
  trigger?: HTMLElement | string;
  start?: string;
  end?: string;
  scrub?: number | boolean;
  stagger?: number;
  delay?: number;
  duration?: number;
  ease?: string;
  from?: gsap.TweenVars;
  to?: gsap.TweenVars;
  onEnter?: () => void;
  onLeave?: () => void;
  onEnterBack?: () => void;
  onLeaveBack?: () => void;
}

export function useScrollText(options: UseScrollTextOptions = {}) {
  const elementRef = useRef<HTMLDivElement>(null);
  const ctxRef = useRef<gsap.Context | null>(null);

  const {
    trigger,
    start = "top 80%",
    end = "bottom 20%",
    scrub = false,
    stagger = 0.05,
    delay = 0,
    duration = 1,
    ease = "power3.out",
    from = { y: 50, opacity: 0 },
    to = { y: 0, opacity: 1 },
    onEnter,
    onLeave,
    onEnterBack,
    onLeaveBack,
  } = options;

  useEffect(() => {
    if (typeof window === "undefined" || !elementRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const triggerEl = trigger
      ? typeof trigger === "string"
        ? document.querySelector(trigger)
        : trigger
      : elementRef.current;

    if (!triggerEl) return;

    ctxRef.current = gsap.context(() => {
      const elements = elementRef.current!.querySelectorAll<HTMLElement>(
        "[data-scroll-text]"
      );

      if (elements.length === 0) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerEl,
          start,
          end,
          scrub,
          onEnter,
          onLeave,
          onEnterBack,
          onLeaveBack,
        },
      });

      tl.fromTo(
        elements,
        { ...from },
        {
          ...to,
          duration,
          stagger,
          delay,
          ease,
        }
      );
    }, elementRef);

    return () => {
      ctxRef.current?.revert();
      ctxRef.current = null;
    };
  }, [
    trigger,
    start,
    end,
    scrub,
    stagger,
    delay,
    duration,
    ease,
    from,
    to,
    onEnter,
    onLeave,
    onEnterBack,
    onLeaveBack,
  ]);

  return elementRef;
}

export function useScrollTextLines(options: UseScrollTextOptions = {}) {
  return useScrollText({
    ...options,
    stagger: options.stagger ?? 0.1,
    from: { y: 30, opacity: 0, ...options.from },
    to: { y: 0, opacity: 1, ...options.to },
  });
}

export function useScrollTextChars(options: UseScrollTextOptions = {}) {
  return useScrollText({
    ...options,
    stagger: options.stagger ?? 0.03,
    from: { y: "100%", opacity: 0, rotateX: -90, ...options.from },
    to: { y: "0%", opacity: 1, rotateX: 0, ...options.to },
  });
}

export function useScrollTextWords(options: UseScrollTextOptions = {}) {
  return useScrollText({
    ...options,
    stagger: options.stagger ?? 0.08,
    from: { y: 40, opacity: 0, ...options.from },
    to: { y: 0, opacity: 1, ...options.to },
  });
}