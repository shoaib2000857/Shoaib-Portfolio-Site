import type { Metadata } from "next";
import Link from "next/link";
import { resumePages } from "./content";
import { ResumePrintButton } from "./ResumePrintButton";
import styles from "./resume.module.css";

export const metadata: Metadata = {
  title: "Résumé",
  description: "Shoaib Sadiq Salehmohamed's research, engineering, projects, publications and experience.",
  alternates: { canonical: "/resume" },
};

const sectionTitles = new Set([
  "Professional Profile",
  "Education",
  "Technical Skills",
  "Research & Engineering Experience",
  "Selected Recognition & Open Source",
  "Research Publications & Artifacts",
  "Selected AI Research & Engineering Projects",
  "Selected Software & Systems Engineering Projects",
  "Selected Technical Leadership",
]);

type Entry = { kind: "heading" | "bullet" | "title" | "subtitle" | "skill" | "text"; text: string; date?: string };

function parsePage(source: string, pageIndex: number): Entry[] {
  const entries: Entry[] = [];
  const lines = source.split("\n");
  // The original PDF's three heading/contact lines are rendered accessibly below.
  const content = pageIndex === 0 ? lines.slice(3) : lines;

  for (const line of content) {
    const value = line.trim();
    if (!value || /^[123]$/.test(value)) continue;

    if (sectionTitles.has(value)) {
      entries.push({ kind: "heading", text: value });
      continue;
    }

    if (value.startsWith("•")) {
      entries.push({ kind: "bullet", text: value.slice(1).trim() });
      continue;
    }

    // PDF line wrapping indents the continuation lines of bullet points.
    const last = entries[entries.length - 1];
    if (/^\s{2,}\S/.test(line) && last?.kind === "bullet") {
      last.text += " " + value;
      continue;
    }

    // Positions and skills in the source have their own lines.
    const dated = value.split(/\s{3,}/);
    if (dated.length > 1 && /(Intern|Lead|Developer|Institute|Technology)/.test(dated[0])) {
      entries.push({ kind: "title", text: dated[0], date: dated.slice(1).join(" ") });
      continue;
    }

    if (/^(TerraWatch|TattvaDrishti|RepairBank|PaperWeave|PromiseTrap|Kavryn|CerynthOS|Niryukti|Paytm Vyapaar Mesh|CAFlow|LingualLink|Rakshak|SARPulse|Quiz Master V2)\s+[–-]/.test(value) ||
        /^(Paytm Vyapaar Mesh|CAFlow|LingualLink|Quiz Master V2)\s*\|/.test(value)) {
      entries.push({ kind: "title", text: value });
      continue;
    }

    if (/^(Languages|AI\/ML|Software|Systems):/.test(value)) {
      entries.push({ kind: "skill", text: value });
      continue;
    }

    if (/^(LLM Lens Research Lab|All India Council|Bachelor of|Led WebOps|Senior Developer)/.test(value)) {
      entries.push({ kind: "subtitle", text: value });
      continue;
    }

    if (last?.kind === "text") {
      last.text += " " + value;
    } else if (last?.kind === "skill" && /^\s{2,}/.test(line)) {
      last.text += " " + value;
    } else {
      entries.push({ kind: "text", text: value });
    }
  }

  return entries;
}

function LinkifiedText({ text }: { text: string }) {
  const pattern = /(10\.20944\/preprints202612\.1531\.v1|10\.5281\/zenodo\.24081563|arXiv:\d{4}\.\d{4,5})/g;
  return (
    <>
      {text.split(pattern).map((part, i) => {
        if (part.startsWith("arXiv:")) {
          return <a href={`https://arxiv.org/abs/${part.slice(6)}`} target="_blank" rel="noopener noreferrer" key={i}>{part}</a>;
        }
        if (part.startsWith("10.")) {
          return <a href={`https://doi.org/${part}`} target="_blank" rel="noopener noreferrer" key={i}>{part}</a>;
        }
        return part;
      })}
    </>
  );
}

export default function ResumePage() {
  return (
    <main id="main" className={styles.main}>
      <div className={`wrap ${styles.topbar}`}>
        <div>
          <p className="eyebrow">Curriculum vitae · Updated December 2026</p>
          <h1>Résumé<span className="accent">.</span></h1>
          <p>Research, software engineering, systems and selected projects.</p>
        </div>
        <div className={styles.actions}>
          <ResumePrintButton />
          <Link className="button button-outline" href="/about">About me</Link>
        </div>
      </div>
      <div className={styles.pages} aria-label="Three-page résumé">
        {resumePages.map((source, page) => (
          <article className={styles.sheet} key={page} aria-label={`Résumé page ${page + 1} of 3`}>
            {page === 0 && (
              <header className={styles.documentHeader}>
                <h2>Shoaib Sadiq Salehmohamed</h2>
                <p>Hyderabad, India · <a href="mailto:shoaibkulsums@gmail.com">shoaibkulsums@gmail.com</a></p>
                <p>
                  <a href="https://www.linkedin.com/in/shoaib-ssm/">LinkedIn</a>
                  <span aria-hidden="true"> · </span>
                  <a href="https://github.com/shoaib2000857">GitHub</a>
                  <span aria-hidden="true"> · </span>
                  <a href="https://shoaibssm.me">shoaibssm.me</a>
                </p>
              </header>
            )}
            {parsePage(source, page).map((entry, index) => {
              if (entry.kind === "heading") return <h3 className={styles.heading} key={index}>{entry.text}</h3>;
              if (entry.kind === "title") return (
                <div className={styles.entryTitle} key={index}>
                  <strong>{entry.text}</strong>
                  {entry.date && <span>{entry.date}</span>}
                </div>
              );
              if (entry.kind === "subtitle") return <p className={styles.subtitle} key={index}><LinkifiedText text={entry.text} /></p>;
              if (entry.kind === "skill") return <p className={styles.skill} key={index}><LinkifiedText text={entry.text} /></p>;
              if (entry.kind === "bullet") return <p className={styles.bullet} key={index}><LinkifiedText text={entry.text} /></p>;
              return <p className={styles.body} key={index}><LinkifiedText text={entry.text} /></p>;
            })}
            <footer className={styles.pageNumber}>{page + 1} / 3</footer>
          </article>
        ))}
      </div>
    </main>
  );
}
