import { aicteInternship } from "./site";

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
  note?: { title: string; body: string };
};

export const projects: Work[] = [
  {
    slug: "niryukti",
    name: "Niryukti",
    category: "Numerical optimization",
    area: "Systems",
    summary:
      "A sparse optimization engine I wrote in C++20 to solve linear, quadratic and mixed-integer problems on CPUs and GPUs.",
    stack: ["C++20", "CUDA", "OpenMP", "cuSPARSE", "Python"],
    approach:
      "I implemented the solver core from scratch, including simplex, primal-dual methods and branch-and-bound. The engine uses the model’s structure and available memory to choose a solver and decide when to use CUDA.",
    result:
      "I benchmarked Niryukti’s CPU, CUDA and automatic modes against HiGHS across 108 runs on nine models. All six continuous models passed independent optimality checks in every configuration. For the three integer models, I verified that Niryukti’s solutions satisfied the constraints.",
    links: [
      { label: "Source code", href: "https://github.com/Team-ASHTOJ/Niryukti" },
      {
        label: "Benchmark report",
        href: "https://github.com/Team-ASHTOJ/Niryukti/blob/main/docs/release_0_2_1_campaign.md",
      },
    ],
  },
  {
    slug: "tattvadrishti",
    name: "TattvaDrishti",
    category: "Cyber threat intelligence",
    area: "Applied AI",
    summary:
      "A tool for tracing how misinformation spreads across platforms, even when people rephrase a claim.",
    stack: ["Python", "FastAPI", "Next.js", "PyTorch", "Ollama"],
    approach:
      "We combined AI text detection with writing patterns, message context and account activity. The dashboard shows which signals triggered a flag and connects related messages so analysts can inspect the evidence.",
    result:
      "Our team, ASHTOJ, won Smart India Hackathon 2025 with the original prototype. We continued the project with the AICTE Cyber Security Cell.",
    note: {
      title: "AICTE internship",
      body: "We added batch uploads, a timeline of matching posts and an assistant that answers from the selected case. In our demo, analysts can follow two stories across Telegram, WhatsApp, Reddit and X. The timeline marks the earliest post in the archive, which may differ from the original source.",
    },
    links: [
      { label: "SIH 2025 repo", href: "https://github.com/Team-ASHTOJ/TattvaDrishti" },
      aicteInternship,
    ],
  },
  {
    slug: "terrawatch",
    name: "TerraWatch",
    category: "Multimodal satellite analysis",
    area: "Applied AI",
    summary:
      "A satellite image comparison tool that checks its own captions against the pixels that changed.",
    stack: ["PyTorch", "CLIP", "Triton", "Qwen3-VL"],
    approach:
      "Our IIT Madras team trained a detector to mark changes to roads and buildings. TerraWatch checks each caption against those masks and sends ambiguous claims to a vision-language model for a second look.",
    result:
      "The detector scored 86.83% binary F1 on the LEVIR-MCI test set. In a separate audit of 185 claims, the mask checks reduced calls to the vision-language model by 90.27%.",
    links: [
      {
        label: "Project repository",
        href: "https://github.com/shoaib2000857/Group-7-DS-and-AI-Lab-Project",
      },
    ],
  },
  {
    slug: "cerynthos",
    name: "CerynthOS",
    category: "Operating systems",
    area: "Systems",
    summary:
      "A Linux runtime that gives AI agents isolated workspaces, persistent sessions and shared access to GPU inference.",
    stack: ["Rust", "Tokio", "Linux", "systemd", "sched_ext"],
    approach:
      "A Rust daemon manages each session independently of the command-line client. Agents work in separate Git worktrees, and the daemon keeps a record of their operations so a session can resume after a disconnect.",
    result:
      "The workspace passed 228 automated tests. Across 100 synthetic session and archive cycles after warmup, the 95th percentile for lifecycle latency was 148 ms.",
    links: [
      { label: "Source code", href: "https://github.com/CerynthOS/CerynthOS" },
      {
        label: "Runtime tests",
        href: "https://github.com/CerynthOS/CerynthOS/blob/main/docs/integration/2026-11-11-person3-runtime.md",
      },
    ],
  },
  {
    slug: "rakshak",
    name: "Rakshak",
    category: "Autonomous robotics",
    area: "Robotics",
    summary:
      "I led Team Aston in building an autonomous rover, from integrating its sensors to testing navigation outdoors.",
    stack: ["Jetson Nano", "Pixhawk", "LiDAR", "OpenCV", "WebSockets"],
    approach:
      "We split navigation between two onboard computers. A Pixhawk followed the waypoint route while a Jetson Nano processed sensor data and camera feeds. A remote dashboard let an operator watch the run and take control.",
    result:
      "Rakshak completed 97% of waypoints in field trials and won first prize at Prakalp 2025. We presented the work at IEEE ICESAIA 2026. I’m a co-inventor on published Indian patent application 202541112724 A.",
    links: [
      { label: "Project website", href: "https://rakshak.shoaibssm.me" },
      { label: "Rover code", href: "https://github.com/Team-Aston/rakshak-files" },
      { label: "Video dashboard", href: "https://github.com/Team-Aston/RakshakWeb" },
      { label: "Website code", href: "https://github.com/shoaib2000857/rakshak-website" },
    ],
  },
  {
    slug: "paytm-vyapaar-mesh",
    name: "Paytm Vyapaar Mesh",
    category: "Agentic commerce",
    area: "Applied AI",
    summary:
      "A multilingual shopping prototype that turns a spoken request into competing offers from nearby merchants.",
    stack: ["Flutter", "Next.js", "FastAPI", "Sarvam AI"],
    approach:
      "A customer can ask for an eggless cake under ₹800 by tomorrow evening. The system extracts the budget and deadline, filters eligible shops and streams their replies back to the customer. The demo includes simulated UPI and split payments.",
    result:
      "Team StarFire won Paytm’s 2026 Build for India AI Hackathon in Hyderabad. In all 30 synthetic test cases, the fallback parser and ranking system placed a relevant merchant in the top three.",
    links: [
      {
        label: "Team repository",
        href: "https://github.com/shoaib2000857/Paytm-AI-Hackathon-Hyderabad-Team-Starfire",
      },
      {
        label: "Evaluation",
        href: "https://github.com/shoaib2000857/Paytm-AI-Hackathon-Hyderabad-Team-Starfire/blob/main/docs/hackathon-build/EVALUATION.md",
      },
    ],
  },
  {
    slug: "sarpulse",
    name: "SARPulse",
    category: "Radar Earth observation",
    area: "Applied AI",
    summary:
      "An interactive map for exploring possible changes in surface water using NASA–ISRO radar observations.",
    stack: ["Python", "GDAL", "Rasterio", "FastAPI", "Docker"],
    approach:
      "For NASA Space Apps, Team StarFire compared pairs of NISAR images over Majuli in Assam and the Biesbosch wetlands in the Netherlands. I connected the data pipeline to the app and packaged both investigations in Docker so others can explore them without downloading the raw scenes.",
    result:
      "Visitors can inspect the radar measurements and dates behind each highlighted area. A comparison with optical imagery in the Netherlands revealed false positives, so we label these areas as possible water changes.",
    links: [
      { label: "Explore the map", href: "https://sarpulse.adoredrose256.chatgpt.site" },
      { label: "Team repository", href: "https://github.com/shoaib2000857/Sarpulse" },
    ],
  },
  {
    slug: "kavryn",
    name: "Kavryn",
    category: "Agent execution",
    area: "Systems",
    summary:
      "A Python toolkit for checking the outcome of an AI agent’s actions before committing a change.",
    stack: ["Python", "Docker", "SQLite"],
    approach:
      "I separated the agent’s proposal from the decision to allow it. An independent check compares the resulting state with the requested outcome. A receipt ties the proposal, permission and evidence together.",
    result:
      "The SDK demo lets developers run the same simulated transaction twice, once with a successful check and once with a forced failure, then compare the commit and rollback receipts.",
    links: [{ label: "Source code", href: "https://github.com/shoaib2000857/Kavryn" }],
  },
  {
    slug: "repairbank",
    name: "RepairBank",
    category: "Model adaptation",
    area: "Applied AI",
    summary:
      "Can a language model learn from a specific mistake without losing skills it already has?",
    stack: ["PyTorch", "LoRA", "PEFT"],
    approach:
      "I kept the base model frozen and trained small specialist adapters. A router chooses whether to use a specialist for each request. I counted newly introduced errors alongside the answers it fixed.",
    result:
      "On 192 generated Python API requests, routing improved Qwen3-1.7B from 114 to 176 correct answers. In a separate evaluation on Qwen3-14B, no adapter qualified and performance stayed at baseline.",
    privateSource: true,
    links: [],
  },
  {
    slug: "detector-portability",
    name: "Hallucination detector portability",
    category: "LLM reliability",
    area: "Applied AI",
    summary: "Can a detector still flag unsupported answers after a language model changes?",
    stack: ["PyTorch", "Transformers", "LoRA"],
    approach:
      "At LLM Lens we trained small classifiers on the hidden states of Qwen3-8B and Ministral-3-8B. We tested changes to the questions, the model and its fine-tuned weights separately.",
    result:
      "We evaluated the detectors across five question-answering datasets and compared them with 480 blinded human references. We released the code, configurations and predictions so others can check the comparisons.",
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
      "A 3D simulator that finds close approaches in low Earth orbit and checks whether an avoidance maneuver creates a new risk.",
    stack: ["Python", "React", "TypeScript", "SGP4"],
    approach:
      "Orbital narrows the search to nearby objects, estimates collision probability and tests a small change in velocity. It then checks the revised orbit against the entire catalog.",
    result:
      "In a six-hour simulation, the screening step covered 3,927 objects in 19.4 seconds on one CPU core. A separate test found all 202 close approaches in a brute-force reference run with no extra detections.",
    links: [
      { label: "Source code", href: "https://github.com/shoaib2000857/orbital" },
      {
        label: "Benchmark data",
        href: "https://github.com/shoaib2000857/orbital/blob/main/results/bench.json",
      },
    ],
  },
  {
    slug: "caflow",
    name: "CAFlow",
    category: "Professional services",
    area: "Systems",
    summary: "A directory and booking system for chartered accountants and their clients in India.",
    stack: ["React", "Express", "PostgreSQL", "TypeORM"],
    approach:
      "Clients search by city and specialty, then request an appointment. PostgreSQL rejects overlapping availability and locks a slot while a booking is in progress.",
    result:
      "The IIT Madras lab demo uses synthetic records to show both sides of a booking, including how the system prevents two clients from reserving the same slot.",
    privateSource: true,
    links: [],
  },
  {
    slug: "paperweave",
    name: "PaperWeave",
    category: "Scientific question answering",
    area: "Applied AI",
    summary:
      "A benchmark for testing when a knowledge graph improves answers to questions about scientific papers.",
    stack: ["GraphRAG", "TigerGraph", "BERTScore"],
    approach:
      "PaperWeave asks the same question three ways. The model answers on its own, with retrieved passages, and with context from a graph built from the same papers.",
    result:
      "A side-by-side view pairs each answer with its latency, cost, BERTScore and model-judge assessment so researchers can see what the extra retrieval step buys them.",
    links: [{ label: "Source code", href: "https://github.com/shoaib2000857/paperweave" }],
  },
  {
    slug: "promisetrap",
    name: "PromiseTrap",
    category: "Document evidence",
    area: "Applied AI",
    summary:
      "A document comparison tool that flags changes between an advertised promise and the terms in an offer letter.",
    stack: ["Gemma 4", "Python", "PromiseGraph"],
    approach:
      "Gemma 4 extracts claims from documents and images. PromiseGraph compares the terms, checks quotations against the originals and records where each claim came from.",
    result:
      "Reviewers can inspect the conflicting passages side by side, draft a clarification request and export the supporting evidence.",
    links: [{ label: "Source code", href: "https://github.com/shoaib2000857/PromiseTrap" }],
  },
  {
    slug: "carbon-passport-ai",
    name: "Carbon Passport AI",
    category: "Logistics intelligence",
    area: "Applied AI",
    summary:
      "A freight planner that compares the emissions, price and delivery time of different routes.",
    stack: ["FastAPI", "Next.js", "Ollama"],
    approach:
      "The planner searches a network of road, rail, sea and air links. Changing the priority from cost to carbon or speed reveals which legs of the journey change.",
    result:
      "Each shipment gets a carbon passport with the route, emissions estimate and an audit trail that makes later changes detectable.",
    links: [
      { label: "Live demo", href: "https://green-hackathon.vercel.app" },
      { label: "Source code", href: "https://github.com/shoaib2000857/green-hackathon" },
    ],
  },
  {
    slug: "astraos",
    name: "AstraOS",
    category: "Local AI workspace",
    area: "Systems",
    summary:
      "A desktop prototype for chatting with local models and asking questions about personal files.",
    stack: ["Tauri", "React", "FastAPI", "Qdrant", "Ollama"],
    approach:
      "A Tauri desktop app connects to a local FastAPI service. SQLite stores structured records, Qdrant searches for relevant text and Ollama runs the model.",
    result:
      "The prototype brings streaming chat, saved memories and document search into one workspace that can run on the user’s own machine.",
    links: [{ label: "Source code", href: "https://github.com/shoaib2000857/AstraOS" }],
  },
  {
    slug: "seawatch",
    name: "SeaWatch",
    category: "Maritime data analysis",
    area: "Applied AI",
    summary:
      "A simulation that compares synthetic vessel broadcasts with simulated radar observations.",
    stack: ["Python", "FastAPI", "Isolation Forest", "Leaflet"],
    approach:
      "SeaWatch looks for gaps and implausible speed changes in vessel tracks. It matches observations by time and distance, then maps radar detections without a corresponding broadcast.",
    result:
      "The synthetic dataset includes the expected vessel positions, so reviewers can inspect individual alerts and measure where the matching algorithm makes mistakes.",
    links: [{ label: "Source code", href: "https://github.com/shoaib2000857/SeaWatch" }],
  },
];
