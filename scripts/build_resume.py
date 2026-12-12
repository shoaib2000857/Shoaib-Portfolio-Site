"""Rebuild the one-page public resume with Python 3 and ReportLab."""
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit
from reportlab.pdfgen import canvas

ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / "public/resume/Shoaib_Sadiq_Salehmohamed_Resume.pdf"
W, H = A4
LEFT, RIGHT = 37, W - 37
WIDTH = RIGHT - LEFT
INK, BLUE, GRAY = "#111521", "#163ED1", "#384353"
REGULAR, BOLD = "Helvetica", "Helvetica-Bold"
NAME = "Shoaib Sadiq Salehmohamed"
pdf = canvas.Canvas(str(DEST), pagesize=A4, invariant=1)
pdf.setTitle(NAME + " | AI Research and Systems Engineering")
pdf.setAuthor(NAME)


def line(x, y, text, size=10, font=REGULAR, color=INK, href=None):
    length = pdf.stringWidth(text, font, size)
    assert x + length <= RIGHT + .1, text
    pdf.setFont(font, size)
    pdf.setFillColor(HexColor(color))
    pdf.drawString(x, H - y, text)
    if href:
        pdf.linkURL(href, (x, H-y-3, x+length, H-y+size), relative=0)
    return x + length


def section(title):
    global y
    y += 17
    end = line(LEFT, y, title.upper(), 10, BOLD, BLUE)
    pdf.setStrokeColor(HexColor("#B3C3F8"))
    pdf.setLineWidth(.65)
    pdf.line(end+10, H-y+3, RIGHT, H-y+3)
    y += 18


def entry(title, date, body, link=None):
    global y
    end = line(LEFT, y, title, 11, BOLD)
    start = RIGHT - pdf.stringWidth(date, REGULAR, 9.5)
    assert start - end > 5, title
    line(start, y, date, 9.5, REGULAR, BLUE if link else GRAY, link)
    y += 14
    for row in simpleSplit(body, REGULAR, 10.2, WIDTH):
        line(LEFT, y, row, 10.2, color=GRAY)
        y += 13.2
    y += 7.5


line(LEFT, 51, NAME, 25, BOLD)
line(LEFT, 70, "AI researcher and systems engineer  /  Hyderabad, India", 11.5, color=GRAY)
x = LEFT
for label, url in [
    ("shoaibkulsums@gmail.com", "mailto:shoaibkulsums@gmail.com"),
    ("shoaibssm.me", "https://shoaibssm.me"),
    ("github.com/shoaib2000857", "https://github.com/shoaib2000857"),
    ("linkedin.com/in/shoaib-ssm", "https://www.linkedin.com/in/shoaib-ssm/"),
]:
    x = line(x, 89, label, 10, REGULAR, BLUE, url) + 20

y = 98
section("Education")
entry("Keshav Memorial Institute of Technology", "Aug 2024 - Aug 2028 (expected)",
      "B.Tech in Computer Science and Engineering")
entry("Indian Institute of Technology Madras", "May 2024 - Sep 2028 (expected)",
      "BS in Data Science and Applications")

section("Experience")
entry("LLM Lens  /  AI Research Intern", "Feb 2026 - Present",
      "Built PyTorch pipelines to extract hidden states from Llama, Qwen and Mistral models across 15,000+ samples. "
      "Tested how well hallucination detectors transfer across datasets and model families.")
entry("AICTE Cyber Security Cell  /  Cyber Security Intern", "Jun 2026 - Present",
      "Extended TattvaDrishti with tools for tracing sources and reviewing evidence of coordinated misinformation. "
      "Built parallel workflows that processed 150 messages in 10-15 seconds in testing.")
entry("OpenAI  /  ChatGPT Lab for Students", "Aug 2025 - Sep 2025",
      "Selected as one of 28 students in the inaugural India cohort. Evaluated ChatGPT for coursework, programming "
      "and research, and reported where the model struggled.")

section("Selected projects")
entry("TattvaDrishti  /  Team ASHTOJ", "Smart India Hackathon 2025 winner",
      "Fine-tuned DeBERTa models to identify AI-generated text. Combined classification scores and links between "
      "accounts in a live dashboard so analysts could investigate coordinated campaigns.",
      "https://github.com/Team-ASHTOJ/TattvaDrishti")
entry("Niryukti  /  Sparse optimization engine", "C++20, CUDA, OpenMP",
      "Implemented sparse linear, quadratic and mixed-integer solvers for CPUs and GPUs. Compared results with "
      "HiGHS and SCIP over 108 runs, tracking numerical correctness, failures and runtime.")
entry("CerynthOS  /  Linux runtime for AI agents", "Rust, Tokio, systemd",
      "Built a daemon and command-line client to isolate agent sessions and coordinate access to shared resources. "
      "Measured 148 ms at the 95th percentile for lifecycle latency across 100 synthetic session cycles.")
entry("Rakshak  /  Team Aston, project lead", "Prakalp 2025 first prize",
      "Led development of an autonomous rover that completed 97% of waypoints in field trials. Presented the work at "
      "IEEE ICESAIA 2026. Co-inventor on published Indian patent application 202541112724 A.",
      "https://rakshak.shoaibssm.me")
entry("Paytm Vyapaar Mesh  /  Team StarFire", "Paytm Build for India AI 2026, Hyderabad winner",
      "Built a multilingual commerce prototype that matches spoken requests to nearby merchants. Tested the order "
      "and payment flow with eight end-to-end scenarios, including duplicate payments and declined offers.",
      "https://github.com/shoaib2000857/Paytm-AI-Hackathon-Hyderabad-Team-Starfire")

section("Research preprints")
for title, number in [
    ("Do Internal Representations Reveal Hallucinations?", "2612.11983"),
    ("BEACON: Behavioral Entropy Aggregation for Cross-Model Hallucination Detection", "2606.07528"),
    ("Weakly Supervised Distillation of Hallucination Signals into Transformer Representations", "2604.06277"),
]:
    line(LEFT, y, title, 10)
    line(RIGHT-87, y, "arXiv:" + number, 9.8, REGULAR, BLUE, "https://arxiv.org/abs/" + number)
    y += 16

section("Technical skills")
for name, values in [
    ("Languages", "Python, C++, Rust, Java, SQL, JavaScript, TypeScript, Bash"),
    ("AI and systems", "PyTorch, Hugging Face Transformers, CUDA, OpenCV, Linux, Docker, Git"),
    ("Applications", "FastAPI, Next.js, React, Flutter, PostgreSQL, Redis, WebSockets"),
]:
    line(LEFT, y, name, 10, BOLD)
    line(LEFT+90, y, values, 10, color=GRAY)
    y += 15
print("Bottom margin", round(H-y+15), "pt")
assert y-15 < H-25
pdf.showPage()
pdf.save()
