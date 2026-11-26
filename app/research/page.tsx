import type { Metadata } from "next";
import { papers } from "../data/site";
import { Publication } from "../components/Publication";

export const metadata: Metadata = {
  title: "Research",
  description: "Publications and ongoing work on language-model reliability and adaptation.",
  alternates: { canonical: "/research" },
};

export default function ResearchPage() {
  return (
    <main id="main" className="wrap interior">
      <header className="interior-head">
        <p className="eyebrow">Research</p>
        <h1>
          When can we trust
          <br />a model’s answer?
        </h1>
        <p>
          I study whether language-model failures can be detected from internal representations or
          from behavior, and how those signals can inform whether a system answers, verifies, or
          abstains.
        </p>
      </header>
      <section aria-labelledby="publications">
        <div className="section-head">
          <h2 id="publications">Publications</h2>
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
            <h3>Hallucination detector portability</h3>
            <p>
              How do internal-state detectors behave across question-answering datasets, model
              families, and parameter updates?
            </p>
          </article>
          <article data-reveal>
            <h3>RepairBank</h3>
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
