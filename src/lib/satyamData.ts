// SATYAM Data & Constants ported from index.html

export const LG = (() => {
  const W = 172, H = 106, cx = 68.3, D2R = Math.PI / 180;
  const arc = (c: [number, number], r: number, a0: number, a1: number, n = 14): [number, number][] =>
    Array.from({ length: n + 1 }, (_, i) => {
      const a = a0 + ((a1 - a0) * i) / n;
      return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)];
    });
  const rect: [number, number][] = [
    [0, 0],
    [W, 0],
    [W, H],
    [0, H],
  ];
  const half = 53.1, k = half / H;
  const tri: [number, number][] = [
    [cx, 0],
    [cx + half, H],
    [cx - half, H],
  ];
  const dL = cx - 20.2, dR = cx + 20.2, dY = 39.3, rr = 12, dB = 75;
  const drop: [number, number][] = [
    [cx, 0],
    [dR, dY],
    ...arc([dR - rr, dB - rr], rr, 0, 90 * D2R, 10),
    ...arc([dL + rr, dB - rr], rr, 90 * D2R, 180 * D2R, 10),
    [dL, dY],
  ];
  const bc = [cx, 38.2], R = 67.8, A = k * k + 1, B = -2 * bc[1], C = bc[1] * bc[1] - R * R;
  const y1 = (-B + Math.sqrt(B * B - 4 * A * C)) / (2 * A), x1 = cx - k * y1, a1 = Math.atan2(y1 - bc[1], x1 - bc[0]);
  const cL: [number, number][] = [[cx - half, H], [x1, y1], ...arc(bc as [number, number], R, a1, Math.PI / 2, 26).slice(1)];
  const cR: [number, number][] = cL.map(([x, y]) => [2 * cx - x, y]);
  const m: [number, number][] = [
    [88.6, 0],
    [88.6, 66],
    [102.25, 64.75],
    [104.25, 45.25],
    [110.75, 65.5],
    [131.75, 65.75],
    [140.5, 44],
    [139.8, 106],
    [153.4, 106],
    [153.8, 0],
    [139, 0],
    [121.25, 51.25],
    [104.25, 0],
  ];
  return {
    W,
    H,
    layers: [
      { id: "gold", fill: "#D9AE48", polys: [rect], z: 0, dz: -0.55, dx: 0, dy: 0, rz: 0, depth: 0.16, metal: 0.92, rough: 0.28 },
      { id: "m", fill: "#E51933", polys: [m], z: 0.2, dz: 0.35, dx: 0.4, dy: 0.14, rz: 0.12, depth: 0.1, metal: 0.35, rough: 0.3 },
      { id: "tri", fill: "#FAF9F5", polys: [tri], z: 0.34, dz: 1.0, dx: -0.25, dy: -0.22, rz: -0.1, depth: 0.1, metal: 0.1, rough: 0.42 },
      { id: "navy", fill: "#2C2E7B", polys: [drop, cL, cR], z: 0.48, dz: 1.7, dx: 0.05, dy: 0.34, rz: 0.06, depth: 0.1, metal: 0.5, rough: 0.3 },
      { id: "dot", fill: "#E51933", circle: { cx, cy: 60.9, r: 5.3 }, z: 0.62, dz: 2.5, dx: 0.2, dy: 0.12, rz: 0, depth: 0.1, metal: 0.4, rough: 0.25 },
    ],
  };
})();

export function logoSvg(): string {
  const p = (pts: [number, number][]) => pts.map((q) => q[0].toFixed(2) + "," + q[1].toFixed(2)).join(" ");
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${LG.W} ${LG.H}" role="img" aria-label="SATYAM Metals logo">`;
  LG.layers.forEach((L) => {
    s +=
      `<g class="lg lg-${L.id}">` +
      (L.polys
        ? L.polys.map((pl) => `<polygon points="${p(pl)}" fill="${L.fill}"/>`).join("")
        : `<circle cx="${L.circle?.cx}" cy="${L.circle?.cy}" r="${L.circle?.r}" fill="${L.fill}"/>`) +
      `</g>`;
  });
  s += `</svg>`;
  return s;
}

export const CATS = [
  {
    n: "01",
    t: "Ferrous scrap",
    tex: "ferrous",
    d: "Iron- and steel-based scrap for steel mills and foundries — HMS, shredded, turnings, cast iron and more.",
    items: [
      "HMS 1",
      "HMS 1 & 2",
      "Bushelling scrap",
      "Tin can shredded",
      "Shredded 211",
      "Incinerated & shredded scrap",
      "Tire wire",
      "Steel turnings",
      "Used rails",
      "Cast iron borings",
      "Cast iron solid scrap",
      "Tin circles",
      "Tin coated scrap",
      "Secondary coils, sheets, plates, pipes",
      "Rerolling plates",
    ],
  },
  {
    n: "02",
    t: "Non-ferrous scrap",
    tex: "nonferrous",
    d: "Aluminium, brass, alloys and other non-iron metals recovered and traded worldwide.",
    items: ["Aluminium tense", "Brass honey", "Alloy wheels", "Magnesium scrap", "Chrome scrap", "Motors / generators"],
  },
  {
    n: "03",
    t: "Ferro-alloys",
    tex: "alloy",
    d: "Alloy additions for steel and foundry production, traded on enquiry.",
    items: [],
  },
  {
    n: "04",
    t: "Base metals",
    tex: "base",
    d: "Industrial base metals traded on enquiry.",
    items: [],
  },
  {
    n: "05",
    t: "Minor metals",
    tex: "minor",
    d: "Specialty minor metals traded on enquiry.",
    items: [],
  },
  {
    n: "06",
    t: "Reusable & other",
    tex: "reuse",
    d: "Equipment and materials with a life beyond the melt.",
    items: ["Used robots", "Reusable sheets", "OCC paper waste"],
  },
];

export const CHAPTERS = [
  { t: "Technical knowledge", p: "Technical expertise behind every grade — so what is promised is what is loaded." },
  { t: "Global supplier relationships", p: "A broad network of major recycling companies and industries, and leading global freight forwarders." },
  { t: "Intelligent logistics", p: "Bulk-vessel logistics: yards that load up to 35,000 MT per vessel, handling up to 4,000 MT a day." },
  { t: "Timely delivery", p: "Quality delivered on schedule. Timeliness is one of the three pillars of our mission." },
  { t: "Transparent information", p: "Open-book sharing of market information, so buyers and sellers decide on equal ground." },
  { t: "Customer-focused solutions", p: "Tailored to each industry — foundry scrap, reusable scrap and higher-value automotive scrap for European customers." },
];

export const HS_DATA = [
  { t: "HMS & ferrous scrap", d: "Heavy melting steel and mixed ferrous scrap for mills and foundries.", tag: "Ferrous", img: "/images/experience/pile.jpg" },
  { t: "Plates & sections", d: "Secondary sheets, plates and sections for rerolling and remelt.", tag: "Ferrous", img: "/images/experience/bars.jpg" },
  { t: "Pipes", d: "Secondary pipes, listed among our ferrous products.", tag: "Ferrous", img: "/images/experience/pipes.jpg" },
  { t: "Aluminium", d: "Aluminium tense and other non-ferrous scrap, traded worldwide.", tag: "Non-ferrous", img: "/images/experience/alu.jpg" },
  { t: "Alloy wheels", d: "Alloy wheels and automotive scrap for foundries.", tag: "Non-ferrous", img: "/images/experience/wheels.jpg" },
  { t: "Material handling", d: "Machines that load up to 4,000 MT a day.", tag: "Operations", img: "/images/experience/grabs.jpg" },
  { t: "Cargo-hold loading", d: "Bulk vessels loaded with up to 35,000 MT of scrap per vessel.", tag: "Logistics", img: "/images/experience/cat.jpg" },
];

export const MAP_NODES: Record<string, { lon: number; lat: number; label: string; dx: number; dy: number; al: CanvasTextAlign; zone?: boolean; hub?: boolean }> = {
  fl: { lon: -80.3, lat: 25.8, label: "Florida · SATYAM Metals LLC", dx: 14, dy: -10, al: "left" },
  am: { lon: -70, lat: 3, label: "Scrap yards · Central & South America", dx: -14, dy: 26, al: "left", zone: true },
  eu: { lon: 9, lat: 49, label: "Europe", dx: 0, dy: -16, al: "center" },
  naf: { lon: 8, lat: 30, label: "North Africa", dx: -12, dy: 22, al: "center" },
  dxb: { lon: 55.3, lat: 25.2, label: "Dubai · HQ", dx: 0, dy: 28, al: "center", hub: true },
  sa: { lon: 78, lat: 21, label: "South Asia", dx: 0, dy: 26, al: "center" },
  sea: { lon: 106, lat: 11, label: "Southeast Asia", dx: 0, dy: 28, al: "center" },
};

export const MAP_ROUTES = [
  ["fl", "am"],
  ["am", "naf"],
  ["am", "eu"],
  ["am", "dxb"],
  ["dxb", "sa"],
  ["dxb", "sea"],
];

export const MAP_BOUNDS = { lon0: -125, lon1: 155, lat0: 74, lat1: -42 };
