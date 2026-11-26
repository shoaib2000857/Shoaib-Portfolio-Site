import Link from "next/link";
import type { Work } from "../data/work";

export function WorkCard({ project, index }: { project: Work; index: number }) {
  return (
    <article className="work-card" data-reveal>
      <Link href={`/projects/${project.slug}`} className="work-card-link">
        <div className={`work-art work-art--${project.figure ?? "type"}`} aria-hidden="true">
          <span className="work-index mono">{String(index + 1).padStart(2, "0")}</span>
          <span className="work-art-category mono">{project.category}</span>
          <div className="work-art-motif">
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <span className="work-art-title">{project.name}</span>
        </div>
        <div className="work-card-content">
          <div>
            <p className="eyebrow">{project.category}</p>
            <h3>{project.name}</h3>
          </div>
          <span className="card-arrow" aria-hidden="true">
            ↗
          </span>
          <p className="work-summary">{project.summary}</p>
        </div>
      </Link>
    </article>
  );
}

export function Stack({ items }: { items: readonly string[] }) {
  return (
    <ul className="stack" aria-label="Technologies">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
