export const identity = {
  name: "Shoaib Sadiq Salehmohamed",
  shortName: "Shoaib SSM",
  role: "AI researcher & systems engineer",
  location: "Hyderabad, India",
  email: "shoaibkulsums@gmail.com",
  resume: "/resume/Shoaib_Sadiq_Salehmohamed_Resume.pdf",
  github: "https://github.com/shoaib2000857",
  linkedin: "https://www.linkedin.com/in/shoaib-ssm/",
  leetcode: "https://leetcode.com/u/Shoaib_SSM/",
};

export const aicteInternship = {
  label: "AICTE internship repo",
  href: "https://github.com/shoaib2000857/TattvaDrishti-AICTE-Internship",
} as const;

export const papers = [
  {
    number: "2612.11983",
    shortTitle: "Do internal representations reveal hallucinations?",
    question:
      "Can we spot an unreliable answer in a model’s activations, and what changes when we intervene?",
    date: "December 2026",
    title:
      "Do Internal Representations Reveal Hallucinations? Predictive, Geometric, and Intervention Evidence Across LLMs",
    description:
      "We trained small classifiers on hidden states, disabled selected neurons and studied the geometry of LLaMA-2 embeddings. The detector retained a signal on held-out TruthfulQA questions, although performance dropped when we switched from similarity scores to the dataset’s own labels.",
    metrics: [
      ["2,317", "QA examples"],
      ["0.8462", "pseudo-label AUROC"],
      ["0.7731", "TruthfulQA AUROC"],
    ],
    href: "https://arxiv.org/abs/2612.11983",
  },
  {
    number: "2606.07528",
    shortTitle: "BEACON",
    question:
      "What can repeated answers reveal about reliability when a model’s internal representations are unavailable?",
    date: "June 2026",
    title:
      "BEACON: Behavioral Entropy Aggregation for Cross-Model Hallucination Detection in Large Language Models",
    description:
      "A black-box detector built from semantic entropy, embedding geometry, chain-of-thought consistency, and paraphrase stability—useful when model internals are unavailable.",
    metrics: [
      ["0.8123", "AUROC"],
      ["7,617", "labeled examples"],
      ["7", "benchmarks"],
    ],
    href: "https://arxiv.org/abs/2606.07528",
  },
  {
    number: "2604.06277",
    shortTitle: "Detecting hallucinations from inside a model",
    question:
      "Can a lightweight probe read signs of an unreliable answer directly from a transformer’s hidden states?",
    date: "April 2026",
    title:
      "Weakly Supervised Distillation of Hallucination Signals into Transformer Representations",
    description:
      "A weak-supervision framework that labels generations using grounding signals, then trains five probe architectures directly on LLaMA-2-7B hidden states so detection no longer needs external verification at inference time.",
    metrics: [
      ["15k", "labeled samples"],
      ["5", "probe architectures"],
      ["0.15–5.62 ms", "batched probe latency"],
    ],
    href: "https://arxiv.org/abs/2604.06277",
  },
] as const;

export const experience = [
  {
    period: "Feb 2026 — now",
    role: "Research Intern",
    org: "LLM Lens",
    description:
      "I train probes on the hidden states of language models and test whether they can still flag unreliable answers when the questions or the model change.",
  },
  {
    period: "Jun 2026 — now",
    role: "Cyber Security Intern",
    org: "AICTE Cyber Security Cell",
    description:
      "I’m working with the team to extend TattvaDrishti beyond our SIH prototype. Analysts can now upload message archives, trace paraphrases across platforms and ask questions about the evidence in a case.",
    link: aicteInternship,
  },
  {
    period: "Sep 2025 — now",
    role: "Domain Expert · Web & ML",
    org: "Recurse, KMIT",
    description:
      "Designing technical problem statements, evaluating builds, and mentoring students through system design, Git, and implementation issues.",
  },
  {
    period: "Aug — Sep 2025",
    role: "Student Cohort Member",
    org: "OpenAI ChatGPT Lab · India",
    description:
      "Selected among 28 students nationwide for the inaugural cohort exploring how students use LLMs for learning, research, and collaboration.",
  },
] as const;

export const capabilities = [
  {
    label: "AI & research",
    items: ["PyTorch", "Hugging Face", "Transformers", "LLM evaluation", "OpenCV", "scikit-learn"],
  },
  {
    label: "Product engineering",
    items: ["Next.js", "React", "Vue", "FastAPI", "Flask", "Node.js", "WebSockets"],
  },
  {
    label: "Systems & data",
    items: ["PostgreSQL", "Redis", "Celery", "Docker", "Linux", "Qdrant", "CUDA"],
  },
  {
    label: "Hardware & autonomy",
    items: ["Jetson Nano", "Pixhawk", "ArduPilot", "MAVLink", "LiDAR", "ESP32"],
  },
] as const;

export const education = [
  {
    school: "Indian Institute of Technology Madras",
    degree: "BS · Data Science and Applications",
    period: "2024 — 2028",
    score: "CGPA 8.8 / 10",
  },
  {
    school: "Keshav Memorial Institute of Technology",
    degree: "B.Tech · Computer Science and Engineering",
    period: "2024 — 2028",
    score: "CGPA 8.65 / 10",
  },
] as const;
