"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Anchor, 
  Radio, 
  MapPin, 
  ArrowRight, 
  Clock 
} from "lucide-react";

interface PortNode {
  id: string;
  name: string;
  region: string;
  country: string;
  x: number; // percentage on SVG 0-1000
  y: number; // percentage on SVG 0-500
  role: string;
  depth: string;
  dailyCapacity: string;
  activeVessel: string;
  cargo: string;
  telemetry: string;
  status: "ONLINE" | "LOADING" | "IN_TRANSIT" | "DISCHARGE";
}

const PORT_NODES: PortNode[] = [
  {
    id: "fl",
    name: "Tampa & Miami Deep Berths",
    region: "Florida, USA",
    country: "United States",
    x: 245,
    y: 205,
    role: "SATYAM Metals LLC — North American Export Base",
    depth: "12.8m Minimum Draft Quay",
    dailyCapacity: "3,800 MT / Day",
    activeVessel: "CS Satira (Handysize)",
    cargo: "ISRI 200-206 (HMS 1 & 2)",
    telemetry: "BERTH 04 · AIS SIGNAL ACTIVE · 28.5°N 82.4°W",
    status: "LOADING",
  },
  {
    id: "rot",
    name: "Port of Rotterdam & Antwerp",
    region: "Northwest Europe",
    country: "Netherlands & Belgium",
    x: 505,
    y: 140,
    role: "EU-Norm Compliant Scrap Recovery Terminal",
    depth: "14.5m Deepwater Basin",
    dailyCapacity: "4,200 MT / Day",
    activeVessel: "Cielo Di Palermo",
    cargo: "Secondary Automotive Alloys & Heavy Melts",
    telemetry: "MAASVLAKTE TERMINAL · GREEN AUDIT CERTIFIED",
    status: "DISCHARGE",
  },
  {
    id: "dxb",
    name: "Dubai (Jebel Ali Port)",
    region: "Global Headquarters",
    country: "United Arab Emirates",
    x: 645,
    y: 220,
    role: "Global Executive Governance & LME Trade Desk",
    depth: "15.0m Container & Bulk Quay",
    dailyCapacity: "5,000+ MT Daily Dispatch",
    activeVessel: "Charter Fleet Command",
    cargo: "Ferrous, Non-Ferrous & Industrial Alloys",
    telemetry: "CENTRAL NERVE DESK · MULTI-CURRENCY LC CLEARANCE",
    status: "ONLINE",
  },
  {
    id: "am",
    name: "Central & South America Yards",
    region: "Caribbean & Pacific Coast",
    country: "Americas Aggregation",
    x: 275,
    y: 310,
    role: "Deep-Water Scrap Aggregation & Processing",
    depth: "13.2m Tidal Berth",
    dailyCapacity: "4,000 MT / Day",
    activeVessel: "Bulk Carrier Parcel 03",
    cargo: "HMS 1 & 2 / Bushelling / Shredded 211",
    telemetry: "DIRECT YARD ACCESS · CRANE STOWAGE 35,000 MT",
    status: "LOADING",
  },
  {
    id: "in",
    name: "Mundra & Nhava Sheva",
    region: "Indian Subcontinent",
    country: "India",
    x: 715,
    y: 245,
    role: "Direct Induction Furnace & Foundry Melt Supply",
    depth: "14.0m Bulk Anchorage",
    dailyCapacity: "4,500 MT / Day",
    activeVessel: "Trans-Indian Carrier",
    cargo: "Certified Foundry Melts & Secondary Steel",
    telemetry: "DIRECT CONVEYOR DISCHARGE TO RAIL & ROAD",
    status: "DISCHARGE",
  },
  {
    id: "sea",
    name: "Singapore & Malacca Strait",
    region: "Southeast Asia Ring",
    country: "Singapore & Malaysia",
    x: 805,
    y: 295,
    role: "Asia-Pacific Maritime Transshipment Hub",
    depth: "16.0m Deep-Sea Channel",
    dailyCapacity: "3,500 MT / Day",
    activeVessel: "Pacific Feeder 02",
    cargo: "Aluminium Tense, Taint/Tabor, High Purity Wheels",
    telemetry: "TRANS-PACIFIC AIS ROUTE · ZERO CONGESTION",
    status: "ONLINE",
  },
];

interface TradeLane {
  id: string;
  from: string;
  to: string;
  path: string;
  label: string;
  material: string;
  frequency: string;
}

const TRADE_LANES: TradeLane[] = [
  {
    id: "tl1",
    from: "Tampa / Miami (USA)",
    to: "Rotterdam (Europe)",
    path: "M 245 205 Q 375 140 505 140",
    label: "TRANSATLANTIC BULK METALS CORRIDOR",
    material: "HMS 1 & 2 / Handymax Parcels up to 35,000 MT",
    frequency: "Continuous Monthly Charters",
  },
  {
    id: "tl2",
    from: "Central America",
    to: "Rotterdam (Europe)",
    path: "M 275 310 Q 400 200 505 140",
    label: "AMERICAS BREAKBULK SCRAP CORRIDOR",
    material: "Deep-water processed industrial scrap",
    frequency: "Bi-Weekly Sailings",
  },
  {
    id: "tl3",
    from: "Rotterdam",
    to: "Dubai (UAE)",
    path: "M 505 140 Q 560 170 645 220",
    label: "EURO-GULF SPECIALTY METALS TRANSIT",
    material: "Automotive alloys, clean bushelling & foundry feedstock",
    frequency: "Direct Maritime Link",
  },
  {
    id: "tl4",
    from: "Dubai (UAE)",
    to: "Mundra / Nhava Sheva (India)",
    path: "M 645 220 Q 680 235 715 245",
    label: "ARABIAN SEA INDUSTRIAL SMELTING CORRIDOR",
    material: "Primary foundry scrap & induction furnace charges",
    frequency: "Weekly Heavy Lift Movements",
  },
  {
    id: "tl5",
    from: "Mundra (India)",
    to: "Singapore (SE Asia)",
    path: "M 715 245 Q 760 270 805 295",
    label: "INDIAN OCEAN / PACIFIC RECYCLING ARTERY",
    material: "Non-ferrous alloy wheels & high-yield ingots",
    frequency: "Regular Container & Bulk Parcels",
  },
];

export function InteractiveTradeCorridorsMap() {
  const [activePortId, setActivePortId] = useState<string>("dxb");
  const [activeLaneId, setActiveLaneId] = useState<string>("tl1");
  const [liveClock, setLiveClock] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const d = new Date();
      setLiveClock(
        d.toLocaleTimeString("en-US", {
          hour12: false,
          timeZone: "UTC",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }) + " UTC"
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const activePort = PORT_NODES.find((p) => p.id === activePortId) || PORT_NODES[0];

  return (
    <div className="w-full rounded-3xl overflow-hidden border border-white/15 bg-gradient-to-b from-[#0c0e12] via-[#090a0d] to-[#060709] shadow-2xl p-6 sm:p-8 lg:p-10 relative">
      {/* Decorative Subtle Grid Background */}
      <div 
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }}
      />

      {/* Top Header Command Bar */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#F26A21] mb-1.5">
            <Radio className="w-3.5 h-3.5 animate-pulse text-[#F26A21]" />
            <span>GLOBAL SATELLITE AIS CORRIDOR MONITOR</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-medium uppercase tracking-tight text-white">
            TRANSOCEANIC TRADE LANES &amp; DEEP-WATER BERTHS
          </h3>
        </div>

        {/* Live Metrics Ticker */}
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-zinc-300">
            <Clock className="w-3.5 h-3.5 text-[#F26A21]" />
            <span>{liveClock || "00:00:00 UTC"}</span>
          </div>
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>42+ PORTS ACTIVE</span>
          </div>
        </div>
      </div>

      {/* Main Interactive Stage: SVG Map + Sidebar Dossier */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Interactive SVG Map (8 Cols) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="relative w-full aspect-[2/1] rounded-2xl overflow-hidden bg-black/60 border border-white/10 p-2 sm:p-4 shadow-inner">
            <svg
              viewBox="0 0 1000 500"
              className="w-full h-full select-none"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                {/* Glow Filter for Active Nodes */}
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>

                {/* Animated Line Gradient */}
                <linearGradient id="laneGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#F26A21" stopOpacity="0.3" />
                  <stop offset="50%" stopColor="#F26A21" stopOpacity="1" />
                  <stop offset="100%" stopColor="#D9AE48" stopOpacity="0.4" />
                </linearGradient>
              </defs>

              {/* Simplified Abstract Continental Outlines for Context */}
              <g opacity="0.16" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="3 3">
                {/* North America */}
                <path d="M 120 80 Q 220 70 280 120 T 260 220 T 210 260 T 140 200 Z" fill="white" fillOpacity="0.03" />
                {/* South America */}
                <path d="M 260 280 Q 340 320 320 420 T 270 470 T 240 360 Z" fill="white" fillOpacity="0.03" />
                {/* Europe */}
                <path d="M 460 100 Q 550 90 560 170 T 480 200 T 440 140 Z" fill="white" fillOpacity="0.03" />
                {/* Africa */}
                <path d="M 460 210 Q 560 220 540 350 T 480 430 T 430 280 Z" fill="white" fillOpacity="0.03" />
                {/* Asia */}
                <path d="M 570 90 Q 750 70 860 150 T 800 290 T 650 250 T 570 170 Z" fill="white" fillOpacity="0.03" />
                {/* Australia */}
                <path d="M 780 340 Q 860 330 870 410 T 780 420 Z" fill="white" fillOpacity="0.03" />
              </g>

              {/* Latitude / Longitude Subtle Crosslines */}
              <line x1="0" y1="250" x2="1000" y2="250" stroke="#ffffff" strokeOpacity="0.05" strokeDasharray="4 6" />
              <line x1="500" y1="0" x2="500" y2="500" stroke="#ffffff" strokeOpacity="0.05" strokeDasharray="4 6" />

              {/* Maritime Corridors (Curved Animated Arcs) */}
              {TRADE_LANES.map((lane) => {
                const isLaneActive = lane.id === activeLaneId;
                return (
                  <g key={lane.id} className="cursor-pointer" onClick={() => setActiveLaneId(lane.id)}>
                    {/* Underlying Glow Track */}
                    <path
                      d={lane.path}
                      stroke={isLaneActive ? "#F26A21" : "#ffffff"}
                      strokeWidth={isLaneActive ? 3 : 1.2}
                      strokeOpacity={isLaneActive ? 0.9 : 0.18}
                      fill="none"
                      filter={isLaneActive ? "url(#glow)" : undefined}
                    />

                    {/* Animated Flowing Pulse */}
                    <path
                      d={lane.path}
                      stroke="url(#laneGrad)"
                      strokeWidth={isLaneActive ? 3.5 : 1.8}
                      strokeDasharray="8 14"
                      className="animate-[dashMove_14s_linear_infinite]"
                      fill="none"
                    />
                  </g>
                );
              })}

              {/* Port Hub Nodes with Interactive Radar Rings */}
              {PORT_NODES.map((port) => {
                const isSelected = port.id === activePortId;
                return (
                  <g
                    key={port.id}
                    className="cursor-pointer group"
                    onClick={() => setActivePortId(port.id)}
                    transform={`translate(${port.x}, ${port.y})`}
                  >
                    {/* Outer Expanding Pulse Ring */}
                    <circle
                      r={isSelected ? 16 : 8}
                      fill="none"
                      stroke={isSelected ? "#F26A21" : "#D9AE48"}
                      strokeWidth={1.5}
                      strokeOpacity={isSelected ? 0.8 : 0.3}
                      className={isSelected ? "animate-ping origin-center" : "group-hover:stroke-opacity-70"}
                    />

                    {/* Mid Ring */}
                    <circle
                      r={isSelected ? 8 : 5}
                      fill={isSelected ? "#F26A21" : "#17191C"}
                      stroke={isSelected ? "#FFFFFF" : "#F26A21"}
                      strokeWidth={2}
                      filter="url(#glow)"
                    />

                    {/* Center Core Dot */}
                    <circle r={2.5} fill="#FFFFFF" />

                    {/* Port Name Label */}
                    <text
                      x={12}
                      y={4}
                      fill={isSelected ? "#FFFFFF" : "#A8ADB2"}
                      fontSize={11}
                      fontFamily="monospace"
                      fontWeight={isSelected ? "700" : "500"}
                      className="transition-colors group-hover:fill-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
                    >
                      {port.region}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Bottom HUD Legend */}
            <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-black/80 backdrop-blur-md border border-white/10 font-mono text-[10px] text-zinc-400">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5 text-white">
                  <span className="w-2 h-2 rounded-full bg-[#F26A21]" />
                  Verified Port Node
                </span>
                <span className="flex items-center gap-1.5 text-zinc-400">
                  <span className="w-3 h-0.5 bg-[#F26A21]" />
                  Active Bulk Voyage Lane
                </span>
              </div>
              <span className="text-[#F26A21]">CLICK ANY NODE FOR LIVE TELEMETRY</span>
            </div>
          </div>

          {/* Trade Lanes Quick Switcher Bar */}
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
              FEATURED MARITIME CORRIDORS:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {TRADE_LANES.map((lane) => {
                const isSelected = lane.id === activeLaneId;
                return (
                  <button
                    key={lane.id}
                    onClick={() => setActiveLaneId(lane.id)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? "bg-[#F26A21]/15 border-[#F26A21] text-white shadow-[0_0_20px_rgba(242,106,33,0.25)]"
                        : "bg-white/[0.02] border-white/10 text-zinc-400 hover:text-white hover:bg-white/[0.04]"
                    }`}
                  >
                    <div className="font-bold text-xs uppercase text-white truncate">
                      {lane.from} ➔ {lane.to}
                    </div>
                    <div className="font-mono text-[10px] text-zinc-400 mt-1 line-clamp-1">
                      {lane.material}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Active Port Dossier & Live Telemetry (4 Cols) */}
        <div className="lg:col-span-4 flex flex-col gap-5 bg-white/[0.03] border border-white/15 backdrop-blur-xl p-6 rounded-2xl shadow-2xl">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Anchor className="w-4 h-4 text-[#F26A21]" />
              <span className="font-mono text-xs font-bold uppercase text-white">
                PORT DOSSIER // {activePort.country}
              </span>
            </div>
            <span
              className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold ${
                activePort.status === "LOADING"
                  ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                  : activePort.status === "DISCHARGE"
                  ? "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                  : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
              }`}
            >
              {activePort.status}
            </span>
          </div>

          <div>
            <h4 className="text-xl sm:text-2xl font-bold uppercase text-white tracking-tight">
              {activePort.name}
            </h4>
            <div className="flex items-center gap-1.5 font-mono text-xs text-zinc-400 mt-1">
              <MapPin className="w-3.5 h-3.5 text-[#F26A21]" />
              <span>{activePort.region}</span>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-black/60 border border-white/10 font-mono text-xs text-zinc-300 space-y-1.5 shadow-inner">
            <div className="text-[10px] text-[#F26A21] uppercase font-bold tracking-wider">
              OPERATIONAL ROLE:
            </div>
            <div className="text-white font-medium leading-relaxed">
              {activePort.role}
            </div>
          </div>

          {/* Key Metric Specs */}
          <div className="space-y-3 font-mono text-xs text-zinc-300 pt-2 border-t border-white/10">
            <div className="flex items-center justify-between py-1.5 border-b border-white/5">
              <span className="text-zinc-500">QUAYSIDE DRAFT</span>
              <span className="text-white font-bold">{activePort.depth}</span>
            </div>
            <div className="flex items-center justify-between py-1.5 border-b border-white/5">
              <span className="text-zinc-500">DAILY LOADING SPEED</span>
              <span className="text-[#F26A21] font-bold">{activePort.dailyCapacity}</span>
            </div>
            <div className="flex items-center justify-between py-1.5 border-b border-white/5">
              <span className="text-zinc-500">PRIMARY COMMODITY</span>
              <span className="text-white font-semibold text-right max-w-[180px] truncate">
                {activePort.cargo}
              </span>
            </div>
            <div className="flex items-center justify-between py-1.5">
              <span className="text-zinc-500">ACTIVE VESSEL</span>
              <span className="text-emerald-400 font-bold">{activePort.activeVessel}</span>
            </div>
          </div>

          {/* Telemetry Footer */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-between font-mono text-[10px] text-zinc-400">
            <span className="truncate max-w-[200px]">{activePort.telemetry}</span>
            <span className="text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              AIS VERIFIED
            </span>
          </div>

          <Link
            href="/#contact"
            className="w-full mt-2 py-3 rounded-xl bg-[#F26A21] hover:bg-white text-black font-bold font-mono text-xs uppercase tracking-wider text-center transition-all shadow-[0_0_20px_rgba(242,106,33,0.3)] flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>INQUIRE ON THIS TRADE CORRIDOR</span>
            <ArrowRight className="w-3.5 h-3.5 text-black" />
          </Link>
        </div>
      </div>
    </div>
  );
}
