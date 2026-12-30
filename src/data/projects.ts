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

export interface ProjectHighlights {
  summary: string;
  keyFeatures: string[];
  architecture: string[];
}

export interface WorkflowNode {
  step: string;
  title: string;
  subtitle: string;
  highlight?: boolean;
  badges?: ("red" | "orange" | "yellow")[];
}

export interface WorkflowDiagram {
  headerLeft: string;
  headerRight: string;
  pipelineLabel: string;
  topNodes: WorkflowNode[];
  bridgeLabel: string;
  outputNodes: WorkflowNode[];
  footerLeft: string;
  footerRight: string;
}

export interface ArchitectureItem {
  index: string;
  label: string;
  description: string;
}

export interface DualModeLaneNode {
  label: string;
  labelAccent?: boolean;
  title: string;
  subtitle: string;
}

export interface DualModeLane {
  input: DualModeLaneNode;
  processor: DualModeLaneNode;
  output: DualModeLaneNode;
}

export interface DualModeInfraNode {
  title: string;
  subtitle: string;
  inverted?: boolean;
}

export interface DualModeWorkflow {
  headerLeft: string;
  headerRight: string;
  pipelineLabel: string;
  deployLabel: string;
  lanes: [DualModeLane, DualModeLane];
  infraNodes: [DualModeInfraNode, DualModeInfraNode, DualModeInfraNode];
  footerLeft: string;
  footerRight: string;
}

export interface CaseStudyData {
  meta: {
    event: string;
    year: string;
    role: string;
    model: string;
  };
  overviewLead: string;
  overviewDetail: string;
  workflow?: WorkflowDiagram;
  dualModeWorkflow?: DualModeWorkflow;
  architectureHeading?: string;
  architecture: ArchitectureItem[];
  stack: string[];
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
  liveUrl?: string;
  demoUrl?: string;
  githubUrl?: string;
  screens: ProjectScreen[];
  dossier?: ProjectDossier;
  caseStudy?: CaseStudyData;
  highlights?: ProjectHighlights;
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
    id: "flash-ai",
    index: "01",
    category: "AI · NEXT.JS",
    year: "2026",
    accent: "#31b497",
    title: "Flash AI",
    role: "Full-Stack AI Application · Personal Build",
    tagline:
      "Free AI flashcard generator turning raw notes, PDFs, or any topic into interactive study decks with keyboard-first review and one-click Anki, CSV, and JSON exports.",
    techStack: ["Next.js", "TypeScript", "AI / LLM", "Tailwind CSS"],
    liveUrl: "https://flash-card-ai-ruddy.vercel.app/",
    githubUrl: "https://github.com/shreyaskaraiya321/Flash-Card-AI",
    screens: [
      {
        id: "01",
        label: "AI Deck Generator",
        src: "/images/flashai.png",
        caption:
          "Multi-input generator supporting raw pasted notes, PDF document uploads, and direct topic prompts.",
      },
      {
        id: "02",
        label: "Deck Configuration",
        src: "/images/flashai01.png",
        caption:
          "Granular controls for card count (5 / 10 / 15 / 20), difficulty level (Beginner / Intermediate / Advanced), and card style (Q&A, Term→Definition, Fill-in-the-blank).",
      },
    ],
    highlights: {
      summary:
        "Built to eliminate manual flashcard creation by turning lecture notes, PDFs, and study topics into structured, review-ready decks in seconds.",
      keyFeatures: [
        "Three input modes: Paste raw text, upload PDF documents, or generate directly from a topic prompt.",
        "Dual Study & Grid review modes with live deck progress tracking.",
        "Keyboard-driven active recall controls (Space = flip, ←/→ = navigate, G = Got it, B = Still learning).",
        "Portable study decks with instant JSON, CSV, and Anki export.",
      ],
      architecture: [
        "Next.js full-stack app deployed on Vercel with fast server-side parsing and structured AI card generation.",
        "Minimal dark monochrome UI designed for low-fatigue, distraction-free study sessions.",
      ],
    },
  },
  {
    id: "thermalsim-ha",
    index: "02",
    category: "SIH_2026 · DESKTOP_AI",
    year: "2026",
    accent: "#f97316",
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
  {
    id: "redline-contractlens",
    index: "03",
    category: "SOFZENIX_2026 · LEGAL_AI",
    year: "2026",
    accent: "#f97316",
    title: "Redline",
    role: "Frontend & UI Architecture · Sofzenix Intl. Hackathon 2026",
    tagline:
      "Monochrome AI contract risk analyzer and negotiation workspace (ContractLens AI) that scans text-layer PDFs for unfair clauses and generates severity-ranked redlines and pushback arguments.",
    techStack: ["React", "TypeScript", "Gemini 1.5 Flash", "LangChain / Zod"],
    liveUrl: "",
    githubUrl: "",
    screens: [
      {
        id: "01",
        label: "Risk Intelligence Hero",
        src: "/images/Redline01.png",
        caption:
          "Monochrome dark landing experience introducing automated clause auditing, negotiation posture controls, and redlined contract export.",
      },
      {
        id: "02",
        label: "Contract Upload Zone",
        src: "/images/Redline02.png",
        caption:
          "Clean PDF ingestion interface with sidebar document history and configurable negotiation risk postures (Defensive / Balanced / Aggressive).",
      },
      {
        id: "03",
        label: "Split Viewer & Redlines",
        src: "/images/Redline03.png",
        caption:
          "Interactive text-layer PDF viewer paired with severity-colored clause highlights (red/orange/yellow), AI counter-arguments, clause diffs, and live scratchpad.",
      },
    ],
    caseStudy: {
      meta: {
        event: "Sofzenix Intl. Hackathon",
        year: "2026",
        role: "Frontend & UI Architecture",
        model: "Gemini 1.5 Flash",
      },
      overviewLead:
        "Redline (ContractLens AI) is a PDF contract analyzer and document negotiation agent built for the Sofzenix International Hackathon 2026. It scans uploaded contracts for risky or unfair terms—like lopsided compensation or non-compete clauses—and generates negotiation counter-arguments and revisions.",
      overviewDetail:
        "Instead of returning loose prose, the backend pairs Google Gemini 1.5 Flash and LangChain's StructuredOutputParser with strict Zod schemas so every finding extracted from text-layer PDFs arrives as deterministic, severity-ranked structured JSON.",
      workflow: {
        headerLeft: "01 / WORKFLOW — REDLINE PIPELINE",
        headerRight: "NODE.JS · EXPRESS",
        pipelineLabel: "PIPELINE · PDF UPLOAD TO REDLINED EXPORT",
        topNodes: [
          { step: "01 · INPUT", title: "PDF Upload", subtitle: "UploadZone.tsx" },
          { step: "02 · PIPELINE", title: "Ingest & Parse", subtitle: "parser · search.js" },
          {
            step: "03 · LLM AGENT",
            title: "Gemini 1.5 Flash",
            subtitle: "LangChain · retry.js",
            highlight: true,
          },
          {
            step: "04 · SCHEMA",
            title: "Zod Validated",
            subtitle: "red / orange / yellow",
            badges: ["red", "orange", "yellow"],
          },
        ],
        bridgeLabel: "REACT + TS · useContractStore.ts",
        outputNodes: [
          {
            step: "OUT A · VIEWER",
            title: "PDF Highlights",
            subtitle: "ContractViewer · HighlightLayer",
          },
          {
            step: "OUT B · NEGOTIATE",
            title: "Diff & Pushback",
            subtitle: "ClauseDiff · CounterArguments",
          },
          {
            step: "OUT C · EXPORT",
            title: "Redlined File",
            subtitle: "AiScratchpad · ExportModal",
          },
        ],
        footerLeft: "WORKFLOW ARCHITECTURE · TEXT-LAYER PDF AGENT",
        footerRight: "STRICT ZOD JSON",
      },
      architecture: [
        {
          index: "01",
          label: "BACKEND PIPELINE",
          description:
            "Node.js and Express orchestrating index.js, ingestion.js, parser.js, search.js, and analyze.js, backed by utils/retry.js for resilient LLM calls and sample.pdf for repeatable testing.",
        },
        {
          index: "02",
          label: "ZOD SCHEMA",
          description:
            "parser.js exports documentAnalysisSchema (scratchpad_summary, general_response, findings[] with index, severity_color enum of red/orange/yellow, exact_quote, and ai_response) via StructuredOutputParser.fromZodSchema.",
        },
        {
          index: "03",
          label: "VIEWER & STATE",
          description:
            "React, TypeScript, and Vite shell with centralized state (useContractStore.ts, contract.ts), risk-posture selection (Defensive / Balanced / Aggressive), LandingPage, UploadZone, ContractViewer, and PDFHighlightLayer.",
        },
        {
          index: "04",
          label: "NEGOTIATION FLOW",
          description:
            "ClauseDiffCard for comparing clause edits, CounterArgumentsPanel for pushback points, AiScratchpad for drafting notes, and RedlinedExportModal for exporting revised contracts—plus Login, Settings, Toast, and Oxlint config.",
        },
      ],
      stack: [
        "Node.js",
        "Express",
        "Gemini 1.5 Flash",
        "LangChain",
        "Zod",
        "React",
        "TypeScript",
        "Vite",
        "Oxlint",
      ],
    },
  },
  {
    id: "dev-assist-ai",
    index: "04",
    category: "NIAT_BUILT_TO_SHIP · FULL_STACK_AI",
    year: "2026",
    accent: "#31b497",
    title: "Dev Assist AI",
    role: "Full-Stack AI · NIAT Hackathon (Built-To-Ship)",
    tagline:
      "Repo-aware full-stack AI platform combining automated system architecture blueprinting (nodes, schemas, APIs, Docker Compose) with grounded DevOps incident triage from live GitHub commits.",
    techStack: ["React", "Node.js / Express", "Gemini", "Supabase"],
    liveUrl: "",
    githubUrl: "https://github.com/shreyaskaraiya321/NIAT-hackathon-build-to-ship",
    screens: [
      {
        id: "01",
        label: "Engineering Hero",
        src: "/images/Devassist01.jpg",
        caption:
          "Dark minimalist landing page introducing repo-aware system design and institutionalized DevOps intelligence.",
      },
      {
        id: "02",
        label: "Architect Workspace",
        src: "/images/Devassist02.png",
        caption:
          "Interactive architecture planner accepting product specs, traffic presets, and optional GitHub repository URLs.",
      },
      {
        id: "03",
        label: "Institutional Brain",
        src: "/images/Devassist03.png",
        caption:
          "Grounded DevOps and incident-triage interface inspecting the 10 most recent live GitHub commits without hallucinating.",
      },
      {
        id: "04",
        label: "JSON Blueprints & Specs",
        src: "/images/Devassist0104.png",
        caption:
          "Structured system blueprint cards displaying service nodes, SQL/MongoDB schemas, API routes, cost estimates, and Docker Compose output.",
      },
    ],
    caseStudy: {
      meta: {
        event: "NIAT Built-To-Ship",
        year: "2026",
        role: "Full-Stack AI",
        model: "gemini-3.6-flash",
      },
      overviewLead:
        "A full-stack, repo-aware web application built for NIAT Built-To-Ship that combines AI-assisted system design with grounded DevOps incident triage.",
      overviewDetail:
        "Built around two dedicated Express endpoints and live GitHub inspection, Dev Assist AI moves seamlessly from early-stage architecture planning to answering real incident questions without hallucinating beyond the repository's actual commit history.",
      architectureHeading: "CORE MODES & INFRASTRUCTURE",
      dualModeWorkflow: {
        headerLeft: "01 / WORKFLOW — NIAT BUILT-TO-SHIP",
        headerRight: "04 / 06",
        pipelineLabel: "DUAL-MODE WORKFLOW · REPO-AWARE API",
        deployLabel: "VERCEL · RENDER",
        lanes: [
          {
            input: {
              label: "INPUT A",
              title: "Specs & Traffic",
              subtitle: "+ optional repo URL",
            },
            processor: {
              label: "POST /api/architect",
              labelAccent: true,
              title: "Architect Mode",
              subtitle: "Reads langs & root files",
            },
            output: {
              label: "JSON BLUEPRINT",
              title: "Nodes · Schemas · APIs",
              subtitle: "Cost est. · Docker Compose",
            },
          },
          {
            input: {
              label: "INPUT B",
              title: "GitHub Repo",
              subtitle: "Last 10 live commits",
            },
            processor: {
              label: "POST /api/ops-brain",
              labelAccent: true,
              title: "Institutional Brain",
              subtitle: "Grounded commit Q&A",
            },
            output: {
              label: "TRIAGE OUTPUT",
              title: "DevOps & Incidents",
              subtitle: "Strict commit-history only",
            },
          },
        ],
        infraNodes: [
          { title: "GITHUB OAUTH", subtitle: "7-day JWT sessions" },
          { title: "@google/genai", subtitle: "gemini-3.6-flash", inverted: true },
          { title: "SUPABASE STORE", subtitle: "Profiles · Blueprints · Chats" },
        ],
        footerLeft: "WORKFLOW ARCHITECTURE · SYSTEM DESIGN & OPS",
        footerRight: "GEMINI · SUPABASE",
      },
      architecture: [
        {
          index: "01",
          label: "ARCHITECT MODE",
          description:
            "POST /api/architect accepts product specs, traffic presets, and optional GitHub repository URLs (reading languages and root files) to generate structured JSON blueprints with service nodes, SQL/MongoDB schemas, API routes, cost estimates, and Docker Compose output.",
        },
        {
          index: "02",
          label: "INSTITUTIONAL BRAIN",
          description:
            "POST /api/ops-brain inspects the 10 most recent live GitHub commits for grounded DevOps and incident-triage Q&A, constrained strictly to repository commit history.",
        },
        {
          index: "03",
          label: "AUTH & PERSISTENCE",
          description:
            "GitHub OAuth with 7-day JWT sessions paired with Supabase storage for user profiles, saved architecture blueprints, and incident-triage chat history.",
        },
        {
          index: "04",
          label: "MODEL & DEPLOYMENT",
          description:
            "Powered by @google/genai with gemini-3.6-flash on a Node.js / Express API and React frontend, deployed across Vercel and Render.",
        },
      ],
      stack: [
        "React",
        "Node.js",
        "Express",
        "@google/genai",
        "gemini-3.6-flash",
        "GitHub OAuth",
        "JWT",
        "Supabase",
        "Docker Compose",
        "Vercel",
        "Render",
      ],
    },
  },
  {
    id: "flashmedia",
    index: "05",
    category: "CLIENT WEBSITE · FREELANCE",
    year: "2026",
    accent: "#e9b50b",
    title: "Flash Media",
    role: "Frontend & Brand Web Development · Client",
    tagline:
      "Editorial portfolio and production showcase built for Flash Media, an independent film production house.",
    techStack: ["Next.js / Web", "Responsive UI", "Editorial Design", "SEO"],
    liveUrl: "https://flashmediaproduction.in",
    githubUrl: "",
    screens: [
      {
        id: "01",
        label: "Hero & Showcase",
        src: "/images/flashmedia.jpg",
        caption:
          "Editorial landing experience highlighting independent film work, bold typography, and client inquiry flow.",
      },
    ],
    highlights: {
      summary:
        "Client website built for Flash Media, an independent film production house, delivering a high-contrast showcase and live deployment optimized for search discoverability.",
      keyFeatures: [
        "Editorial typography and dark presentation tailored to independent film work.",
        "Dedicated portfolio showcase for production projects.",
        "Responsive layout across desktop and mobile screens.",
        "Direct client inquiry flow with configured domain and live SEO setup.",
      ],
      architecture: [
        "End-to-end client delivery covering UI implementation, domain configuration, and production deployment.",
        "Search-optimized page structure and lightweight responsive presentation.",
      ],
    },
  },
  {
    id: "usafe",
    index: "06",
    category: "CLIENT WEBSITE · FREELANCE",
    year: "2026",
    accent: "#31b497",
    title: "U-Safe Solutions",
    role: "Web Development & Content Architecture · Client",
    tagline:
      "Commercial website for U-Safe Solutions Inc., presenting food safety sanitation chemicals, equipment sales, and onsite microbial air sampling services.",
    techStack: ["Web Development", "Client Delivery", "Information Architecture", "SEO"],
    liveUrl: "https://usafe-solutions.com",
    githubUrl: "",
    screens: [
      {
        id: "01",
        label: "Services & Catalog",
        src: "/images/usafe.png",
        caption:
          "Clean B2B service navigation covering food manufacturing sanitation products, chemicals, and onsite services.",
      },
    ],
    highlights: {
      summary:
        "Commercial client site engineered for U-Safe Solutions Inc. to organize food safety sanitation products, equipment, and onsite services into a clear B2B web presence.",
      keyFeatures: [
        "Clear B2B service catalog spanning sanitation chemicals and equipment sales.",
        "Dedicated pages for food safety and onsite microbial air sampling services.",
        "Clean, conversion-focused navigation for commercial buyers.",
        "SEO-configured live deployment with custom domain setup.",
      ],
      architecture: [
        "Full freelance delivery covering site build, domain configuration, and search optimization.",
        "Structured information architecture designed for quick B2B service discovery.",
      ],
    },
  },
];

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    id: "squadlink",
    index: "01",
    title: "SquadLink",
    category: "Platform · Web App",
    tagline: "Esports & Gaming Identity Platform",
    image: "/images/squadlink.jpg",
    demoUrl: "https://squadlink.in",
    githubUrl: "",
  },
  {
    id: "dreamscape",
    index: "02",
    title: "DreamScape Wallpapers",
    category: "Web · WordPress",
    tagline: "Digital Wallpaper Gallery",
    image: "/images/dreamscape.jpg",
    demoUrl: "https://dev-dream-scape-wallpapers.pantheonsite.io/",
    githubUrl: "",
  },
];
