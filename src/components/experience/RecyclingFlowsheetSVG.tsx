"use client";

import React from "react";

interface FlowsheetProps {
  activeStep: number;
  scrollProgress: number; // 0.0 to 1.0
  onSelectStep: (index: number) => void;
  hoveredStep: number | null;
  setHoveredStep: (index: number | null) => void;
  onOpenSpec?: () => void;
}

const CONDUIT_PATH =
  "M 135 290 L 475 165 L 545 175 L 640 230 L 690 325 L 705 400 L 715 480 L 760 535 L 870 495 L 980 440 L 1050 490 L 1060 580 L 1010 645 L 440 685 L 495 715 L 645 765 L 775 775 L 925 780 L 1050 780 L 1200 780 L 1360 795 L 1530 825";

export function RecyclingFlowsheetSVG({
  activeStep,
  scrollProgress,
  onSelectStep,
  hoveredStep,
  setHoveredStep,
}: FlowsheetProps) {
  // Approximate total length of CONDUIT_PATH is ~2600px
  const totalLength = 2600;
  const dashOffset = Math.max(0, totalLength * (1 - Math.min(1, Math.max(0, scrollProgress))));

  // Active state flags
  const isUnit1Active = activeStep === 0 || hoveredStep === 0;
  const isUnit2Active = activeStep === 1 || hoveredStep === 1;
  const isUnit3Active = activeStep === 2 || hoveredStep === 2;
  const isUnit4Active = activeStep === 3 || hoveredStep === 3;
  const isUnit5Active = activeStep === 4 || hoveredStep === 4;
  const isUnit6Active = activeStep === 5 || hoveredStep === 5;

  return (
    <div className="relative w-full aspect-[16/9.2] max-h-[640px] flex items-center justify-center select-none rounded-2xl overflow-hidden bg-[#06080b] border border-white/[0.08] shadow-[0_25px_70px_rgba(0,0,0,0.9)]">
      {/* Top Technical Blueprint Header Bar */}
      <div className="absolute top-0 inset-x-0 z-20 flex items-center justify-between px-4 sm:px-6 py-2.5 bg-black/75 backdrop-blur-md border-b border-white/[0.08] font-mono text-[10px] sm:text-[11px] text-zinc-400">
        <div className="flex items-center gap-3">
          <span className="flex size-2 rounded-full bg-[#d87532] animate-ping" />
          <span className="text-white font-bold tracking-wider uppercase">
            FLOWSHEET // METALLURGICAL RECLAMATION CIRCUIT
          </span>
          <span className="hidden md:inline-block px-2 py-0.5 rounded bg-white/[0.06] text-[#d87532] text-[9px] font-semibold">
            ISRI CLOSED-LOOP SPEC
          </span>
        </div>

        {/* Minimal Step Navigator Pills */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {[
            { id: 0, code: "01", name: "INTAKE" },
            { id: 1, code: "02", name: "SHRED" },
            { id: 2, code: "03", name: "MAGNETIC" },
            { id: 3, code: "04", name: "EAF MELT" },
            { id: 4, code: "05", name: "CASTER" },
            { id: 5, code: "06", name: "DISPATCH" },
          ].map((item) => {
            const isActive = activeStep === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectStep(item.id)}
                onMouseEnter={() => setHoveredStep(item.id)}
                onMouseLeave={() => setHoveredStep(null)}
                className={`px-2 py-1 rounded transition-all duration-300 font-mono text-[9px] sm:text-[10px] flex items-center gap-1 cursor-pointer border ${
                  isActive
                    ? "bg-[#d87532] text-black border-[#d87532] font-bold shadow-[0_0_12px_rgba(216,117,50,0.5)] scale-105"
                    : activeStep > item.id
                    ? "bg-white/[0.04] text-[#d87532] border-[#d87532]/30"
                    : "bg-white/[0.02] text-zinc-500 border-white/[0.06] hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                <span>{item.code}</span>
                <span className="hidden lg:inline">{item.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Vector CAD Schematic */}
      <svg
        viewBox="0 0 1600 920"
        className="w-full h-full object-contain filter drop-shadow-2xl"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Blueprint Engineering Grid */}
          <pattern id="smallGrid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.025)" strokeWidth="0.5" />
          </pattern>
          <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
            <rect width="100" height="100" fill="url(#smallGrid)" />
            <path
              d="M 100 0 L 0 0 0 100"
              fill="none"
              stroke="rgba(216,117,50,0.08)"
              strokeWidth="1"
            />
            <circle cx="0" cy="0" r="1.5" fill="rgba(216,117,50,0.3)" />
          </pattern>

          {/* Glow Filters */}
          <filter id="orangeGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="laserGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="8" result="blur1" />
            <feGaussianBlur stdDeviation="3" result="blur2" />
            <feMerge>
              <feMergeNode in="blur1" />
              <feMergeNode in="blur2" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="moltenGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="10" result="blur" />
            <feColorMatrix
              type="matrix"
              values="1 0 0 0 1
                      0 0.4 0 0 0.3
                      0 0 0 0 0
                      0 0 0 1 0"
            />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Linear Gradients */}
          <linearGradient id="conveyorBeltGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e242d" />
            <stop offset="50%" stopColor="#2c3542" />
            <stop offset="100%" stopColor="#161b22" />
          </linearGradient>

          <linearGradient id="moltenStreamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffe57f" />
            <stop offset="35%" stopColor="#ff7043" />
            <stop offset="70%" stopColor="#d84315" />
            <stop offset="100%" stopColor="#ffab00" />
          </linearGradient>

          <linearGradient id="activeOrangeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff9d5c" />
            <stop offset="60%" stopColor="#d87532" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>

          <linearGradient id="billetGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff6f00" />
            <stop offset="60%" stopColor="#e65100" />
            <stop offset="100%" stopColor="#8d6e63" />
          </linearGradient>
        </defs>

        {/* CAD Grid Layer */}
        <rect width="1600" height="920" fill="#07090d" />
        <rect width="1600" height="920" fill="url(#grid)" />

        {/* Blueprint Perimeter Technical Markings & Calibration Lines */}
        <g stroke="rgba(255,255,255,0.08)" strokeWidth="1" className="font-mono text-[9px] fill-zinc-600">
          <line x1="50" y1="50" x2="1550" y2="50" />
          <line x1="50" y1="880" x2="1550" y2="880" />
          <line x1="50" y1="50" x2="50" y2="880" />
          <line x1="1550" y1="50" x2="1550" y2="880" />

          {/* Coordinate Crosshairs */}
          <path d="M 40 50 L 60 50 M 50 40 L 50 60" stroke="#d87532" strokeWidth="1.5" />
          <path d="M 1540 50 L 1560 50 M 1550 40 L 1550 60" stroke="#d87532" strokeWidth="1.5" />
          <path d="M 40 880 L 60 880 M 50 870 L 50 890" stroke="#d87532" strokeWidth="1.5" />
          <path d="M 1540 880 L 1560 880 M 1550 870 L 1550 890" stroke="#d87532" strokeWidth="1.5" />

          <text x="65" y="45">CAD X:000.0</text>
          <text x="800" y="45" textAnchor="middle">
            METALLURGICAL RECLAMATION CIRCUIT // CLOSED-LOOP FLOWSHEET
          </text>
          <text x="1535" y="45" textAnchor="end">CAD X:1600.0</text>
        </g>

        {/* ------------------------------------------------------------- */}
        {/* PIPELINE CONDUIT SYSTEM (Base Steel Pipe + Active Laser Glow)  */}
        {/* ------------------------------------------------------------- */}
        {/* Underlay shadow / conduit guide */}
        <path
          d={CONDUIT_PATH}
          fill="none"
          stroke="#11161d"
          strokeWidth="18"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Steel conduit shell with flanged joints */}
        <path
          d={CONDUIT_PATH}
          fill="none"
          stroke="#1e2733"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={CONDUIT_PATH}
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="2"
          strokeDasharray="4 8"
        />

        {/* ACTIVE SCROLL-SCRUBBED LASER CONDUIT */}
        <path
          d={CONDUIT_PATH}
          fill="none"
          stroke="url(#activeOrangeGrad)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={totalLength}
          strokeDashoffset={dashOffset}
          filter="url(#laserGlow)"
          className="transition-all duration-150 ease-out"
        />

        {/* Core hot center line of laser */}
        <path
          d={CONDUIT_PATH}
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={totalLength}
          strokeDashoffset={dashOffset}
          opacity="0.9"
        />

        {/* Moving Flow Particles along path */}
        <g opacity={scrollProgress > 0.05 ? 1 : 0.3}>
          <circle r="4" fill="#ffab00" filter="url(#orangeGlow)">
            <animateMotion
              path={CONDUIT_PATH}
              dur="6s"
              repeatCount="indefinite"
              keyPoints="0;1"
              keyTimes="0;1"
            />
          </circle>
          <circle r="3" fill="#ffffff">
            <animateMotion
              path={CONDUIT_PATH}
              dur="6s"
              repeatCount="indefinite"
              begin="1.5s"
              keyPoints="0;1"
              keyTimes="0;1"
            />
          </circle>
          <circle r="4.5" fill="#ff7043" filter="url(#laserGlow)">
            <animateMotion
              path={CONDUIT_PATH}
              dur="6s"
              repeatCount="indefinite"
              begin="3s"
              keyPoints="0;1"
              keyTimes="0;1"
            />
          </circle>
          <circle r="3.5" fill="#ffab00">
            <animateMotion
              path={CONDUIT_PATH}
              dur="6s"
              repeatCount="indefinite"
              begin="4.5s"
              keyPoints="0;1"
              keyTimes="0;1"
            />
          </circle>
        </g>

        {/* ============================================================= */}
        {/* UNIT 01: STORAGE BIN, JAW CRUSHER & INCLINE BELT CONVEYOR      */}
        {/* ============================================================= */}
        <g
          id="unit-01"
          onClick={() => onSelectStep(0)}
          onMouseEnter={() => setHoveredStep(0)}
          onMouseLeave={() => setHoveredStep(null)}
          className="cursor-pointer group"
          opacity={isUnit1Active ? 1 : 0.5}
        >
          {/* Storage Bin / Hopper Vessel Framing */}
          <path
            d="M 65 300 L 65 240 M 130 300 L 130 240 M 65 280 L 130 250 M 130 280 L 65 250"
            stroke="#303b4b"
            strokeWidth="3"
          />
          {/* Hopper Body */}
          <polygon
            points="60,140 135,140 115,230 80,230"
            fill={isUnit1Active ? "#151b24" : "#0d1117"}
            stroke={isUnit1Active ? "#d87532" : "#384556"}
            strokeWidth="2.5"
          />
          <line x1="55" y1="140" x2="140" y2="140" stroke="#d87532" strokeWidth="3" />
          <line x1="68" y1="170" x2="127" y2="170" stroke="#48596f" strokeWidth="2" />
          <line x1="74" y1="200" x2="121" y2="200" stroke="#48596f" strokeWidth="2" />

          {/* Jaw Crusher Motor */}
          <circle cx="120" cy="115" r="16" fill="#1b232e" stroke={isUnit1Active ? "#d87532" : "#48596f"} strokeWidth="2" />
          <circle cx="120" cy="115" r="7" fill="#0d1117" stroke="#d87532" strokeWidth="1.5" />
          <line x1="104" y1="115" x2="136" y2="115" stroke="#d87532" strokeWidth="1.5" />
          <line x1="120" y1="99" x2="120" y2="131" stroke="#d87532" strokeWidth="1.5" />

          {/* Vibrating Feeder Under Hopper */}
          <rect
            x="75"
            y="230"
            width="45"
            height="14"
            rx="2"
            fill="#1f2733"
            stroke={isUnit1Active ? "#d87532" : "#48596f"}
            strokeWidth="2"
          />
          {/* Springs */}
          <path d="M 85 244 L 88 252 L 82 258 L 86 264" fill="none" stroke="#d87532" strokeWidth="1.5" />
          <path d="M 110 244 L 113 252 L 107 258 L 111 264" fill="none" stroke="#d87532" strokeWidth="1.5" />

          {/* INCLINE LATTICE TRUSS BELT CONVEYOR */}
          <line x1="135" y1="285" x2="475" y2="160" stroke="#25303f" strokeWidth="14" strokeLinecap="round" />
          <line
            x1="135"
            y1="285"
            x2="475"
            y2="160"
            stroke={isUnit1Active ? "#d87532" : "#48596f"}
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Conveyor Belt with Moving Chevron */}
          <line
            x1="138"
            y1="280"
            x2="472"
            y2="155"
            stroke="url(#conveyorBeltGrad)"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <line
            x1="138"
            y1="280"
            x2="472"
            y2="155"
            stroke="#ffab00"
            strokeWidth="2"
            strokeDasharray="6 6"
          />

          {/* Conveyor Truss Support Cross-Braces */}
          <g stroke="#3a485a" strokeWidth="1.5">
            <line x1="180" y1="270" x2="220" y2="255" />
            <line x1="220" y1="255" x2="260" y2="240" />
            <line x1="260" y1="240" x2="300" y2="225" />
            <line x1="300" y1="225" x2="340" y2="210" />
            <line x1="340" y1="210" x2="380" y2="195" />
            <line x1="380" y1="195" x2="420" y2="180" />
            <line x1="240" y1="250" x2="240" y2="350" />
            <line x1="370" y1="200" x2="370" y2="350" />
          </g>

          {/* Pulley Drums */}
          <circle cx="138" cy="285" r="9" fill="#18202b" stroke={isUnit1Active ? "#d87532" : "#48596f"} strokeWidth="2" />
          <circle cx="475" cy="160" r="11" fill="#18202b" stroke={isUnit1Active ? "#d87532" : "#48596f"} strokeWidth="2" />

          {/* Directional Flow Arrows Along Incline */}
          <g fill="#d87532" opacity={isUnit1Active ? 1 : 0.6}>
            <polygon points="210,250 218,247 210,244" />
            <polygon points="310,213 318,210 310,207" />
            <polygon points="410,177 418,174 410,171" />
          </g>

          {/* Unit Callout Label & Number Badge */}
          <g transform="translate(60, 90)">
            <rect
              x="0"
              y="0"
              width="150"
              height="28"
              rx="4"
              fill={isUnit1Active ? "#151b24" : "#0d1117"}
              stroke={isUnit1Active ? "#d87532" : "rgba(255,255,255,0.15)"}
              strokeWidth="1.5"
            />
            <circle cx="14" cy="14" r="8" fill="#d87532" />
            <text x="14" y="17" textAnchor="middle" fill="#000" fontWeight="bold" fontSize="10" fontFamily="monospace">
              01
            </text>
            <text x="30" y="18" fill="#fff" fontWeight="bold" fontSize="10" fontFamily="monospace">
              RAW SCRAP INFLOW
            </text>
          </g>

          {/* Technical Annotations */}
          <text x="75" y="325" fill="#718096" fontSize="9" fontFamily="monospace">
            STORAGE BIN // FEEDER GATE
          </text>
          <text x="270" y="275" fill="#d87532" fontSize="9" fontFamily="monospace">
            BELT CONVEYOR [18.5°]
          </text>
        </g>

        {/* ============================================================= */}
        {/* UNIT 02: DILLON VIBRATING SCREEN & DUAL ROTOR SHREDDER        */}
        {/* ============================================================= */}
        <g
          id="unit-02"
          onClick={() => onSelectStep(1)}
          onMouseEnter={() => setHoveredStep(1)}
          onMouseLeave={() => setHoveredStep(null)}
          className="cursor-pointer group"
          opacity={isUnit2Active ? 1 : 0.5}
        >
          {/* Dillon Vibrating Screen */}
          <g transform="translate(485, 120)">
            <polygon points="0,35 30,35 25,65 5,65" fill="#18212c" stroke={isUnit2Active ? "#d87532" : "#3b4859"} strokeWidth="2" />

            {/* Vibrating Screen Box */}
            <g transform="rotate(18, 30, 80)">
              <rect
                x="20"
                y="65"
                width="80"
                height="28"
                rx="3"
                fill={isUnit2Active ? "#161f2b" : "#0f141a"}
                stroke={isUnit2Active ? "#d87532" : "#48596f"}
                strokeWidth="2"
              />
              <line x1="22" y1="74" x2="98" y2="74" stroke="#ffab00" strokeWidth="1.5" strokeDasharray="3 3" />
              <line x1="22" y1="84" x2="98" y2="84" stroke="#ffab00" strokeWidth="1.5" strokeDasharray="2 2" />

              <circle cx="60" cy="79" r="9" fill="#243042" stroke="#d87532" strokeWidth="1.5" />
              <circle cx="60" cy="79" r="4" fill="#d87532" />
            </g>

            {/* Springs */}
            <path d="M 35 118 L 38 126 L 32 134 L 37 142" fill="none" stroke="#d87532" strokeWidth="2" />
            <path d="M 85 132 L 88 140 L 82 148 L 87 156" fill="none" stroke="#d87532" strokeWidth="2" />

            <polygon points="40,150 90,150 78,190 52,190" fill="#151d27" stroke={isUnit2Active ? "#d87532" : "#3f4c5e"} strokeWidth="2" />
          </g>

          {/* DUAL-ROTOR HIGH-TORQUE SHREDDER */}
          <g transform="translate(600, 240)">
            <rect
              x="0"
              y="0"
              width="95"
              height="75"
              rx="4"
              fill={isUnit2Active ? "#151b24" : "#0d1117"}
              stroke={isUnit2Active ? "#d87532" : "#3e4d61"}
              strokeWidth="2.5"
            />
            <line x1="10" y1="12" x2="85" y2="12" stroke="#48596f" strokeWidth="1.5" />
            <line x1="10" y1="20" x2="85" y2="20" stroke="#48596f" strokeWidth="1.5" />

            {/* Rotors */}
            <circle cx="32" cy="42" r="18" fill="#1b2430" stroke={isUnit2Active ? "#d87532" : "#48596f"} strokeWidth="2" />
            <circle cx="32" cy="42" r="6" fill="#0d1117" stroke="#ffab00" strokeWidth="1.5" />
            <path
              d="M 32 24 L 36 30 M 46 34 L 40 38 M 46 50 L 40 46 M 32 60 L 28 54 M 18 50 L 24 46 M 18 34 L 24 38"
              stroke="#ffab00"
              strokeWidth="2"
            />

            <circle cx="63" cy="42" r="18" fill="#1b2430" stroke={isUnit2Active ? "#d87532" : "#48596f"} strokeWidth="2" />
            <circle cx="63" cy="42" r="6" fill="#0d1117" stroke="#ffab00" strokeWidth="1.5" />
            <path
              d="M 63 24 L 59 30 M 77 34 L 71 38 M 77 50 L 71 46 M 63 60 L 67 54 M 49 50 L 55 46 M 49 34 L 55 38"
              stroke="#ffab00"
              strokeWidth="2"
            />

            {/* Regrind Return Chute */}
            <path
              d="M 0 50 L -35 50 L -35 -40 L -15 -40"
              fill="none"
              stroke={isUnit2Active ? "#d87532" : "#3b4859"}
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            <polygon points="-12,-40 -20,-44 -20,-36" fill="#d87532" />
            <text x="-32" y="10" fill="#718096" fontSize="8" fontFamily="monospace" transform="rotate(-90, -32, 10)">
              RE-GRIND RETURN
            </text>

            <polygon points="15,75 80,75 62,105 33,105" fill="#121820" stroke={isUnit2Active ? "#d87532" : "#3e4d61"} strokeWidth="2" />
          </g>

          {/* Unit Callout Label & Number Badge */}
          <g transform="translate(680, 110)">
            <rect
              x="0"
              y="0"
              width="155"
              height="28"
              rx="4"
              fill={isUnit2Active ? "#151b24" : "#0d1117"}
              stroke={isUnit2Active ? "#d87532" : "rgba(255,255,255,0.15)"}
              strokeWidth="1.5"
            />
            <circle cx="14" cy="14" r="8" fill="#d87532" />
            <text x="14" y="17" textAnchor="middle" fill="#000" fontWeight="bold" fontSize="10" fontFamily="monospace">
              02
            </text>
            <text x="30" y="18" fill="#fff" fontWeight="bold" fontSize="10" fontFamily="monospace">
              SHRED & VIBRO-SCREEN
            </text>
          </g>

          <text x="560" y="115" fill="#718096" fontSize="9" fontFamily="monospace">
            DILLON VIBRATING SCREEN
          </text>
          <text x="705" y="275" fill="#d87532" fontSize="9" fontFamily="monospace">
            DUAL-ROTOR ROLLS // 4,000 MT/D
          </text>
        </g>

        {/* ============================================================= */}
        {/* UNIT 03: ELECTROMAGNETIC DRUM & EDDY-CURRENT SEPARATION       */}
        {/* ============================================================= */}
        <g
          id="unit-03"
          onClick={() => onSelectStep(2)}
          onMouseEnter={() => setHoveredStep(2)}
          onMouseLeave={() => setHoveredStep(null)}
          className="cursor-pointer group"
          opacity={isUnit3Active ? 1 : 0.5}
        >
          <line x1="645" y1="345" x2="685" y2="390" stroke={isUnit3Active ? "#d87532" : "#3b4859"} strokeWidth="4" />

          {/* ELECTRO-MAGNETIC DRUM SEPARATOR */}
          <g transform="translate(670, 370)">
            <rect
              x="0"
              y="0"
              width="80"
              height="60"
              rx="4"
              fill={isUnit3Active ? "#151b24" : "#0d1117"}
              stroke={isUnit3Active ? "#d87532" : "#384556"}
              strokeWidth="2"
            />
            <circle cx="40" cy="30" r="22" fill="#1b2430" stroke={isUnit3Active ? "#d87532" : "#48596f"} strokeWidth="2" />
            <path
              d="M 40 12 A 18 18 0 0 1 58 30 A 18 18 0 0 1 40 48"
              fill="none"
              stroke="#ffab00"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="40" cy="30" r="6" fill="#d87532" />

            <path d="M 52 14 A 26 26 0 0 1 66 30 A 26 26 0 0 1 52 46" fill="none" stroke="#d87532" strokeWidth="1" strokeDasharray="2 3" />
            <path d="M 56 8 A 34 34 0 0 1 74 30 A 34 34 0 0 1 56 52" fill="none" stroke="#d87532" strokeWidth="1" strokeDasharray="2 4" />
          </g>

          {/* EDDY CURRENT ROTOR & SPLITTER BOX */}
          <g transform="translate(640, 440)">
            <polygon
              points="10,0 90,0 105,75 5,75"
              fill={isUnit3Active ? "#131921" : "#0d1117"}
              stroke={isUnit3Active ? "#d87532" : "#344152"}
              strokeWidth="2"
            />
            <circle cx="50" cy="35" r="17" fill="#1e2733" stroke={isUnit3Active ? "#38bdf8" : "#48596f"} strokeWidth="2" />
            <circle cx="50" cy="35" r="5" fill="#38bdf8" />
            <line x1="33" y1="35" x2="67" y2="35" stroke="#38bdf8" strokeWidth="1.5" />
            <line x1="50" y1="18" x2="50" y2="52" stroke="#38bdf8" strokeWidth="1.5" />
            <line x1="38" y1="23" x2="62" y2="47" stroke="#38bdf8" strokeWidth="1.5" />
            <line x1="62" y1="23" x2="38" y2="47" stroke="#38bdf8" strokeWidth="1.5" />

            <polygon points="48,55 52,55 50,75" fill="#ffab00" stroke="#ffab00" strokeWidth="1" />

            {/* Non-Ferrous Ejection Stream Chute */}
            <path d="M 20 65 L -40 85 L -40 120" fill="none" stroke="#38bdf8" strokeWidth="3" />
            <polygon points="-40,125 -44,117 -36,117" fill="#38bdf8" />

            {/* Non-Ferrous Collector Bin */}
            <g transform="translate(-85, 120)">
              <rect
                x="0"
                y="0"
                width="80"
                height="45"
                rx="3"
                fill="#101824"
                stroke={isUnit3Active ? "#38bdf8" : "#2f4054"}
                strokeWidth="1.5"
              />
              <text x="40" y="16" textAnchor="middle" fill="#38bdf8" fontSize="8" fontFamily="monospace" fontWeight="bold">
                NON-FERROUS BIN
              </text>
              <text x="40" y="28" textAnchor="middle" fill="#94a3b8" fontSize="7" fontFamily="monospace">
                ALUMINIUM / COPPER
              </text>
              <text x="40" y="38" textAnchor="middle" fill="#d87532" fontSize="7" fontFamily="monospace">
                PURITY: 99.4%
              </text>
            </g>
          </g>

          {/* Unit Callout Label & Number Badge */}
          <g transform="translate(770, 375)">
            <rect
              x="0"
              y="0"
              width="165"
              height="28"
              rx="4"
              fill={isUnit3Active ? "#151b24" : "#0d1117"}
              stroke={isUnit3Active ? "#d87532" : "rgba(255,255,255,0.15)"}
              strokeWidth="1.5"
            />
            <circle cx="14" cy="14" r="8" fill="#d87532" />
            <text x="14" y="17" textAnchor="middle" fill="#000" fontWeight="bold" fontSize="10" fontFamily="monospace">
              03
            </text>
            <text x="30" y="18" fill="#fff" fontWeight="bold" fontSize="10" fontFamily="monospace">
              MAGNETIC & EDDY SPLIT
            </text>
          </g>

          <text x="765" y="425" fill="#d87532" fontSize="9" fontFamily="monospace">
            14,000 GAUSS MAGNETIC DRUM
          </text>
          <text x="765" y="438" fill="#718096" fontSize="8" fontFamily="monospace">
            FERROUS / NON-FERROUS DUAL CHUTE
          </text>
        </g>

        {/* ============================================================= */}
        {/* UNIT 04: ELECTRIC ARC FURNACE (EAF) & SLAG REFINING           */}
        {/* ============================================================= */}
        <g
          id="unit-04"
          onClick={() => onSelectStep(3)}
          onMouseEnter={() => setHoveredStep(3)}
          onMouseLeave={() => setHoveredStep(null)}
          className="cursor-pointer group"
          opacity={isUnit4Active ? 1 : 0.5}
        >
          <line x1="770" y1="520" x2="940" y2="445" stroke={isUnit4Active ? "#d87532" : "#374558"} strokeWidth="5" strokeLinecap="round" />
          <polygon points="940,440 945,450 935,450" fill="#d87532" />

          {/* EAF STRUCTURE */}
          <g transform="translate(980, 390)">
            {/* Tilting Cradle */}
            <path d="M 25 180 A 65 65 0 0 0 135 180" fill="none" stroke="#253040" strokeWidth="6" />
            <path d="M 15 190 L 145 190" stroke="#354457" strokeWidth="4" />
            <circle cx="80" cy="140" r="8" fill="#161c24" stroke="#d87532" strokeWidth="2" />

            {/* Refractory Vessel */}
            <path
              d="M 20 85 Q 20 165 80 170 Q 140 165 140 85 Z"
              fill={isUnit4Active ? "#181f2b" : "#0d1117"}
              stroke={isUnit4Active ? "#d87532" : "#384556"}
              strokeWidth="3"
            />
            {/* Roof Dome */}
            <path
              d="M 15 85 Q 80 50 145 85 Z"
              fill="#222b38"
              stroke={isUnit4Active ? "#d87532" : "#48596f"}
              strokeWidth="2.5"
            />

            {/* Electrodes */}
            <g stroke="#1a202c" strokeWidth="1">
              <rect x="52" y="10" width="10" height="95" rx="2" fill="#323b47" stroke={isUnit4Active ? "#ffab00" : "#4a5568"} />
              <rect x="75" y="5" width="10" height="100" rx="2" fill="#323b47" stroke={isUnit4Active ? "#ffab00" : "#4a5568"} />
              <rect x="98" y="10" width="10" height="95" rx="2" fill="#323b47" stroke={isUnit4Active ? "#ffab00" : "#4a5568"} />

              <path d="M 57 10 Q 40 -15 20 0" fill="none" stroke="#d87532" strokeWidth="2" />
              <path d="M 80 5 Q 80 -25 40 -10" fill="none" stroke="#d87532" strokeWidth="2" />
              <path d="M 103 10 Q 120 -15 140 0" fill="none" stroke="#d87532" strokeWidth="2" />
            </g>

            {/* ELECTRIC ARC PLASMA BURSTS */}
            {isUnit4Active && (
              <g filter="url(#orangeGlow)">
                <path d="M 57 105 L 53 115 L 61 120 L 57 128" stroke="#ffffff" strokeWidth="2" fill="none" />
                <path d="M 80 105 L 85 116 L 76 122 L 81 130" stroke="#ffe57f" strokeWidth="2.5" fill="none" />
                <path d="M 103 105 L 99 116 L 107 122 L 103 128" stroke="#ffffff" strokeWidth="2" fill="none" />
                <circle cx="80" cy="118" r="14" fill="rgba(255,171,0,0.25)" />
              </g>
            )}

            {/* 1,650°C Molten Steel Pool */}
            <path
              d="M 28 135 Q 80 170 132 135 Q 80 145 28 135 Z"
              fill={isUnit4Active ? "url(#moltenStreamGrad)" : "#38231c"}
              filter={isUnit4Active ? "url(#moltenGlow)" : "none"}
            />
            <ellipse cx="80" cy="133" rx="50" ry="7" fill={isUnit4Active ? "#7c2d12" : "#2a1c17"} opacity="0.8" />

            {/* Slag Door Spout */}
            <path d="M 138 120 L 165 130 L 165 140 L 138 135 Z" fill="#2d1b15" stroke="#d87532" strokeWidth="1.5" />
            <text x="175" y="137" fill="#718096" fontSize="8" fontFamily="monospace">
              SLAG TAPPING
            </text>

            <polygon points="55,160 70,160 65,190 50,190" fill="#271813" stroke="#d87532" strokeWidth="2" />
          </g>

          {/* Unit Callout Label & Number Badge */}
          <g transform="translate(1160, 390)">
            <rect
              x="0"
              y="0"
              width="155"
              height="28"
              rx="4"
              fill={isUnit4Active ? "#151b24" : "#0d1117"}
              stroke={isUnit4Active ? "#d87532" : "rgba(255,255,255,0.15)"}
              strokeWidth="1.5"
            />
            <circle cx="14" cy="14" r="8" fill="#d87532" />
            <text x="14" y="17" textAnchor="middle" fill="#000" fontWeight="bold" fontSize="10" fontFamily="monospace">
              04
            </text>
            <text x="30" y="18" fill="#fff" fontWeight="bold" fontSize="10" fontFamily="monospace">
              EAF MELTING & REFINING
            </text>
          </g>

          <text x="1160" y="440" fill="#d87532" fontSize="9" fontFamily="monospace">
            1,650°C THERMAL BATH
          </text>
          <text x="1160" y="453" fill="#718096" fontSize="8" fontFamily="monospace">
            120 MVA SUBMERGED ARC // SLAG STRIP
          </text>
        </g>

        {/* ============================================================= */}
        {/* UNIT 05: CONTINUOUS STRAND BILLET CASTER & WATER QUENCH       */}
        {/* ============================================================= */}
        <g
          id="unit-05"
          onClick={() => onSelectStep(4)}
          onMouseEnter={() => setHoveredStep(4)}
          onMouseLeave={() => setHoveredStep(null)}
          className="cursor-pointer group"
          opacity={isUnit5Active ? 1 : 0.5}
        >
          {/* Transfer Launder */}
          <path
            d="M 1030 580 L 1000 645 L 440 680"
            fill="none"
            stroke={isUnit5Active ? "url(#moltenStreamGrad)" : "#3a251f"}
            strokeWidth="5"
            strokeLinecap="round"
            filter={isUnit5Active ? "url(#orangeGlow)" : "none"}
          />
          <text x="700" y="665" textAnchor="middle" fill="#d87532" fontSize="8" fontFamily="monospace">
            HOT LIQUID METALLURGICAL LAUNDER // 1,600°C TRANSFER
          </text>

          {/* CASTER ASSEMBLY */}
          <g transform="translate(420, 665)">
            <polygon
              points="0,15 65,15 55,45 10,45"
              fill={isUnit5Active ? "#201815" : "#11161d"}
              stroke={isUnit5Active ? "#d87532" : "#3b495c"}
              strokeWidth="2"
            />
            <rect x="30" y="0" width="5" height="40" fill="#4a5568" stroke="#d87532" strokeWidth="1" />
            <circle cx="32" cy="0" r="4" fill="#d87532" />

            <rect x="29" y="45" width="7" height="15" fill="#2d3748" stroke="#d87532" strokeWidth="1" />

            {/* Copper Mold */}
            <rect
              x="20"
              y="60"
              width="25"
              height="35"
              rx="2"
              fill="#261c16"
              stroke={isUnit5Active ? "#ffab00" : "#48596f"}
              strokeWidth="2"
            />
            <path d="M 15 65 L 20 65 M 15 85 L 20 85 M 45 65 L 50 65 M 45 85 L 50 85" stroke="#38bdf8" strokeWidth="2" />

            {/* Curved Apron Rollers */}
            <g stroke="#374454" strokeWidth="2">
              <circle cx="48" cy="105" r="5" fill="#18222d" />
              <circle cx="62" cy="100" r="5" fill="#18222d" />
              <circle cx="80" cy="115" r="5" fill="#18222d" />
              <circle cx="92" cy="108" r="5" fill="#18222d" />
              <circle cx="120" cy="120" r="6" fill="#18222d" stroke={isUnit5Active ? "#d87532" : "#374454"} />
              <circle cx="120" cy="106" r="6" fill="#18222d" stroke={isUnit5Active ? "#d87532" : "#374454"} />
              <circle cx="170" cy="120" r="7" fill="#18222d" stroke={isUnit5Active ? "#d87532" : "#374454"} />
              <circle cx="170" cy="104" r="7" fill="#18222d" stroke={isUnit5Active ? "#d87532" : "#374454"} />
            </g>

            {/* Curved Steel Strand */}
            <path
              d="M 32 95 Q 60 115 120 113 L 260 113"
              fill="none"
              stroke={isUnit5Active ? "url(#billetGrad)" : "#3a2a22"}
              strokeWidth="9"
              strokeLinecap="round"
              filter={isUnit5Active ? "url(#orangeGlow)" : "none"}
            />

            {/* Quench Spray */}
            {isUnit5Active && (
              <g stroke="#38bdf8" strokeWidth="1" strokeDasharray="1 3" opacity="0.8">
                <line x1="68" y1="90" x2="72" y2="105" />
                <line x1="78" y1="90" x2="82" y2="107" />
                <line x1="98" y1="92" x2="102" y2="110" />
                <line x1="68" y1="125" x2="72" y2="115" />
                <line x1="88" y1="128" x2="92" y2="118" />
              </g>
            )}

            {/* Flying Torch */}
            <g transform="translate(240, 90)">
              <rect
                x="0"
                y="0"
                width="28"
                height="45"
                rx="2"
                fill="#161e29"
                stroke={isUnit5Active ? "#d87532" : "#3b4859"}
                strokeWidth="2"
              />
              <line x1="14" y1="0" x2="14" y2="45" stroke="#ffab00" strokeWidth="2" />
              {isUnit5Active && (
                <circle cx="14" cy="23" r="5" fill="#ffffff" filter="url(#orangeGlow)" />
              )}
            </g>

            {/* Cut Billets */}
            <g transform="translate(280, 107)">
              <rect
                x="0"
                y="0"
                width="65"
                height="12"
                rx="2"
                fill={isUnit5Active ? "url(#billetGrad)" : "#3d2d24"}
                stroke={isUnit5Active ? "#ffab00" : "#48596f"}
                strokeWidth="1.5"
              />
              <rect
                x="80"
                y="0"
                width="65"
                height="12"
                rx="2"
                fill={isUnit5Active ? "url(#billetGrad)" : "#3d2d24"}
                stroke={isUnit5Active ? "#ffab00" : "#48596f"}
                strokeWidth="1.5"
              />
            </g>
          </g>

          {/* Unit Callout Label & Number Badge */}
          <g transform="translate(390, 615)">
            <rect
              x="0"
              y="0"
              width="165"
              height="28"
              rx="4"
              fill={isUnit5Active ? "#151b24" : "#0d1117"}
              stroke={isUnit5Active ? "#d87532" : "rgba(255,255,255,0.15)"}
              strokeWidth="1.5"
            />
            <circle cx="14" cy="14" r="8" fill="#d87532" />
            <text x="14" y="17" textAnchor="middle" fill="#000" fontWeight="bold" fontSize="10" fontFamily="monospace">
              05
            </text>
            <text x="30" y="18" fill="#fff" fontWeight="bold" fontSize="10" fontFamily="monospace">
              CONTINUOUS STRAND CASTER
            </text>
          </g>

          <text x="580" y="810" fill="#d87532" fontSize="9" fontFamily="monospace">
            CURVED RADIUS CASTING // WATER SPRAY QUENCH
          </text>
          <text x="580" y="823" fill="#718096" fontSize="8" fontFamily="monospace">
            CONTINUOUS STRUCTURAL BILLETS (150x150mm)
          </text>
        </g>

        {/* ============================================================= */}
        {/* UNIT 06: OES SPECTROMETER ASSAY & CLOSED-LOOP SUPPLY           */}
        {/* ============================================================= */}
        <g
          id="unit-06"
          onClick={() => onSelectStep(5)}
          onMouseEnter={() => setHoveredStep(5)}
          onMouseLeave={() => setHoveredStep(null)}
          className="cursor-pointer group"
          opacity={isUnit6Active ? 1 : 0.5}
        >
          <line x1="880" y1="775" x2="980" y2="775" stroke={isUnit6Active ? "#d87532" : "#334151"} strokeWidth="5" />

          {/* ROBOTIC OES */}
          <g transform="translate(980, 710)">
            <path d="M 0 65 L 0 0 L 80 0 L 80 65" fill="none" stroke="#2c3747" strokeWidth="4" />
            <rect
              x="25"
              y="-5"
              width="30"
              height="18"
              rx="2"
              fill="#18222d"
              stroke={isUnit6Active ? "#38bdf8" : "#48596f"}
              strokeWidth="2"
            />
            <line x1="40" y1="13" x2="40" y2="38" stroke="#48596f" strokeWidth="3" />
            <circle cx="40" cy="38" r="4" fill="#38bdf8" />
            <line x1="40" y1="38" x2="48" y2="58" stroke="#38bdf8" strokeWidth="2" />

            {isUnit6Active && (
              <g>
                <line x1="48" y1="58" x2="48" y2="68" stroke="#38bdf8" strokeWidth="2.5" filter="url(#laserGlow)" />
                <circle cx="48" cy="68" r="4" fill="#ffffff" filter="url(#orangeGlow)" />
              </g>
            )}

            <g transform="translate(85, 0)">
              <rect
                x="0"
                y="0"
                width="85"
                height="45"
                rx="3"
                fill="#0d141d"
                stroke={isUnit6Active ? "#38bdf8" : "#222f3e"}
                strokeWidth="1.5"
              />
              <text x="6" y="14" fill="#38bdf8" fontSize="8" fontFamily="monospace" fontWeight="bold">
                OES ASSAY [PASS]
              </text>
              <text x="6" y="26" fill="#94a3b8" fontSize="7" fontFamily="monospace">
                Fe: 98.6% · C: 0.2%
              </text>
              <text x="6" y="37" fill="#4ade80" fontSize="7" fontFamily="monospace">
                ASTM A615 CERT
              </text>
            </g>
          </g>

          {/* PALLETIZED BUNDLES */}
          <g transform="translate(1170, 745)">
            <rect x="0" y="32" width="95" height="10" fill="#2d2217" stroke="#4a3726" strokeWidth="1" />
            <rect x="5" y="20" width="85" height="12" rx="2" fill="#2d3748" stroke="#718096" strokeWidth="1.5" />
            <rect x="10" y="8" width="75" height="12" rx="2" fill="#374357" stroke="#a0aec0" strokeWidth="1.5" />
            <line x1="25" y1="6" x2="25" y2="34" stroke="#ffab00" strokeWidth="2" />
            <line x1="70" y1="6" x2="70" y2="34" stroke="#ffab00" strokeWidth="2" />

            <g transform="translate(90, 8)">
              <circle
                cx="15"
                cy="15"
                r="14"
                fill={isUnit6Active ? "#151d27" : "#0d1117"}
                stroke={isUnit6Active ? "#22c55e" : "#3b4a5d"}
                strokeWidth="2"
              />
              <path d="M 9 15 L 14 20 L 22 10" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" />
            </g>
          </g>

          {/* FREIGHT RAIL CAR LOGISTICS */}
          <g transform="translate(1320, 755)">
            <rect
              x="0"
              y="18"
              width="180"
              height="16"
              rx="2"
              fill="#18222d"
              stroke={isUnit6Active ? "#d87532" : "#374558"}
              strokeWidth="2"
            />
            <circle cx="35" cy="40" r="9" fill="#11161d" stroke="#48596f" strokeWidth="2" />
            <circle cx="65" cy="40" r="9" fill="#11161d" stroke="#48596f" strokeWidth="2" />
            <circle cx="125" cy="40" r="9" fill="#11161d" stroke="#48596f" strokeWidth="2" />
            <circle cx="155" cy="40" r="9" fill="#11161d" stroke="#48596f" strokeWidth="2" />
            <line x1="-15" y1="49" x2="210" y2="49" stroke="#334155" strokeWidth="3" />

            <rect x="25" y="4" width="130" height="14" rx="2" fill="#303b4b" stroke="#718096" strokeWidth="1" />
            <line x1="50" y1="2" x2="50" y2="20" stroke="#d87532" strokeWidth="1.5" />
            <line x1="100" y1="2" x2="100" y2="20" stroke="#d87532" strokeWidth="1.5" />

            <g transform="translate(185, 12)">
              <polygon points="0,0 22,14 0,28" fill="#d87532" filter="url(#orangeGlow)" />
            </g>
          </g>

          {/* Unit Callout Label & Number Badge */}
          <g transform="translate(1140, 680)">
            <rect
              x="0"
              y="0"
              width="170"
              height="28"
              rx="4"
              fill={isUnit6Active ? "#151b24" : "#0d1117"}
              stroke={isUnit6Active ? "#d87532" : "rgba(255,255,255,0.15)"}
              strokeWidth="1.5"
            />
            <circle cx="14" cy="14" r="8" fill="#d87532" />
            <text x="14" y="17" textAnchor="middle" fill="#000" fontWeight="bold" fontSize="10" fontFamily="monospace">
              06
            </text>
            <text x="30" y="18" fill="#fff" fontWeight="bold" fontSize="10" fontFamily="monospace">
              OES ASSAY & DISPATCH
            </text>
          </g>

          <text x="1320" y="835" fill="#d87532" fontSize="9" fontFamily="monospace" fontWeight="bold">
            CLOSED-LOOP INDUSTRIAL DISPATCH →
          </text>
          <text x="1320" y="848" fill="#718096" fontSize="8" fontFamily="monospace">
            AUTOMOTIVE · AEROSPACE · INFRASTRUCTURE
          </text>
        </g>
      </svg>
    </div>
  );
}
