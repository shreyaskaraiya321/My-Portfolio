export interface ProjectScreen {
  id: string;
  label: string;
  src: string;
  caption: string;
}

export interface ProjectDossier {
  meta: {
    event: string;
    psId: string;
    team: string;
    category: string;
    targetRegion: string;
    role: string;
  };
  kpis: {
    value: string;
    label: string;
  }[];
  problemAndInnovation: {
    proposedSolution: string[];
    addressesProblem: string[];
    innovation: string[];
  };
  architecturePhases: {
    phase: string;
    title: string;
    detail: string;
  }[];
  fullStack: {
    app: string[];
    mlApi: string[];
    simData: string[];
  };
  consoleReadout: {
    context: string;
    peak: string;
    min: string;
    comfortHours: string;
    netBalance: string;
    fuelSaved: string;
  };
  frugalityMeter: {
    name: string;
    score: number;
  }[];
  solarCapture: {
    total: string;
    highlight: string;
  };
  sensitivity: {
    label: string;
    pct: number;
  }[];
  risks: {
    id: string;
    title: string;
    challenge: string;
    mitigation: string;
  }[];
  benchmarkTable: {
    criterion: string;
    generic: string;
    dihar: string;
    thermalSim: string;
  }[];
  impact: string[];
  references: {
    validation: string[];
    citations: string[];
  };
}

export interface FlagshipProject {
  id: string;
  index: string;
  category: string;
  year: string;
  accent: string;
  title: string;
  role: string;
  tagline: string;
  techStack: string[];
  demoUrl: string;
  githubUrl: string;
  screens: ProjectScreen[];
  dossier: ProjectDossier;
}

export interface ArchiveProject {
  id: string;
  index: string;
  title: string;
  category: string;
  tagline: string;
  image: string;
  demoUrl: string;
  githubUrl: string;
}

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: "thermalsim-ha",
    index: "01",
    category: "SIH_2026 · DESKTOP_AI",
    year: "2026",
    accent: "#31b497",
    title: "ThermalSim-HA",
    role: "Frontend & Desktop UI · Team AngryBirds (ID 133287)",
    tagline:
      "Offline, AI-augmented passive shelter design engine built for Smart India Hackathon 2026 (PS SIH26051) to model high-altitude thermal performance in Ladakh in under a second.",
    techStack: ["Electron.js", "Chart.js", "Bootstrap 5", "FastAPI / ML"],
    demoUrl: "",
    githubUrl: "",
    screens: [
      {
        id: "01",
        label: "Input Parameters",
        src: "/images/SIH01.png",
        caption:
          "Site & climate selector (Leh, TMY / NASA POWER / Manual), shelter geometry sliders (10×6×3m, 180°, 15% WWR), and stone masonry material controls.",
      },
      {
        id: "02",
        label: "Temperature Profile",
        src: "/images/SIH02.png",
        caption:
          "24-hour predicted internal vs. ambient thermal curve (22°C peak, -7°C min, 14 hrs > 0°C) with domain freezing warning banner and PDF/CSV export.",
      },
      {
        id: "03",
        label: "Heat Flow Analysis",
        src: "/images/SIH03.png",
        caption:
          "Gain-vs-loss breakdown across solar walls, glazing, ground coupling, and nocturnal radiation (+4.4 kWh net balance, 2.3L kerosene/day saved).",
      },
    ],
    dossier: {
      meta: {
        event: "Smart India Hackathon 2026",
        psId: "SIH26051",
        team: "Team AngryBirds (ID 133287)",
        category: "Software · Miscellaneous",
        targetRegion: "High-Altitude Ladakh",
        role: "Frontend & Desktop UI",
      },
      kpis: [
        { value: "100%", label: "Offline-capable after deployment" },
        { value: "< 1 sec", label: "Local CPU surrogate inference (no GPU)" },
        { value: "10,000+", label: "EnergyPlus + OpenStudio Ladakh runs" },
        { value: "21.4 ml/kg", label: "Diesel burned hauling goods to Ladakh (DIHAR)" },
      ],
      problemAndInnovation: {
        proposedSolution: [
          "Joint optimization of material, geometry (L×W×H), orientation, and openings via a physics-trained surrogate model — not material selection alone.",
          "Frugality-tunable optimizer weights recommendations between raw thermal performance, maintenance capacity, and locally available materials.",
          "Runs 100% offline on standard field-grade laptops and ingests live instrument data as deployments generate it.",
        ],
        addressesProblem: [
          "Delivers all three core outputs: 24-hr internal temperature profile, per-surface solar thermal capture, and full heat-flow breakdown.",
          "Models altitude-specific Ladakh physics: nocturnal sky radiative loss, altitude-corrected convection, and ground thermal coupling.",
          "Every prediction carries a confidence bound and flags out-of-distribution inputs instead of silently extrapolating.",
        ],
        innovation: [
          "Treats geometry, orientation, and window-to-wall ratio (WWR) as first-class optimization variables alongside material properties.",
          "Ties shelter recommendations directly to a remote outpost's real constraint: maintenance budgets and local availability.",
          "Accepts IMD AWS weather format, generic CSV/serial data-logger files, NASA POWER online data, bundled TMY files, and manual entry.",
        ],
      },
      architecturePhases: [
        {
          phase: "PHASE 01 · PRE-DEPLOY",
          title: "Physics Engine",
          detail:
            "EnergyPlus + OpenStudio transient annual runs across ~10,000+ Ladakh cases spanning thermal conductivity (k), density (ρ), specific heat (Cp), L×W×H, orientation, WWR, and altitude.",
        },
        {
          phase: "PHASE 02 · PRE-DEPLOY",
          title: "Surrogate ML",
          detail:
            "Three Random Forest / Gaussian Process Regression models (temperature, solar gain, heat-flow) with GP confidence intervals, RF OOB uncertainty, and thermodynamic domain bounds.",
        },
        {
          phase: "PHASE 03 · FIELD APP",
          title: "Offline Desktop UI",
          detail:
            "Cross-platform Electron.js interface (HTML5, JS, Bootstrap 5, Chart.js) with real-time parameter sliders, material library, and freezing-threshold alerts backed by a local FastAPI + SQLite server.",
        },
        {
          phase: "PHASE 04 · OUTPUT",
          title: "Visuals & Export",
          detail:
            "Interactive 24-hr thermal curves, per-surface solar breakdown, gain-vs-loss charts, 3-configuration comparison, PDF/CSV report export, and kerosene/diesel fuel savings estimator.",
        },
      ],
      fullStack: {
        app: ["Electron.js", "HTML5", "JavaScript", "Bootstrap 5", "Chart.js"],
        mlApi: ["FastAPI", "Python", "Scikit-learn / GPy", "SciPy", "NumPy", "Pandas"],
        simData: ["EnergyPlus", "OpenStudio", "SQLite", "NASA POWER API", "JSON / TMY"],
      },
      consoleReadout: {
        context: "Leh · 10×6×3m · 180° · 15% WWR Stone Masonry",
        peak: "22 °C (14:00)",
        min: "-7 °C (04:00)",
        comfortHours: "14 hrs > 0°C",
        netBalance: "+4.4 kWh",
        fuelSaved: "2.3L kerosene/day",
      },
      frugalityMeter: [
        { name: "Stone + Polycarbonate", score: 88.8 },
        { name: "Mud Brick + Single Pane", score: 76.3 },
        { name: "Rock Wool + Double Pane", score: 72.5 },
      ],
      solarCapture: {
        total: "15.7 kWh/m²/day",
        highlight: "Glazing leads at 5.1 kWh/m²/day alongside south wall and roof gains.",
      },
      sensitivity: [
        { label: "Orientation", pct: 42 },
        { label: "Material", pct: 35 },
        { label: "Geometry", pct: 23 },
      ],
      risks: [
        {
          id: "01",
          title: "Unseen Materials",
          challenge: "Researchers may enter materials outside training bounds.",
          mitigation:
            "Thermodynamic guardrails check k, ρ, and Cp and trigger visible extrapolation warnings with uncertainty bounds.",
        },
        {
          id: "02",
          title: "Sparse Weather Stations",
          challenge: "Limited AWS stations across rugged Ladakh terrain.",
          mitigation:
            "Live NASA POWER satellite online + pre-bundled TMY files for Leh, Nubra, Zanskar, and Changthang offline.",
        },
        {
          id: "03",
          title: "Sensor Format Mismatch",
          challenge: "No single standardized instrument export format.",
          mitigation:
            "Compatibility layer for IMD AWS + CSV/serial logger outputs, with manual entry as universal fallback.",
        },
      ],
      benchmarkTable: [
        {
          criterion: "Ladakh Physics",
          generic: "✕ Sea-level",
          dihar: "✓ Empirical",
          thermalSim: "✓ Explicit Altitude",
        },
        {
          criterion: "Turnaround",
          generic: "Hours",
          dihar: "Multi-season",
          thermalSim: "Minutes (<1s ML)",
        },
        {
          criterion: "Maint. Ranking",
          generic: "✕ None",
          dihar: "Informal",
          thermalSim: "✓ Frugality Slider",
        },
        {
          criterion: "Offline Field Use",
          generic: "Rarely",
          dihar: "N/A",
          thermalSim: "✓ 100% Offline",
        },
      ],
      impact: [
        "Cost & Fuel Savings: DIHAR estimates ~21.4 ml diesel is burned transporting every 1 kg of goods to Ladakh; cuts recurring diesel generator and HVAC reliance across a shelter's service life.",
        "Mission Readiness: Non-specialists generate region-specific optimized shelter designs in minutes on a standard laptop, replacing multi-season empirical trial-and-error.",
        "Strategic & Environmental Value: Reduces emissions and fuel-supply disruption risk across ecologically fragile high-altitude terrain; extensible to other extreme-climate regions.",
      ],
      references: {
        validation: [
          "Angmo et al. — Passive Solar Greenhouse in Trans-Himalayan Ladakh (DRDO Defence Life Science Journal)",
          "Dolma et al. — Greenhouse Size, Growth & Yield in High Mountain Ladakh (DRDO DLSJ)",
          "Stauffer — Passive Solar Architecture in Ladakh (GERES/LEHO field training docs)",
          "US DOE — EnergyPlus Engineering Reference",
          "Bajracharya — Sustainable Architecture in the Trans-Himalayan Region (Springer)",
        ],
        citations: [
          "High-Altitude Defense Architecture (3): High-altitude shelter patent, military technical textiles, defense ceramics & composites handbook",
          "Thermal Mass & PCMs (1): State-of-the-art review of organic phase change materials for low-temp TES",
          "Solar Thermal Capture (2): Concentrated solar thermal storage & experimental solar heating + TES study",
          "UV Degradation & Durability (4): Polymer/composite UV degradation models, self-healing polymers, PA+GF & extreme-environment studies",
        ],
      },
    },
  },
];

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    id: "dreamscape",
    index: "01",
    title: "DreamScape Wallpapers",
    category: "Web · WordPress",
    tagline: "Digital Wallpaper Gallery",
    image: "/images/dreamscape.jpg",
    demoUrl: "https://dev-dream-scape-wallpapers.pantheonsite.io/",
    githubUrl: "",
  },
  {
    id: "squadlink",
    index: "02",
    title: "SquadLink",
    category: "Platform · Web App",
    tagline: "Esports & Gaming Identity Platform",
    image: "/images/squadlink.jpg",
    demoUrl: "https://squadlink.in",
    githubUrl: "",
  },
  {
    id: "usafe",
    index: "03",
    title: "U-Safe Solutions",
    category: "Client Website · Freelance",
    tagline: "Food Safety & Sanitation",
    image: "/images/usafe.png",
    demoUrl: "https://usafe-solutions.com",
    githubUrl: "",
  },
  {
    id: "flashmedia",
    index: "04",
    title: "Flash Media",
    category: "Client Website · Freelance",
    tagline: "Independent Film Production",
    image: "/images/flashmedia.jpg",
    demoUrl: "https://flashmediaproduction.in",
    githubUrl: "",
  },
  {
    id: "flash-ai",
    index: "05",
    title: "Flash AI",
    category: "AI · Next.js",
    tagline: "Free AI Flashcard Generator from PDF & Text",
    image: "/images/flashai.png",
    demoUrl: "",
    githubUrl: "https://github.com/shreyaskaraiya321/Flash-Card-AI",
  },
];
