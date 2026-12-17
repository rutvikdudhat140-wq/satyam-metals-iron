export interface CommodityItem {
  id: string;
  title: string;
  isriCode: string;
  category: string;
  origin: string;
  specifications: string[];
  description: string;
  keyFeature: string;
  image: string;
  link: string;
}

export interface KeyFactItem {
  id: string;
  stat: string;
  badge: string;
  title: string;
  description: string;
  image: string;
  rotation: number;
}

export interface TradingHub {
  city: string;
  country: string;
  role: string;
  coordinates: string;
}

export interface AumContent {
  brand: {
    name: string;
    fullName: string;
    group: string;
    tagline: string;
    subheadline: string;
    license: string;
    headquarters: string;
    coordinates: string;
    tradingHours: string;
  };
  navigation: {
    links: { label: string; href: string }[];
    cta: string;
  };
  hero: {
    headlineLine1: string;
    headlineLine2: string;
    secondaryText: string;
    primaryCta: string;
    secondaryCta: string;
    hudStatus: string;
    complianceNote: string;
  };
  intro: {
    eyebrow: string;
    manifestoWords: string[];
    subtext: string;
  };
  marquee: {
    words: string[];
  };
  keyFacts: {
    heading: string;
    subheading: string;
    cards: KeyFactItem[];
    tradingHubs: TradingHub[];
  };
  commodities: {
    eyebrow: string;
    heading: string;
    items: CommodityItem[];
  };
  logistics: {
    eyebrow: string;
    heading: string;
    description: string;
    vesselTypes: { type: string; capacity: string; routes: string }[];
  };
  finale: {
    stackedWords: string[];
    subtext: string;
    badge: string;
  };
  footer: {
    heading: string;
    email: string;
    phone: string;
    address: string;
    dubaiOffice: string;
    timezone: string;
    socials: { label: string; href: string }[];
    compliance: string[];
    copyright: string;
  };
}

export const content: AumContent = {
  brand: {
    name: "AUM METALS",
    fullName: "AUM SCRAP & METAL WASTE TRADING LLC",
    group: "STYAM GROUP",
    tagline: "METAL HAS ANOTHER LIFE.",
    subheadline:
      "Global metal and scrap trading. Built on trust, driven by value. Supplying induction furnaces and steel manufacturers worldwide with high-yield recycled ferrous and non-ferrous secondary raw materials.",
    license: "COMMERCIAL LICENSE NO. 1104829 // DUBAI, UAE",
    headquarters: "Dubai, United Arab Emirates",
    coordinates: "LAT: 25.2048° N • LON: 55.2708° E",
    tradingHours: "LIVE TRADING DESK ACTIVE // 08:00 - 18:00 GST",
  },
  navigation: {
    links: [
      { label: "INDEX", href: "#hero" },
      { label: "PHILOSOPHY", href: "#manifesto" },
      { label: "OPERATIONS", href: "#facts" },
      { label: "COMMODITIES", href: "#commodities" },
      { label: "LOGISTICS", href: "#logistics" },
      { label: "CONTACT", href: "#contact" },
    ],
    cta: "DIRECT TRADING INQUIRY",
  },
  hero: {
    headlineLine1: "METAL HAS",
    headlineLine2: "ANOTHER LIFE.",
    secondaryText:
      "Global metal and scrap trading house based in Dubai. Built on absolute trust, technical assaying integrity, and eco-efficient circular supply chains for global induction furnaces.",
    primaryCta: "EXPLORE COMMODITIES",
    secondaryCta: "BULK VESSEL FLEET",
    hudStatus: "DESK ACTIVE // LIVE CARGO TRANSIT",
    complianceNote: "VERIFIED COMPLIANCE WITH ISRI & SGS METALLURGICAL STANDARDS",
  },
  intro: {
    eyebrow: "THE AUM MANIFESTO // INDUSTRIAL CIRCULARITY",
    manifestoWords: [
      "AUM",
      "Scrap",
      "&",
      "Metal",
      "Waste",
      "Trading",
      "LLC",
      "is",
      "an",
      "international",
      "commodity",
      "house",
      "transforming",
      "heavy",
      "industrial",
      "scrap",
      "into",
      "high-yield",
      "secondary",
      "raw",
      "materials.",
      "We",
      "bridge",
      "global",
      "scrap",
      "sources",
      "with",
      "eco-efficient",
      "green",
      "induction",
      "steelmaking.",
      "Waste",
      "is",
      "not",
      "an",
      "end.",
      "Waste",
      "is",
      "our",
      "beginning.",
    ],
    subtext:
      "Headquartered at the crossroads of international maritime trade in Dubai, connecting bulk container and vessel routes across North America, the Middle East, Europe, and Asia.",
  },
  marquee: {
    words: ["SOURCE", "TRADE", "TRANSFORM", "REUSE"],
  },
  keyFacts: {
    heading: "CRITICAL VOLUME & INTEGRITY",
    subheading:
      "A trading desk powered by rigorous assaying standards, transparent weights, international letters of credit, and seamless bulk vessel logistics.",
    cards: [
      {
        id: "stat-1",
        stat: "500K+ MT",
        badge: "ANNUAL VOLUME",
        title: "Global Trading Tonnage",
        description:
          "High-density HMS 1/2, shredded steel scrap, and segregated non-ferrous alloys traded annually across four continents.",
        image: "/images/scrap-yard.jpg",
        rotation: -2.5,
      },
      {
        id: "stat-2",
        stat: "99.8%",
        badge: "ASSAYING ACCURACY",
        title: "Metallurgical Compliance",
        description:
          "Independent third-party inspection certificates from SGS, Bureau Veritas, and Alex Stewart verifying recovery yield.",
        image: "/images/compressed-scrap-cubes.jpg",
        rotation: 2,
      },
      {
        id: "stat-3",
        stat: "42+ PORTS",
        badge: "MARITIME CORRIDORS",
        title: "Chartered Vessel Delivery",
        description:
          "Dedicated breakbulk and containerized vessel chartering from Jebel Ali, Houston, Rotterdam, Mundra, and Haiphong.",
        image: "/images/pipes.jpg",
        rotation: -1.5,
      },
    ],
    tradingHubs: [
      { city: "DUBAI", country: "UAE", role: "GLOBAL HEADQUARTERS", coordinates: "25.2048° N, 55.2708° E" },
      { city: "HOUSTON", country: "USA", role: "NORTH AMERICAN SOURCING", coordinates: "29.7604° N, 95.3698° W" },
      { city: "MUNDRA", country: "INDIA", role: "MAJOR DISCHARGE PORT", coordinates: "22.8394° N, 69.7042° E" },
      { city: "ROTTERDAM", country: "NETHERLANDS", role: "EUROPEAN LOGISTICS", coordinates: "51.9244° N, 4.4777° E" },
      { city: "HAIPHONG", country: "VIETNAM", role: "SOUTHEAST ASIA TERMINAL", coordinates: "20.8449° N, 106.6881° E" },
    ],
  },
  commodities: {
    eyebrow: "PHYSICAL COMMODITIES & SPECIFICATIONS",
    heading: "PREMIUM SECONDARY RAW MATERIALS",
    items: [
      {
        id: "hms-1-2",
        title: "HEAVY MELTING STEEL (HMS 1 & 2)",
        isriCode: "ISRI 200 - 206",
        category: "Ferrous Heavy Scrap",
        origin: "USA • Middle East • Europe",
        specifications: [
          "HMS 1 (1/4 inch min thickness) & HMS 2 (1/8 inch min)",
          "80:20 or 70:30 commercial blend ratio",
          "Yield Recovery: 91% - 94% in induction furnace",
          "Free of mud, excessive rust, sealed cylinders, and non-metallics",
        ],
        description:
          "Industrial grade structural steel plates, pipes, structural beams, and heavy automotive cuttings cut to furnace-ready charging size (max 1.5m x 0.5m x 0.5m).",
        keyFeature: "Optimal charge density for high furnace productivity",
        image: "/images/compressed-scrap-cubes.jpg",
        link: "#contact",
      },
      {
        id: "non-ferrous-alloys",
        title: "NON-FERROUS METALS (ALUMINUM, COPPER, BRASS)",
        isriCode: "ISRI TENSE, TABOR, BIRCH, HONEY",
        category: "High-Purity Base Scrap",
        origin: "Gulf Cooperation Council • Global Auto Depots",
        specifications: [
          "Clean Aluminum Scrap: Tense (cast), Tabor (sheet), Extrusions 6063",
          "Copper Scrap: Millberry (Berry), Birch/Cliff, Heavy Wire",
          "Brass Scrap: Honey, Ocean, Ebony radiators",
          "Guaranteed low contamination, analyzed via optical emission spectrometers",
        ],
        description:
          "Hand-sorted and magnet-separated non-ferrous metals designed for direct remelt in secondary foundries and billet casting factories.",
        keyFeature: "High thermal conductivity and pure alloy recovery",
        image: "/images/pipes.jpg",
        link: "#contact",
      },
      {
        id: "shredded-steel-211",
        title: "SHREDDED STEEL SCRAP (ISRI 211)",
        isriCode: "ISRI 210 - 211",
        category: "Homogeneous Auto Shred",
        origin: "North America • Industrial Shredder Plants",
        specifications: [
          "Density: 70 lbs per cubic foot (1.12 MT/m³ minimum)",
          "Metallic yield: 92% minimum",
          "Max 0.20% copper content, 0.03% sulphur/phosphorus",
          "Mechanically shredded and magnetically separated",
        ],
        description:
          "Homogeneous fragmented steel processed through 6000HP shredders, offering rapid melting, reduced electrode consumption, and minimal slag volume.",
        keyFeature: "Rapid induction melt cycles with minimal energy loss",
        image: "/images/scrap-yard.jpg",
        link: "#contact",
      },
    ],
  },
  logistics: {
    eyebrow: "GLOBAL MARITIME FOOTPRINT",
    heading: "SEAMLESS BULK & CONTAINERIZED SHIPPING",
    description:
      "AUM manages charter party agreements, marine insurance, and customs documentation end-to-end. We operate dedicated 20ft heavy-duty containers (28-29 MT payload) and chartered Handysize bulk vessels.",
    vesselTypes: [
      {
        type: "HANDYSIZE BULK CARRIERS",
        capacity: "25,000 - 35,000 DWT",
        routes: "USA Gulf Coast ➔ West Coast India & SE Asia",
      },
      {
        type: "HEAVY-DUTY SEA CONTAINERS (20FT)",
        capacity: "Up to 28.5 MT Net Cargo",
        routes: "Jebel Ali Port ➔ Global Asian Industrial Harbors",
      },
      {
        type: "COASTAL BARGE & RAILWAY FEED",
        capacity: "3,000 - 5,000 MT per convoy",
        routes: "Inland metal collection yards to deepwater terminals",
      },
    ],
  },
  finale: {
    stackedWords: ["SOURCE.", "TRADE.", "TRANSFORM.", "REUSE."],
    subtext: "FEEDING THE WORLD'S GREEN INDUCTION FURNACES WITH INTEGRITY.",
    badge: "CIRCULAR INDUSTRIAL EXCELLENCE",
  },
  footer: {
    heading: "LET'S CREATE VALUE TOGETHER.",
    email: "info@aum-metals.com",
    phone: "+971 4 288 9123",
    address: "Business Bay, Iris Bay Tower, Office 1402, Dubai, United Arab Emirates",
    dubaiOffice: "DUBAI TRADING DESK // REGISTERED COMMODITY TRADER",
    timezone: "GST (UTC+4)",
    socials: [
      { label: "LINKEDIN", href: "https://www.linkedin.com" },
      { label: "TRADE PASS", href: "#" },
      { label: "ISRI DIRECTORY", href: "https://www.isri.org" },
      { label: "WHATSAPP DESK", href: "https://wa.me/97142889123" },
    ],
    compliance: [
      "ISRI COMPLIANT SPECIFICATIONS",
      "SGS & ALEX STEWART ASSAY VERIFICATION",
      "DOCUMENTARY L/C AT SIGHT PAYMENT",
      "PORT OF DISCHARGE WEIGHT FINAL",
    ],
    copyright: "© 2026 AUM SCRAP & METAL WASTE TRADING LLC. ALL RIGHTS RESERVED.",
  },
};
