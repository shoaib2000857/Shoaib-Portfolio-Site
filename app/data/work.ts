import { featuredWork, supportingWork } from "./site";

export type Work = {
  slug: string;
  name: string;
  category: string;
  area: "Systems" | "Applied AI" | "Robotics";
  summary: string;
  stack: readonly string[];
  approach: string;
  result: string;
  links: { label: string; href: string }[];
  figure?: "landscape" | "signals" | "orbit";
};

export const projects: Work[] = [
  {
    slug: "niryukti",
    name: "Niryukti",
    category: "Numerical optimization",
    area: "Systems",
    summary: "An independent sparse optimization engine built in C++20 for CPU and GPU execution.",
    stack: ["C++20", "CUDA", "Python", "OpenMP"],
    approach:
      "The engine uses sparse representations, configurable execution backends, and numerical instrumentation to make it possible to study where different solver strategies spend their time.",
    result:
      "The core supports linear and convex quadratic programming, including mixed-integer variants. Development explores GPU-native sparse computation and adaptive algorithm selection.",
    links: [],
    figure: "landscape",
  },
  {
    slug: "tattvadrishti",
    name: "TattvaDrishti",
    category: "Cyber threat intelligence",
    area: "Applied AI",
    summary:
      "An analyst workspace for tracing AI-generated misinformation and coordinated narratives.",
    stack: featuredWork[2].tags,
    approach:
      "The platform brings classification, source verification, graph-based correlation, and explainable risk assessment into one analyst workflow. Findings retain provenance so reviewers can trace them back to the underlying evidence.",
    result: featuredWork[2].outcome,
    links: [{ label: "Public repository", href: featuredWork[2].primaryHref }],
    figure: "signals",
  },
  {
    slug: "terrawatch",
    name: "TerraWatch",
    category: "Multimodal satellite analysis",
    area: "Applied AI",
    summary:
      "A research system that describes what changed between two satellite images and grounds the description in visual evidence.",
    stack: ["PyTorch", "CLIP", "Mamba", "Qwen-VL"],
    approach:
      "The pipeline combines co-registered images, pixel-level change segmentation for buildings and roads, natural-language captions, multimodal verification, and human review.",
    result:
      "Co-developed for the IIT Madras Data Science and AI Lab. The project brings change detection and evidence review into the same workflow.",
    links: [],
    figure: "orbit",
  },
  {
    slug: "cerynthos",
    name: "CerynthOS",
    category: "Operating systems",
    area: "Systems",
    summary:
      "A Linux systems project exploring how to schedule, isolate, and supervise AI agent workloads.",
    stack: ["Rust", "Tokio", "Linux", "systemd"],
    approach:
      "A modular Rust control plane uses a daemon, a command-line interface, and versioned Unix-domain socket IPC. Execution, scheduling, isolation, and telemetry are modeled as separate responsibilities.",
    result:
      "The project is in development and explores the operating-system support agent workloads need to share a machine.",
    links: [],
  },
  {
    slug: "rakshak",
    name: "Rakshak",
    category: "Autonomous robotics",
    area: "Robotics",
    summary: featuredWork[1].description,
    stack: featuredWork[1].tags,
    approach:
      "LiDAR, depth sensing, and computer vision support navigation on the rover. A remote interface gives an operator visibility and a way to take control during field operation.",
    result: featuredWork[1].outcome,
    links: [
      { label: "Project website", href: featuredWork[1].primaryHref },
      { label: "Interface repository", href: featuredWork[1].secondaryHref },
    ],
  },
  {
    slug: "paytm-vyapaar-mesh",
    name: "Paytm Vyapaar Mesh",
    category: "Agentic commerce",
    area: "Applied AI",
    summary:
      "A multilingual commerce prototype that connects customers asking for a service with nearby merchants.",
    stack: ["Flutter", "Next.js", "FastAPI", "Sarvam AI"],
    approach:
      "The system turns a spoken or typed request into structured intent, routes it to eligible merchants, and matches merchant responses back to the customer. A staging payment flow reconciles callbacks before recording an order as paid.",
    result: "Winner of the Hyderabad edition of Paytm’s 2026 Build for India AI Hackathon.",
    links: [],
  },
  ...supportingWork.map(
    (project, index): Work => ({
      slug: ["carbon-passport-ai", "astraos", "seawatch"][index],
      name: project.title,
      category: project.label,
      area: project.title === "AstraOS" ? "Systems" : "Applied AI",
      summary: project.description,
      stack: project.stack,
      approach: [
        "The system compares alternative routes and presents emission estimates and uncertainty alongside the itinerary.",
        "The desktop client connects streaming chat with document retrieval and local model execution.",
        "The prototype combines AIS tracks with simulated radar observations to explore anomaly detection.",
      ][index],
      result: [
        "The public demo shows how a shipment’s route, emissions, and supporting evidence can be reviewed together.",
        "The workspace brings document Q&A and persistent memory into a local-first application.",
        "The MVP documents the limits of simulated observations alongside its correlation results.",
      ][index],
      links: [
        { label: "Public repository", href: project.href },
        ...(project.liveHref ? [{ label: "Live demo", href: project.liveHref }] : []),
      ],
    })
  ),
];
