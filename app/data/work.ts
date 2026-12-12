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
  privateSource?: boolean;
  designNote?: string;
};

export const projects: Work[] = [
  {
    slug: "niryukti",
    designNote:
      "A small dense linear program and a large sparse model put different pressures on the machine. Niryukti considers the structure of the model and available device memory when selecting a supported backend. The prototype tests numerical correctness on representative problems. Large-scale mixed-integer performance and broader validation are still open engineering questions.",
    name: "Niryukti",
    category: "Numerical optimization",
    area: "Systems",
    summary: "An independent sparse optimization engine built in C++20 for CPU and GPU execution.",
    stack: ["C++20", "CUDA", "Python", "OpenMP"],
    approach:
      "The engine uses sparse representations, configurable execution backends, and numerical instrumentation to make it possible to study where different solver strategies spend their time.",
    result:
      "The core handles linear and convex quadratic problems, including mixed-integer variants. I ran 108 comparisons with HiGHS and SCIP, recording verification results and failures alongside timings for CPU and CUDA configurations.",
    links: [],
    privateSource: true,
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
    links: [
      {
        label: "Public repository",
        href: "https://github.com/shoaib2000857/Group-7-DS-and-AI-Lab-Project",
      },
    ],
  },
  {
    slug: "cerynthos",
    designNote:
      "The command-line client talks to a long-running daemon through a versioned protocol. That boundary matters because a client can ask for a workload change while the daemon retains responsibility for its lifecycle. The first implementation concentrates on the control plane, with scheduling and resource sharing as the larger research direction.",
    name: "CerynthOS",
    category: "Operating systems",
    area: "Systems",
    summary:
      "A Linux systems project exploring how to schedule, isolate, and supervise AI agent workloads.",
    stack: ["Rust", "Tokio", "Linux", "systemd"],
    approach:
      "A modular Rust control plane uses a daemon, a command-line interface, and versioned Unix-domain socket IPC. Execution, scheduling, isolation, and telemetry are modeled as separate responsibilities.",
    result:
      "I tested the experimental runtime across 100 synthetic session cycles. The 95th percentile for lifecycle latency was about 148 ms under that workload. The runtime also supports isolated Git worktrees, session recovery and shared inference.",
    privateSource: true,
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
    links: [
      {
        label: "Team repository",
        href: "https://github.com/shoaib2000857/Paytm-AI-Hackathon-Hyderabad-Team-Starfire",
      },
    ],
  },
  {
    slug: "sarpulse",
    name: "SARPulse",
    category: "Radar earth observation",
    area: "Applied AI",
    summary:
      "A map-based investigation of water changes in Assam and the Netherlands using repeat NISAR radar observations.",
    stack: ["Python", "GDAL", "Rasterio", "FastAPI"],
    approach:
      "Team StarFire’s NASA Space Apps project compares paired radar acquisitions and presents the processed layers with the dates and source records behind each investigation.",
    result:
      "Two study sites are available in the application. The change maps identify candidates for investigation, with ambiguous pixels represented separately.",
    links: [
      {
        label: "Public repository",
        href: "https://github.com/shoaib2000857/Sarpulse",
      },
    ],
  },
  {
    slug: "kavryn",
    name: "Kavryn",
    category: "Agent execution",
    area: "Systems",
    summary:
      "An experimental runtime that records what an AI agent proposed, what it was allowed to do, and what actually happened.",
    stack: ["Python", "Docker", "SQLite"],
    approach:
      "Proposals, permissions, execution, and verification are separate steps. A bounded capability describes the allowed operation, and a receipt connects the action to its evidence.",
    result:
      "The public toolkit lets developers inspect these decisions and verification results for individual transactions.",
    links: [
      {
        label: "Public repository",
        href: "https://github.com/shoaib2000857/Kavryn",
      },
    ],
  },
  {
    slug: "repairbank",
    designNote:
      "A successful repair on a familiar example can hide damage elsewhere. The research therefore treats specialist acquisition, adapter selection, and retention as separate questions. Independent-source generalization and sequential adaptation are ongoing work.",
    name: "RepairBank",
    category: "Model adaptation",
    area: "Applied AI",
    summary:
      "An ongoing study of whether a language model can learn from a specific failure without losing capabilities it already has.",
    stack: ["PyTorch", "LoRA", "PEFT"],
    approach:
      "The work separates gathering evidence of a failure from training a specialist adapter to address it. A routing step chooses when to use that specialist.",
    result:
      "Evaluation looks at two questions together. Does the targeted behavior improve, and how does the adapted system perform on examples outside that task?",
    privateSource: true,
    links: [],
  },
  {
    slug: "detector-portability",
    designNote:
      "The practical question is whether a team can keep a detector after replacing or adapting the language model underneath it. Separating same-family transfer, cross-family transfer, and dataset shift helps distinguish a change in the representation from a change in the questions being asked.",
    name: "Hallucination detector portability",
    category: "LLM reliability",
    area: "Applied AI",
    summary:
      "An ongoing investigation into what happens to a hallucination detector when the model or question distribution changes.",
    stack: ["PyTorch", "Transformers", "Evaluation"],
    approach:
      "A probe reads internal representations from a language model. The study separates changes in dataset from changes in model family and parameter updates so those effects can be evaluated independently.",
    result:
      "The evaluation examines discrimination and calibration, including comparisons with blinded human judgments. Model transfer and adaptation remain active research questions.",
    links: [
      {
        label: "Research artifacts",
        href: "https://github.com/shoaib2000857/llm-lens-hallucination-probes",
      },
    ],
  },
  {
    slug: "orbital",
    name: "Orbital",
    category: "Spaceflight simulation",
    area: "Systems",
    summary:
      "A prototype for finding close approaches between objects in low Earth orbit and comparing possible avoidance maneuvers.",
    stack: ["Python", "React", "TypeScript"],
    approach:
      "The simulation estimates where each object will be, narrows the search to nearby pairs and refines the time of closest approach. A 3D globe puts these encounters in context.",
    result:
      "The prototype uses a synthetic catalog to explore how a small change in velocity affects collision probability. It’s an experiment in orbital mechanics, with no operational flight validation.",
    links: [{ label: "Public repository", href: "https://github.com/shoaib2000857/orbital" }],
  },
  {
    slug: "caflow",
    designNote:
      "The two sides of a consultation have different jobs. A client needs to discover a suitable practice and choose a time. A professional needs to decide which services to offer and which hours to open. CAFlow connects those decisions through the appointment request so the public directory reflects the professional’s availability.",
    name: "CAFlow",
    category: "Professional services",
    area: "Systems",
    summary: "A consultation directory and appointment desk for chartered accountants in India.",
    stack: ["React", "Vite", "Base UI"],
    approach:
      "Clients browse professionals by city and practice area and request an available consultation slot. The professional side manages the profile, offered services, and appointment availability.",
    result:
      "Built for the IIT Madras Application Development Lab. The demonstration uses synthetic records to show the client and professional workflows.",
    privateSource: true,
    links: [],
  },
  {
    slug: "paperweave",
    name: "PaperWeave",
    category: "Scientific question answering",
    area: "Applied AI",
    summary:
      "A comparison of three ways to answer questions over the same collection of scientific papers.",
    stack: ["GraphRAG", "TigerGraph", "BERTScore"],
    approach:
      "One question runs through an LLM-only baseline, ordinary retrieval-augmented generation, and graph-based retrieval. Keeping the corpus and question fixed makes the results easier to interpret.",
    result:
      "The comparison records latency and cost alongside answer-quality assessments from BERTScore and a model judge.",
    links: [
      {
        label: "Public repository",
        href: "https://github.com/shoaib2000857/paperweave",
      },
    ],
  },
  {
    slug: "promisetrap",
    name: "PromiseTrap",
    category: "Document evidence",
    area: "Applied AI",
    summary:
      "A document-review workspace for comparing promises in advertising, forms, and offer letters against their source text.",
    stack: ["Gemma 4", "Python", "PromiseGraph"],
    approach:
      "A multimodal model extracts structured claims. PromiseGraph normalizes them and connects comparisons back to quotations in the original documents.",
    result:
      "Evidence views let a reviewer inspect mismatches side by side and trace a finding to the document that supports it.",
    links: [
      {
        label: "Public repository",
        href: "https://github.com/shoaib2000857/PromiseTrap",
      },
    ],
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
