"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { TrionnBrandLogo } from "@/components/common/TrionnLogo";
import { Menu, X, ArrowRight } from "lucide-react";
import { gsap } from "gsap";

type NavLink = {
  label: string;
  href: string;
  id?: string;
};

const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/#top", id: "top" },
  { label: "About", href: "/#story", id: "story" },
  { label: "Products", href: "/#commodities", id: "commodities" },
  { label: "Global Reach", href: "/global_reach" },
  { label: "Founders", href: "/founders" },
  { label: "Team", href: "/team" },
  { label: "Contact", href: "/contact" },
];

type LenisLike = {
  scrollTo: (
    target: number | string | HTMLElement,
    options?: Record<string, unknown>
  ) => void;
};

export function SatyamNav(props?: { theme?: "light" | "dark" | "auto" }) {
  void props;
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("top");
  const [timeStr, setTimeStr] = useState<string>("");
  const menuRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);

  // Live Dubai Headquarters Clock
  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Dubai",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(now);
        setTimeStr(formatted);
      } catch {
        const now = new Date();
        setTimeStr(now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }));
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Scroll tracking for reading progress & glass effect
  useEffect(() => {
    const handleScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (h > 0 && progressBarRef.current) {
        const progress = Math.min(1, Math.max(0, window.scrollY / h));
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }

      // Trigger glass effect on scroll
      setScrolled(window.scrollY > 15);

      // Section spy on root page
      if (pathname === "/") {
        const probe = window.scrollY + window.innerHeight * 0.35;
        let current = "top";
        for (const link of NAV_LINKS) {
          if (!link.id) continue;
          const el = document.getElementById(link.id);
          if (el && el.getBoundingClientRect().top + window.scrollY <= probe) {
            current = link.id;
          }
        }
        setActiveId(current);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const toggleMenu = () => {
    const nextState = !menuOpen;
    setMenuOpen(nextState);

    if (menuRef.current) {
      if (nextState) {
        menuRef.current.style.visibility = "visible";
        document.body.style.overflow = "hidden";
        gsap.fromTo(menuRef.current, {
          xPercent: -100,
          opacity: 0,
        }, {
          xPercent: 0,
          opacity: 1,
          duration: 0.55,
          ease: "power3.out",
        });
      } else {
        document.body.style.overflow = "";
        gsap.to(menuRef.current, {
          xPercent: -100,
          opacity: 0,
          duration: 0.35,
          ease: "power2.in",
          onComplete: () => {
            if (menuRef.current) {
              menuRef.current.style.visibility = "hidden";
              gsap.set(menuRef.current, { xPercent: 0 });
            }
          },
        });
      }
    }
  };

  const closeMenu = () => {
    if (menuOpen) toggleMenu();
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) closeMenu();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("http") || !href.includes("#")) return;

    if (typeof window !== "undefined" && window.location.pathname !== "/") {
      return;
    }

    e.preventDefault();
    closeMenu();

    const hash = `#${href.split("#")[1]}`;
    const lenis = (window as unknown as { lenis?: LenisLike }).lenis;
    if (hash === "#top" || hash === "#") {
      if (lenis) lenis.scrollTo(0, { duration: 1.2 });
      else window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    try {
      const el = document.querySelector(hash) as HTMLElement | null;
      if (!el) return;
      if (lenis) lenis.scrollTo(el, { offset: -90, duration: 1.2 });
      else el.scrollIntoView({ behavior: "smooth" });
    } catch {
      // Fallback
    }
  };

  // Helper to determine if a nav link is currently active
  const checkIsCurrent = (link: NavLink) => {
    if (pathname === "/") {
      if (link.id) return activeId === link.id;
      return link.href === "/#top";
    }
    if (link.href === "/global_reach") {
      return pathname.startsWith("/global");
    }
    if (link.href === "/founders") {
      return pathname.startsWith("/founders");
    }
    if (link.href === "/team") {
      return pathname.startsWith("/team");
    }
    if (link.href === "/contact") {
      return pathname.startsWith("/contact");
    }
    return false;
  };

  return (
    <>
      {/* Slim Amber Progress Line at the very top */}
      <div
        ref={progressBarRef}
        id="progress"
        className="fixed left-0 top-0 h-[2px] w-full origin-left z-[110] pointer-events-none bg-[#d87532] shadow-[0_0_8px_#d87532]"
        style={{ transform: "scaleX(0)" }}
      />

      {/* Modern, Clean & Spacious Sticky Glassmorphic Navbar */}
      <header
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-[100] w-full h-[62px] sm:h-[72px] flex items-center select-none transition-all duration-300 ${
          scrolled || (pathname && pathname !== "/")
            ? "bg-[#090A0B]/95 backdrop-blur-2xl border-b border-white/[0.08] shadow-[0_4px_30px_rgba(0,0,0,0.6)]"
            : "bg-gradient-to-b from-[#090A0B]/80 via-[#090A0B]/40 to-transparent backdrop-blur-[2px]"
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4">
          {/* 1. LEFT: Logo + Brand Name (Protected against overflow) */}
          <div className="flex items-center justify-start min-w-0 flex-1 sm:flex-initial mr-2 sm:mr-0">
            <Link
              href="/#top"
              onClick={(e) => handleAnchorClick(e, "/#top")}
              className="flex items-center hover:opacity-95 transition-opacity min-w-0"
              aria-label="SATYAM Metals — home"
            >
              <TrionnBrandLogo />
            </Link>
          </div>

          {/* 2. CENTER: Perfectly centered navigation */}
          <nav
            aria-label="Main Navigation"
            className="hidden md:flex items-center justify-center gap-4 lg:gap-6 xl:gap-7 flex-1"
          >
            {NAV_LINKS.map((link) => {
              const isCurrent = checkIsCurrent(link);
              const isDedicatedPage = !link.href.includes("#");

              if (isDedicatedPage) {
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`relative flex flex-col items-center px-1 py-1 font-sans text-[13.5px] lg:text-[14.5px] transition-colors duration-200 whitespace-nowrap shrink-0 ${
                      isCurrent
                        ? "text-white font-semibold"
                        : "text-zinc-300 hover:text-white font-medium"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isCurrent && (
                      <span className="absolute -bottom-1.5 w-1.5 h-1.5 rounded-full bg-[#d87532] shadow-[0_0_8px_#d87532]" />
                    )}
                  </Link>
                );
              }

              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleAnchorClick(e, link.href)}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`relative flex flex-col items-center px-1 py-1 font-sans text-[13.5px] lg:text-[14.5px] transition-colors duration-200 whitespace-nowrap shrink-0 ${
                    isCurrent
                      ? "text-white font-semibold"
                      : "text-zinc-300 hover:text-white font-medium"
                  }`}
                >
                  <span>{link.label}</span>
                  {isCurrent && (
                    <span className="absolute -bottom-1.5 w-1.5 h-1.5 rounded-full bg-[#d87532] shadow-[0_0_8px_#d87532]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* 3. RIGHT: Dubai Time Pill + Get In Touch Button (Protected against wrapping) */}
          <div className="flex items-center justify-end gap-2 sm:gap-3.5 shrink-0 ml-auto">
            {/* Dubai Time Pill */}
            <div className="hidden sm:inline-flex items-center gap-2 font-sans text-xs px-3.5 py-1.5 rounded-full backdrop-blur-md text-zinc-300 bg-white/[0.05] border border-white/10 shadow-sm shrink-0 whitespace-nowrap">
              <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <span className="font-normal text-zinc-400 whitespace-nowrap">Dubai, UAE</span>
              <span className="text-zinc-600">|</span>
              <span className="font-normal tabular-nums text-zinc-200 whitespace-nowrap">
                {timeStr || "8:47 PM"}
              </span>
            </div>

            {/* Get In Touch Pill Button */}
            <Link
              href="/contact"
              className="hidden lg:inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all shadow-md cursor-pointer bg-white/[0.07] hover:bg-white/[0.12] border border-white/15 text-white hover:text-white shrink-0 whitespace-nowrap group"
            >
              <span className="whitespace-nowrap">Get In Touch</span>
              <div className="size-6 rounded-full flex items-center justify-center text-white transition-transform duration-300 group-hover:scale-105 bg-gradient-to-tr from-[#d87532] to-[#ff8c42] shrink-0">
                <ArrowRight className="size-3.5 -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
              </div>
            </Link>

            {/* Mobile Menu Hamburger Button — Native App Style Touch Target */}
            <button
              onClick={toggleMenu}
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="md:hidden size-10 rounded-xl flex items-center justify-center transition-all cursor-pointer bg-white/[0.08] active:bg-white/[0.18] hover:bg-white/[0.14] border border-white/15 text-white shrink-0 shadow-sm"
            >
              {menuOpen ? <X className="size-5 text-[#d87532]" /> : <Menu className="size-5 text-white" />}
            </button>
          </div>
        </div>
      </header>

      {/* Clean Mobile Navigation Full Drawer — Native App Aesthetic */}
      <div
        ref={menuRef}
        id="mobile-menu"
        aria-hidden={!menuOpen}
        className="fixed inset-y-0 left-0 z-[120] flex w-[min(86vw,360px)] flex-col justify-between px-4 py-4 select-none opacity-0 md:hidden bg-[#090A0B]/98 backdrop-blur-3xl overflow-y-auto shadow-[12px_0_40px_rgba(0,0,0,0.35)]"
        style={{ visibility: "hidden" }}
      >
        {/* App Topbar */}
        <div className="flex justify-between items-center pb-3 border-b border-white/10 shrink-0">
          <TrionnBrandLogo />
          <button
            onClick={closeMenu}
            aria-label="Close menu"
            className="size-10 rounded-full flex items-center justify-center bg-white/[0.08] active:bg-white/[0.2] transition-colors cursor-pointer text-zinc-300 hover:text-white"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* App Navigation List */}
        <nav className="flex flex-col gap-1 my-auto py-4">
          {NAV_LINKS.map((link) => {
            const isCurrent = checkIsCurrent(link);
            const isDedicatedPage = !link.href.includes("#");

            if (isDedicatedPage) {
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={closeMenu}
                  className={`px-3.5 py-2.5 rounded-xl text-lg font-medium tracking-tight transition-all flex items-center justify-between active:scale-[0.98] ${
                    isCurrent
                      ? "text-white bg-[#d87532]/15 border border-[#d87532]/30 font-semibold"
                      : "text-zinc-300 hover:text-white active:bg-white/[0.06]"
                  }`}
                >
                  <span>{link.label}</span>
                  {isCurrent ? (
                    <span className="size-2 rounded-full bg-[#d87532] shadow-[0_0_10px_#d87532]" />
                  ) : (
                    <ArrowRight className="size-4 text-zinc-500 -rotate-45" />
                  )}
                </Link>
              );
            }

            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleAnchorClick(e, link.href)}
                className={`px-3.5 py-2.5 rounded-xl text-lg font-medium tracking-tight transition-all flex items-center justify-between active:scale-[0.98] ${
                  isCurrent
                    ? "text-white bg-[#d87532]/15 border border-[#d87532]/30 font-semibold"
                    : "text-zinc-300 hover:text-white active:bg-white/[0.06]"
                }`}
              >
                <span>{link.label}</span>
                {isCurrent ? (
                  <span className="size-2 rounded-full bg-[#d87532] shadow-[0_0_10px_#d87532]" />
                ) : (
                  <ArrowRight className="size-4 text-zinc-500 -rotate-45" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Quick App Actions & Status */}
        <div className="pt-3 border-t border-white/10 flex flex-col gap-2.5 shrink-0">
          <Link
            href="/contact"
            onClick={closeMenu}
            className="w-full py-3 px-4 rounded-xl font-sans text-sm font-semibold tracking-wide bg-gradient-to-r from-[#d87532] to-[#ff8c42] text-white flex items-center justify-center gap-2 shadow-lg shadow-[#d87532]/25 active:scale-[0.98] transition-transform"
          >
            <span>Direct Trading Desk</span>
            <ArrowRight className="size-4" />
          </Link>

          <div className="flex items-center justify-between text-xs text-zinc-400 font-mono px-1">
            <div className="inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Dubai HQ // {timeStr || "8:47 PM"}</span>
            </div>
            <a
              href="mailto:contact@satyam-metals.com"
              className="text-[#d87532] hover:underline"
            >
              Email Us
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
