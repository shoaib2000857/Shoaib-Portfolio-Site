import type { Metadata } from "next";
import Link from "next/link";
import { Pixel } from "../components/Pixel";
import { papers } from "../data/site";
import { Publication } from "../components/Publication";

export const metadata: Metadata = {
  title: "Research",
  description: "Publications and ongoing work on language-model reliability and adaptation.",
  alternates: { canonical: "/research" },
};

function Layers() {
  const layers = [3, 5, 6, 4, 2].map((count, i) =>
    Array.from({ length: count }, (_, j) => [12 + i * 50, 90 + (j - (count - 1) / 2) * 29])
  );
  return (
    <svg className="layers" viewBox="0 0 224 180" aria-hidden="true">
      {layers.slice(1).map((layer, i) => (
        <g key={i}>
          {layer.map(([x, y]) =>
            layers[i].map(([a, b]) => (
              <path
                key={b + "-" + y}
                d={`M${a} ${b}L${x} ${y}`}
                stroke="currentColor"
                strokeWidth=".65"
                opacity=".35"
              />
            ))
          )}
        </g>
      ))}
      {layers.map((layer, i) => (
        <g key={i} style={{ animationDelay: i * 0.32 + "s" }} className="neurons">
          {layer.map(([x, y]) => (
            <rect
              key={y}
              x={x - 5}
              y={y - 5}
              width="10"
              height="10"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          ))}
        </g>
      ))}
    </svg>
  );
}

export default function ResearchPage() {
  return (
    <main id="main" className="wrap interior">
      <header className="interior-head research-intro">
        <div>
          <p className="eyebrow">Research</p>
          <h1>
            When can we trust
            <br />a model’s answer<span className="accent">?</span>
          </h1>
          <p>
            A fluent answer can still be wrong. At LLM Lens, I study how much we can tell from a
            model’s hidden states and what we can learn by asking the same question in different
            ways.
          </p>
        </div>
        <Layers />
      </header>
      <section aria-labelledby="publications">
        <div className="section-head">
          <h2 id="publications">
            <Pixel name="papers" />
            Preprints
          </h2>
        </div>
        <div className="publication-list">
          {papers.map((paper) => (
            <Publication key={paper.number} paper={paper} details />
          ))}
        </div>
      </section>
      <section className="section-space" aria-labelledby="ongoing">
        <div className="section-head">
          <h2 id="ongoing">Ongoing research</h2>
        </div>
        <div className="research-questions">
          <article data-reveal>
            <h3>
              <Link href="/projects/detector-portability">
                Hallucination detector portability ↗
              </Link>
            </h3>
            <p>
              How do internal-state detectors behave across question-answering datasets, model
              families, and parameter updates?
            </p>
          </article>
          <article data-reveal>
            <h3>
              <Link href="/projects/repairbank">RepairBank ↗</Link>
            </h3>
            <p>
              Can specialist adapters address known model failures while preserving performance on
              capabilities outside the target task?
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
