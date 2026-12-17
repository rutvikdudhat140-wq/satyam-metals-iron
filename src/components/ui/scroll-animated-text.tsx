"use client";

import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

interface ScrollAnimatedHeadingProps {
  children: React.ReactNode;
  className?: string;
  tag?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span" | "div";
  type?: "lines" | "words" | "chars";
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
  once?: boolean;
  splitClassName?: string;
}

export function ScrollAnimatedHeading({
  children,
  className = "",
  tag = "h2",
  type = "lines",
  trigger,
  start = "top 80%",
  end = "bottom 20%",
  scrub = false,
  stagger = 0.08,
  delay = 0,
  duration = 1,
  ease = "power3.out",
  from,
  to,
  onEnter,
  onLeave,
  onEnterBack,
  onLeaveBack,
  once = true,
  splitClassName = "",
}: ScrollAnimatedHeadingProps) {
  const elementRef = useRef<HTMLHeadingElement | HTMLParagraphElement | HTMLDivElement | null>(null);
  const splitRef = useRef<SplitText | null>(null);
  const ctxRef = useRef<gsap.Context | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !elementRef.current) return;

    const triggerEl = trigger
      ? typeof trigger === "string"
        ? document.querySelector(trigger)
        : trigger
      : elementRef.current;

    if (!triggerEl) return;

    const el = elementRef.current;
    splitRef.current = new SplitText(el, {
      type: type === "lines" ? "lines" : type === "words" ? "words" : "chars",
      linesClass: `split-line ${splitClassName}`,
      wordsClass: `split-word ${splitClassName}`,
      charsClass: `split-char ${splitClassName}`,
    });

    const targets =
      type === "lines"
        ? splitRef.current.lines
        : type === "words"
        ? splitRef.current.words
        : splitRef.current.chars;

    if (!targets || targets.length === 0) return;

    gsap.set(targets, {
      opacity: 0,
      y: type === "chars" ? "100%" : 40,
      rotateX: type === "chars" ? -90 : 0,
      ...from,
    });

    ctxRef.current = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerEl,
          start,
          end,
          scrub,
          once,
          onEnter,
          onLeave,
          onEnterBack,
          onLeaveBack,
        },
      });

      tl.to(targets, {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration,
        stagger,
        delay,
        ease,
        ...to,
      });
    }, el);

    return () => {
      ctxRef.current?.revert();
      splitRef.current?.revert();
      ctxRef.current = null;
      splitRef.current = null;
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
    once,
    type,
    splitClassName,
  ]);

  const Tag = tag;
  return (
    <Tag ref={elementRef} className={className}>
      {children}
    </Tag>
  );
}

interface ScrollAnimatedTextProps {
  children: React.ReactNode;
  className?: string;
  tag?: "p" | "span" | "div";
  type?: "lines" | "words" | "chars";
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
  once?: boolean;
}

export function ScrollAnimatedText({
  children,
  className = "",
  tag = "p",
  type = "lines",
  trigger,
  start = "top 80%",
  end = "bottom 20%",
  scrub = false,
  stagger = 0.08,
  delay = 0,
  duration = 1,
  ease = "power3.out",
  from,
  to,
  once = true,
}: ScrollAnimatedTextProps) {
  const elementRef = useRef<HTMLHeadingElement | HTMLParagraphElement | HTMLDivElement | null>(null);
  const splitRef = useRef<SplitText | null>(null);
  const ctxRef = useRef<gsap.Context | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !elementRef.current) return;

    const triggerEl = trigger
      ? typeof trigger === "string"
        ? document.querySelector(trigger)
        : trigger
      : elementRef.current;

    if (!triggerEl) return;

    const el = elementRef.current;
    splitRef.current = new SplitText(el, {
      type: type === "lines" ? "lines" : type === "words" ? "words" : "chars",
      linesClass: "split-line",
      wordsClass: "split-word",
      charsClass: "split-char",
    });

    const targets =
      type === "lines"
        ? splitRef.current.lines
        : type === "words"
        ? splitRef.current.words
        : splitRef.current.chars;

    if (!targets || targets.length === 0) return;

    gsap.set(targets, {
      opacity: 0,
      y: type === "chars" ? "100%" : 40,
      rotateX: type === "chars" ? -90 : 0,
      ...from,
    });

    ctxRef.current = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerEl,
          start,
          end,
          scrub,
          once,
        },
      });

      tl.to(targets, {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration,
        stagger,
        delay,
        ease,
        ...to,
      });
    }, el);

    return () => {
      ctxRef.current?.revert();
      splitRef.current?.revert();
      ctxRef.current = null;
      splitRef.current = null;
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
    once,
    type,
  ]);

  const Tag = tag;
  return <Tag ref={elementRef} className={className}>{children}</Tag>;
}